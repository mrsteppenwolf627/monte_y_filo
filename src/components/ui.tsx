import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ children, prose = false }: { children: ReactNode; prose?: boolean }) {
  return <div className={`mx-auto w-full px-4 py-8 ${prose ? "max-w-[var(--container-prose)]" : "max-w-[var(--container-page)]"}`}>{children}</div>;
}

export function PageTitle({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="mb-8">
      <h1 className="text-3xl font-bold">{title}</h1>
      {intro && <p className="mt-2 text-muted">{intro}</p>}
    </header>
  );
}

export function CardGrid({ items }: { items: { href: string; title: string; text: string }[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((it) => (
        <li key={it.href} className="card">
          <h3 className="text-lg font-semibold"><Link href={it.href} className="hover:underline">{it.title}</Link></h3>
          <p className="mt-1 text-sm text-muted">{it.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="breadcrumb" className="mb-4 text-sm text-muted">
      {items.map((it, i) => (
        <span key={it.path}>
          {i > 0 && " / "}
          {i < items.length - 1 ? <Link href={it.path} className="underline">{it.name}</Link> : <span>{it.name}</span>}
        </span>
      ))}
    </nav>
  );
}
