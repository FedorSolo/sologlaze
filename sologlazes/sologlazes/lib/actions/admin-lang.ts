"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { assertAdmin } from "@/lib/admin-guard";

export async function setAdminLangAction(lang: "es" | "ru") {
  await assertAdmin();
  (await cookies()).set("admin_lang", lang === "ru" ? "ru" : "es", { path: "/admin", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  revalidatePath("/admin", "layout");
}
