"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { setAdminLangAction } from "@/lib/actions/admin-lang";
import type { AdminLang } from "@/lib/admin-i18n";

export function LangSwitch({ lang }: { lang: AdminLang }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const set = (l: AdminLang) =>
    start(async () => {
      await setAdminLangAction(l);
      router.refresh();
    });
  const btn = (l: AdminLang, label: string) => (
    <button
      type="button"
      onClick={() => set(l)}
      disabled={pending || lang === l}
      aria-pressed={lang === l}
      className={`rounded-[999px] px-3 py-1 text-xs font-medium transition-colors ${lang === l ? "bg-accent text-white" : "border border-border-strong text-text-secondary hover:bg-surface-muted"}`}
    >
      {label}
    </button>
  );
  return (
    <div className="flex shrink-0 items-center gap-1.5 px-2 py-1.5 lg:mt-3" aria-label="Language">
      {btn("es", "ES")}
      {btn("ru", "RU")}
    </div>
  );
}
