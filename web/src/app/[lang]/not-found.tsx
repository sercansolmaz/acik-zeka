import Link from "next/link";

// Rendered inside the [lang] root layout; bilingual because the locale may be unknown here.
export default function NotFound() {
  return (
    <section className="py-24">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Sayfa bulunamadı · Page not found</h1>
      <p className="mt-4 max-w-xl text-muted">
        Aradığın sayfa taşınmış ya da hiç var olmamış olabilir. The page may have moved or never existed.
      </p>
      <p className="mt-8 flex gap-6">
        <Link className="text-accent underline underline-offset-4" href="/tr">Ana sayfa</Link>
        <Link className="text-accent underline underline-offset-4" href="/en">Home</Link>
      </p>
    </section>
  );
}
