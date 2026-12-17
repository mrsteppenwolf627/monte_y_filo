"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import type { Dict } from "@/i18n/dict";

export function Newsletter({ t, locale }: { t: Dict["newsletter"]; locale: "es" | "en" }) {
  const [state, setState] = useState<"idle" | "ok" | "error">("idle");
  const pathname = usePathname();
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const res = await fetch("/api/subscribe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: data.get("email"), consent: data.get("consent") === "on", locale, source: pathname }) }).catch(() => null);
    setState(res?.ok ? "ok" : "error");
  }
  return (
    <section className="card">
      <h2 className="text-lg font-semibold">{t.title}</h2>
      {state === "ok" ? <p role="status" className="mt-2">{t.ok}</p> : (
        <form onSubmit={submit} className="mt-3 space-y-3">
          <label className="block text-sm">{t.email}<input name="email" type="email" required className="field mt-1" /></label>
          <label className="flex gap-2 text-sm"><input name="consent" type="checkbox" required /> {t.consent}</label>
          <button className="btn">{t.send}</button>
          {state === "error" && <p role="alert" className="text-warn text-sm">{t.error}</p>}
        </form>
      )}
    </section>
  );
}
