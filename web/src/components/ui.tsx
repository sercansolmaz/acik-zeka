import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/* Small shadcn-style primitives, kept in one file. */

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 min-h-11 px-4 rounded-[3px]",
  {
    variants: {
      variant: {
        primary: "bg-ink text-paper hover:bg-accent",
        outline: "border border-ink text-ink hover:bg-ink hover:text-paper",
        ghost: "text-ink hover:bg-paper-2",
        link: "text-accent underline underline-offset-4 px-0 min-h-0",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

type ButtonLinkProps = React.ComponentProps<typeof Link> & VariantProps<typeof buttonVariants>;

export function ButtonLink({ className, variant, ...props }: ButtonLinkProps) {
  return <Link className={cn(buttonVariants({ variant }), className)} {...props} />;
}

export function ExternalLink({
  className,
  children,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return (
    <a className={cn("text-accent underline underline-offset-4 hover:decoration-2", className)} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className="sr-only"> (yeni sekme / new tab)</span>
    </a>
  );
}

const badgeVariants = cva(
  "inline-flex items-center gap-1 border px-2 py-0.5 text-xs font-medium uppercase tracking-wide rounded-[2px]",
  {
    variants: {
      tone: {
        neutral: "border-rule text-muted",
        accent: "border-accent text-accent",
        ok: "border-ok text-ok",
        warn: "border-warn text-warn",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
);

export function Badge({
  className,
  tone,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}

export function PageHeader({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <header className="border-b border-ink pb-8 pt-10 md:pt-16">
      {eyebrow ? <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-muted">{eyebrow}</p> : null}
      <h1 className="max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">{title}</h1>
      {intro ? <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">{intro}</p> : null}
    </header>
  );
}

export function SectionTitle({ id, children, action }: { id?: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4 border-b border-rule pb-3">
      <h2 id={id} className="text-2xl font-semibold tracking-tight">
        {children}
      </h2>
      {action}
    </div>
  );
}

/** Definition list row used on detail pages. */
export function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-1 border-b border-rule py-3 sm:grid-cols-[14rem_1fr] sm:gap-6">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="text-[0.95rem]">{children}</dd>
    </div>
  );
}

export function Notice({ tone = "neutral", title, children }: { tone?: "neutral" | "warn" | "accent"; title?: string; children: React.ReactNode }) {
  const border = tone === "warn" ? "border-warn" : tone === "accent" ? "border-accent" : "border-rule";
  return (
    <div role="note" className={cn("border-l-4 bg-paper-2 px-5 py-4", border)}>
      {title ? <p className="mb-1 font-semibold">{title}</p> : null}
      <div className="text-[0.95rem] leading-relaxed text-ink/90">{children}</div>
    </div>
  );
}
