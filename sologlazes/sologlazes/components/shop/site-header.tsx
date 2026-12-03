"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { Search, Heart, User, ShoppingBag, Menu, X, LogOut, MessageCircle } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useLang } from "@/lib/i18n";
import { COLLECTION_NAMES, LANGS, LANG_NAMES, altPaths } from "@/lib/i18n-dict";
import { LanguageSwitcher } from "@/components/shop/language-switcher";

const collectionSlugs = ["cristalina", "floating", "grrr", "pack-prueba"];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { count } = useCart();
  const { data: session, status } = useSession();
  const { t, lang, href } = useLang();
  const pathname = usePathname();
  const alts = altPaths(pathname ?? "/");
  const collections = collectionSlugs.map((slug) => ({ slug, name: COLLECTION_NAMES[slug][lang] }));

  // Con el menú abierto: se bloquea el scroll de la página de atrás y Escape lo cierra.
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);
  const mobileLink = "block border-b border-border py-3.5 text-lg";

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-bg transition-colors">
        <div className="container flex h-16 items-center justify-between gap-3 xl:h-20">
          <button
            type="button"
            className="-ml-2 p-2 text-text-primary xl:hidden"
            aria-label={t("abrirMenu")}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={22} />
          </button>

          <Link href={href("/")} className="flex shrink-0 items-center" aria-label={t("logoAria")}>
            <Image
              src="/images/logo-sologlazes.png"
              alt="SoloGlazes"
              width={220}
              height={49}
              className="h-8 w-auto sm:h-9 xl:h-11"
              priority
            />
          </Link>

          <nav className="hidden items-center gap-8 whitespace-nowrap text-sm xl:flex">
            <div className="group relative">
              <Link href={href("/catalogo")} className="underline-offset-4 transition-colors hover:text-accent-hover hover:underline">{t("catalogo")}</Link>
              <div className="absolute left-0 top-full hidden pt-4 group-hover:block">
                <div className="flex gap-2 rounded-lg border border-border bg-surface p-3">
                  {collections.map((c) => (
                    <Link
                      key={c.slug}
                      href={href(`/catalogo/${c.slug}`)}
                      className="whitespace-nowrap px-3 py-2 text-sm underline-offset-4 transition-colors hover:text-accent-hover hover:underline"
                    >
                      {c.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <Link href="/guia" className="underline-offset-4 transition-colors hover:text-accent-hover hover:underline">{t("guia")}</Link>
            <Link href="/blog" className="underline-offset-4 transition-colors hover:text-accent-hover hover:underline">Blog</Link>
            <Link href="/nosotros" className="underline-offset-4 transition-colors hover:text-accent-hover hover:underline">{t("nosotros")}</Link>
            <Link href="/coworking" className="underline-offset-4 transition-colors hover:text-accent-hover hover:underline">{t("coworking")}</Link>
            <Link href="/esmaltes-para-gres" className="underline-offset-4 transition-colors hover:text-accent-hover hover:underline">{t("gres")}</Link>
          </nav>

          <div className="flex items-center gap-1">
            <div className="hidden sm:mr-2 sm:flex">
              <LanguageSwitcher />
            </div>
            <IconButton href="/buscar" label={t("buscar")}><Search size={18} /></IconButton>
            <IconButton href="/cuenta/favoritos" label={t("favoritos")} className="hidden sm:inline-flex"><Heart size={18} /></IconButton>
            {status === "authenticated" ? (
              <div className="group relative hidden sm:inline-flex">
                <Link
                  href="/cuenta"
                  aria-label={`Cuenta de ${session.user?.name ?? session.user?.email}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-accent transition-colors hover:bg-accent hover:text-white"
                >
                  {(session.user?.name ?? session.user?.email ?? "?").charAt(0).toUpperCase()}
                </Link>
                <div className="absolute right-0 top-full hidden pt-2 group-hover:block">
                  <button
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="flex items-center gap-2 whitespace-nowrap rounded-md border border-border bg-surface px-4 py-2.5 text-sm hover:bg-surface-muted"
                  >
                    <LogOut size={14} /> {t("cerrarSesion")}
                  </button>
                </div>
              </div>
            ) : (
              <IconButton href="/ingresar" label={t("ingresar")} className="hidden sm:inline-flex"><User size={18} /></IconButton>
            )}
            <IconButton href="/carrito" label={t("carrito")}>
              <span className="relative">
                <ShoppingBag size={18} />
                {count > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] leading-none text-white">
                    {count}
                  </span>
                )}
              </span>
            </IconButton>
          </div>
        </div>
      </header>

      {/* Menú del celular — FUERA del <header>: el backdrop-blur del header haría que este panel
          quedara recortado a la altura de la barra en vez de cubrir toda la pantalla. */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-bg xl:hidden" role="dialog" aria-modal="true" aria-label={t("menu")}>
          <div className="container flex h-16 shrink-0 items-center justify-between">
            <Link href={href("/")} onClick={close} aria-label={t("logoAria")}>
              <Image src="/images/logo-sologlazes.png" alt="SoloGlazes" width={220} height={49} className="h-8 w-auto" />
            </Link>
            <button type="button" aria-label={t("cerrarMenu")} onClick={close} className="-mr-2 p-2">
              <X size={22} />
            </button>
          </div>

          <nav className="container flex flex-1 flex-col pb-10 pt-2">
            <p className="pb-1 pt-2 text-caption uppercase tracking-wide text-text-secondary">{t("catalogo")}</p>
            <Link href={href("/catalogo")} className={mobileLink} onClick={close}>{t("verTodos")}</Link>
            {collections.map((c) => (
              <Link key={c.slug} href={href(`/catalogo/${c.slug}`)} className={`${mobileLink} pl-4 text-base`} onClick={close}>
                {c.name}
              </Link>
            ))}

            <p className="pb-1 pt-6 text-caption uppercase tracking-wide text-text-secondary">{t("mas")}</p>
            <Link href="/guia" className={mobileLink} onClick={close}>{t("guia")}</Link>
            <Link href="/blog" className={mobileLink} onClick={close}>Blog</Link>
            <Link href="/nosotros" className={mobileLink} onClick={close}>{t("nosotros")}</Link>
            <Link href="/coworking" className={mobileLink} onClick={close}>{t("coworking")}</Link>
            <Link href="/esmaltes-para-gres" className={mobileLink} onClick={close}>{t("gres")}</Link>
            <Link href="/contacto" className={mobileLink} onClick={close}>{t("contacto")}</Link>

            <p className="pb-1 pt-6 text-caption uppercase tracking-wide text-text-secondary">{t("miCuenta")}</p>
            {status === "authenticated" ? (
              <>
                <Link href="/cuenta" className={mobileLink} onClick={close}>{t("miCuenta")}</Link>
                <Link href="/cuenta/favoritos" className={mobileLink} onClick={close}>{t("favoritos")}</Link>
                <button
                  type="button"
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="flex items-center gap-2 border-b border-border py-3.5 text-left text-lg"
                >
                  <LogOut size={18} /> {t("cerrarSesion")}
                </button>
              </>
            ) : (
              <Link href="/ingresar" className={mobileLink} onClick={close}>{t("ingresarRegistrarme")}</Link>
            )}

            <p className="pb-2 pt-6 text-caption uppercase tracking-wide text-text-secondary">{t("idioma")}</p>
            <div className="flex gap-2">
              {LANGS.map((code) => (
                <Link
                  key={code}
                  href={alts[code]}
                  hrefLang={code}
                  onClick={close}
                  className={`flex-1 rounded-full border px-3 py-2.5 text-center text-sm transition-colors ${
                    lang === code ? "border-accent bg-accent text-white" : "border-border hover:bg-surface-muted"
                  }`}
                >
                  {LANG_NAMES[code]}
                </Link>
              ))}
            </div>

            <a
              href="https://wa.me/5491127379589"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white"
            >
              <MessageCircle size={16} /> {t("whatsappUs")}
            </a>
          </nav>
        </div>
      )}
    </>
  );
}

function IconButton({
  href,
  label,
  children,
  className = "",
}: {
  href: string;
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-surface-muted ${className}`}
    >
      {children}
    </Link>
  );
}
