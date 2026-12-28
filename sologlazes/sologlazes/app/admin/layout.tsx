import type { Metadata } from "next";
import localFont from "next/font/local";
import "../globals.css";
import { AdminNav } from "@/components/admin/admin-nav";
import { IgnoreMe } from "@/components/admin/ignore-me";
import { AdminLogin } from "@/components/admin/admin-login";
import { getAdminState } from "@/lib/admin-guard";
import { getAdminLang } from "@/lib/admin-lang";

const interTight = localFont({ src: "../fonts/InterVariable.woff2", variable: "--font-display", weight: "100 900", display: "swap" });

// Root layout propio para /admin: sin SiteHeader/SiteFooter del sitio público
// (antes vivía anidado bajo el layout público — ver README, ya resuelto).
export const metadata: Metadata = {
  title: { default: "Panel", template: "%s · SoloGlazes Admin" },
  robots: { index: false, follow: false },
};

export default async function AdminRootLayout({ children }: { children: React.ReactNode }) {
  // Sin sesión de administrador NO se muestra el panel (ni se renderizan las páginas de adentro):
  // solo la pantalla de ingreso con el video.
  const state = await getAdminState();
  if (state !== "admin") {
    return (
      <html lang="es" className={interTight.variable}>
        <body>
          <AdminLogin forbidden={state === "not-admin"} />
        </body>
      </html>
    );
  }

  const lang = await getAdminLang();
  return (
    <html lang={lang} className={interTight.variable}>
      <body>
        <IgnoreMe />
        <div className="flex min-h-screen flex-col lg:flex-row">
          <AdminNav lang={lang} />
          <div className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">{children}</div>
        </div>
      </body>
    </html>
  );
}
