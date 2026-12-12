"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ThemeProvider as NextThemes, useTheme } from "next-themes";
import { Check, Copy, Monitor, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemes attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </NextThemes>
  );
}

const subscribeNoop = () => () => {};

/** True after hydration; avoids theme-dependent markup mismatches. */
function useMounted() {
  return useSyncExternalStore(subscribeNoop, () => true, () => false);
}

export function ThemeToggle({ labels }: { labels: { theme: string; light: string; dark: string; system: string } }) {
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();
  const options = [
    { value: "light", label: labels.light, Icon: Sun },
    { value: "dark", label: labels.dark, Icon: Moon },
    { value: "system", label: labels.system, Icon: Monitor },
  ] as const;
  return (
    <div role="radiogroup" aria-label={labels.theme} className="flex items-center border border-rule rounded-[3px]">
      {options.map(({ value, label, Icon }) => {
        const active = mounted && theme === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={label}
            onClick={() => setTheme(value)}
            className={cn("grid h-9 w-9 place-items-center text-muted hover:text-ink", active && "bg-ink text-paper hover:text-paper")}
          >
            <Icon aria-hidden className="h-4 w-4" />
          </button>
        );
      })}
    </div>
  );
}

/** Links to the same page in the other language. */
export function LanguageSwitch({ current, label }: { current: "tr" | "en"; label: string }) {
  const pathname = usePathname() ?? `/${current}`;
  const rest = pathname.replace(/^\/(tr|en)(?=\/|$)/, "");
  return (
    <nav aria-label={label} className="flex items-center font-mono text-xs">
      {(["tr", "en"] as const).map((loc) => (
        <Link
          key={loc}
          href={`/${loc}${rest}`}
          hrefLang={loc}
          lang={loc}
          aria-current={loc === current ? "true" : undefined}
          className={cn(
            "grid h-9 min-w-9 place-items-center px-2 uppercase",
            loc === current ? "bg-ink text-paper" : "text-muted hover:text-ink",
          )}
        >
          {loc}
        </Link>
      ))}
    </nav>
  );
}

/** Renders trusted, sanitized HTML and adds a copy button to every code block. */
export function Prose({ html, copyLabel, copiedLabel, className }: { html: string; copyLabel: string; copiedLabel: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const cleanups: (() => void)[] = [];
    root.querySelectorAll("pre").forEach((pre) => {
      if (pre.parentElement?.dataset.codeWrap) return;
      const wrap = document.createElement("div");
      wrap.dataset.codeWrap = "1";
      wrap.style.position = "relative";
      pre.replaceWith(wrap);
      wrap.appendChild(pre);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = copyLabel;
      btn.setAttribute("aria-label", copyLabel);
      btn.className =
        "absolute right-2 top-2 border border-rule bg-paper px-2 py-1 font-mono text-xs text-muted hover:text-ink";
      const onClick = async () => {
        await navigator.clipboard.writeText(pre.innerText);
        btn.textContent = copiedLabel;
        setTimeout(() => (btn.textContent = copyLabel), 1600);
      };
      btn.addEventListener("click", onClick);
      wrap.appendChild(btn);
      cleanups.push(() => btn.removeEventListener("click", onClick));
    });
    return () => cleanups.forEach((c) => c());
  }, [html, copyLabel, copiedLabel]);
  return <div ref={ref} className={cn("prose-oz", className)} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function CopyButton({ text, label, copiedLabel }: { text: string; label: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      }}
      className="inline-flex min-h-9 items-center gap-1.5 border border-rule bg-paper px-2.5 font-mono text-xs text-muted hover:text-ink"
    >
      {copied ? <Check aria-hidden className="h-3.5 w-3.5" /> : <Copy aria-hidden className="h-3.5 w-3.5" />}
      <span aria-live="polite">{copied ? copiedLabel : label}</span>
    </button>
  );
}
