import { cookies } from "next/headers";
import type { AdminLang } from "@/lib/admin-i18n";

export async function getAdminLang(): Promise<AdminLang> {
  const v = (await cookies()).get("admin_lang")?.value;
  return v === "ru" ? "ru" : "es";
}
