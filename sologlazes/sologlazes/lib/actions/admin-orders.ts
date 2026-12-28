"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { moveToTrash, restoreFromTrash, purgeFromTrash, tracksStock } from "@/lib/order-trash";
import { sendOrderShippedEmail, sendOrderDeliveredEmail } from "@/lib/email/send";
import { reserveStock, restoreStock, OutOfStockError } from "@/lib/stock";
import { assertAdmin } from "@/lib/admin-guard";

const VALID_PAYMENT = ["PENDING", "PAID", "FAILED", "REFUNDED"] as const;
const VALID_STATUSES = ["PENDING", "PAID", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED", "REFUNDED"] as const;

export async function updateOrderStatusAction(formData: FormData) {
  const orderId = String(formData.get("orderId"));
  const status = String(formData.get("status"));
  const trackingCarrier = String(formData.get("trackingCarrier") ?? "");
  const trackingNumber = String(formData.get("trackingNumber") ?? "");

  const payRaw = String(formData.get("paymentStatus") ?? "");
  if (payRaw && !VALID_PAYMENT.includes(payRaw as (typeof VALID_PAYMENT)[number])) throw new Error("Estado de pago inválido");

  if (!VALID_STATUSES.includes(status as (typeof VALID_STATUSES)[number])) {
    throw new Error("Estado de pedido inválido");
  }

  const previous = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: { include: { variant: { include: { product: true } } } } },
  });
  if (!previous) throw new Error("Pedido no encontrado");

  const newStatus = status as (typeof VALID_STATUSES)[number];
  // Estado de pago: lo elegido a mano manda; si no se tocó y el pedido avanza (pagado/preparación/envío/entrega), pasa a PAGADO.
  let paymentStatus = (payRaw || previous.paymentStatus) as (typeof VALID_PAYMENT)[number];
  const advanced = ["PAID", "PROCESSING", "SHIPPED", "DELIVERED"].includes(newStatus);
  if (advanced && paymentStatus === "PENDING" && (!payRaw || payRaw === previous.paymentStatus)) paymentStatus = "PAID";
  if (newStatus === "REFUNDED") paymentStatus = "REFUNDED";
  const wasCancelled = previous.status === "CANCELLED";
  const willBeCancelled = newStatus === "CANCELLED";

  const order = await prisma.$transaction(async (tx) => {
    // Cancelar un pedido devuelve las unidades al stock; reactivarlo las vuelve a descontar.
    // Ручные продажи (M-…) и Mercado Libre (ML-…) склад не списывали — их статус остатки не трогает.
    if (!tracksStock(previous.orderNumber)) {
      // nada
    } else if (!wasCancelled && willBeCancelled) {
      await restoreStock(tx, previous.items);
    } else if (wasCancelled && !willBeCancelled) {
      const labels = Object.fromEntries(
        previous.items.filter((i) => i.variantId).map((i) => [i.variantId as string, i.productNameSnapshot])
      );
      await reserveStock(tx, previous.items, labels);
    }

    return tx.order.update({
      where: { id: orderId },
      data: {
        status: newStatus,
        paymentStatus,
        trackingCarrier: trackingCarrier || null,
        trackingNumber: trackingNumber || null,
        statusHistory: { create: { status: newStatus } },
      },
      include: { user: true },
    });
  }).catch((err) => {
    if (err instanceof OutOfStockError) {
      throw new Error(`No se puede reactivar el pedido: ${err.message}`);
    }
    throw err;
  });

  // Los pedidos de invitados (sin cuenta) guardan el email dentro del comentario del pedido.
  const emailFromComment = order.customerComment?.match(/Email:\s*([^\s·]+@[^\s·]+)/)?.[1];
  const nameFromComment = order.customerComment?.match(/Nombre:\s*([^·\n]+?)\s*(?:·|$|\n)/)?.[1]?.trim();
  const customerEmail = order.user?.email ?? emailFromComment;
  const customerName = order.user?.name ?? nameFromComment ?? "";

  if (status === "SHIPPED" && customerEmail) {
    try {
      await sendOrderShippedEmail(customerEmail, {
        orderId: order.orderNumber,
        customerName,
        total: Number(order.total),
        trackingCarrier: order.trackingCarrier ?? undefined,
        trackingNumber: order.trackingNumber ?? undefined,
      });
      await prisma.emailLog.create({
        data: { orderId: order.id, type: "ORDER_SHIPPED", recipient: customerEmail, status: "SENT" },
      });
    } catch {
      await prisma.emailLog.create({
        data: { orderId: order.id, type: "ORDER_SHIPPED", recipient: customerEmail, status: "FAILED" },
      });
    }
  }

  if (status === "DELIVERED" && customerEmail) {
    try {
      await sendOrderDeliveredEmail(customerEmail, {
        orderId: order.orderNumber,
        customerName,
        total: Number(order.total),
      });
      await prisma.emailLog.create({
        data: { orderId: order.id, type: "ORDER_DELIVERED", recipient: customerEmail, status: "SENT" },
      });
    } catch {
      await prisma.emailLog.create({
        data: { orderId: order.id, type: "ORDER_DELIVERED", recipient: customerEmail, status: "FAILED" },
      });
    }
  }

  revalidatePath(`/admin/pedidos/${orderId}`);
  revalidatePath("/admin/pedidos");
}

