"use client";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { track } from "@/lib/track";
import type { AffiliateGroup } from "@/lib/affiliate";

export function TrackedLink({ href, metric, group, className, children, download }: { href: string; metric: "download" | "affiliate_click" | "shop_interest"; group: AffiliateGroup | string; className?: string; children: ReactNode; download?: boolean }) {
  const external = href.startsWith("http");
  return (
    <a href={href} className={className} download={download} target={external ? "_blank" : undefined} rel={metric === "affiliate_click" ? "sponsored nofollow noopener" : undefined} onClick={() => track(metric, group)}>
      {children}
    </a>
  );
}

/** Lleva a la misma página en el otro idioma, o a su portada si no está traducida. */
export function LangSwitch({ pairs, label, fallback }: { pairs: Record<string, string>; label: string; fallback: string }) {
  const pathname = usePathname();
  return <Link href={pairs[pathname] ?? fallback} hrefLang={label.toLowerCase()} className="underline">{label}</Link>;
}