export async function moderateReviewAction(reviewId: string, status: "APPROVED" | "REJECTED") {
  await prisma.review.update({ where: { id: reviewId }, data: { status } });
  revalidatePath("/admin/resenas");
}

export type CreateReviewState = { error?: string; success?: boolean };

export async function adminCreateReviewAction(
  _prevState: CreateReviewState,
  formData: FormData
): Promise<CreateReviewState> {
  const productSlug = String(formData.get("productSlug") ?? "");
  const authorName = String(formData.get("authorName") ?? "").trim();
  const rating = Number(formData.get("rating"));
  const comment = String(formData.get("comment") ?? "").trim();

  if (!productSlug || !rating || rating < 1 || rating > 5 || !comment) {
    return { error: "Completá producto, calificación y comentario." };
  }

  const product = await prisma.product.findUnique({ where: { slug: productSlug } });
  if (!product) return { error: `No existe ningún producto con el slug "${productSlug}".` };

  await prisma.review.create({
    data: {
      productId: product.id,
      rating,
      comment: authorName ? `${comment} — ${authorName}` : comment,
      status: "APPROVED", // cargada por el admin, se publica directo
    },
  });

  revalidatePath("/admin/resenas");
  revalidatePath(`/producto/${productSlug}`);
  return { success: true };
}

// «Eliminar» = mover a la papelera (estado CANCELLED + nota en el historial). Se puede restaurar.
export async function deleteOrdersAction(ids: string[]): Promise<{ deleted: number }> {
  await assertAdmin();
  const clean = Array.from(new Set(ids.filter((i) => typeof i === "string" && i)));
  if (clean.length === 0) return { deleted: 0 };
  const session = await auth();
  const n = await moveToTrash(clean, session?.user?.email ?? "admin");
  revalidatePath("/admin/pedidos");
  return { deleted: n };
}

export async function restoreOrdersAction(ids: string[]): Promise<{ restored: number }> {
  await assertAdmin();
  const session = await auth();
  const n = await restoreFromTrash(ids.filter((i) => typeof i === "string" && i), session?.user?.email ?? "admin");
  revalidatePath("/admin/pedidos");
  return { restored: n };
}

// Borra definitivamente (solo pedidos que ya están en la papelera).
export async function purgeOrdersAction(ids: string[]): Promise<{ deleted: number }> {
  await assertAdmin();
  const n = await purgeFromTrash(ids.filter((i) => typeof i === "string" && i));
  revalidatePath("/admin/pedidos");
  return { deleted: n };
}
