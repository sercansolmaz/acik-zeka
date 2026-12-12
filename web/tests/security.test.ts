import { describe, expect, it } from "vitest";
import { renderMarkdown } from "@/lib/markdown";
import { jsonLd } from "@/lib/seo";
import { pickLocale } from "@/proxy";

describe("markdown sanitization", () => {
  it("drops raw HTML and script tags", async () => {
    const html = await renderMarkdown('Merhaba <script>alert(1)</script><img src=x onerror="alert(1)">');
    expect(html).not.toMatch(/<script|onerror/i);
  });

  it("removes javascript: links", async () => {
    const html = await renderMarkdown("[tıkla](javascript:alert(1))");
    expect(html).not.toMatch(/javascript:/i);
  });

  it("keeps code blocks and heading ids", async () => {
    const html = await renderMarkdown("## Kurulum\n\n```python\nprint('ç')\n```");
    expect(html).toContain('id="kurulum"');
    expect(html).toContain('class="language-python"');
  });
});

describe("json-ld", () => {
  it("escapes </script>", () => {
    expect(jsonLd({ a: "</script><script>x" })).not.toContain("</script>");
  });
});

describe("locale negotiation", () => {
  it("defaults to Turkish", () => {
    expect(pickLocale(null)).toBe("tr");
    expect(pickLocale("de-DE,fr;q=0.8")).toBe("tr");
  });
  it("honours English preference and q-values", () => {
    expect(pickLocale("en-US,en;q=0.9")).toBe("en");
    expect(pickLocale("tr;q=0.5,en;q=0.9")).toBe("en");
  });
  it("treats q=0 as not acceptable and ignores junk", () => {
    expect(pickLocale("en;q=0,tr;q=0.1")).toBe("tr");
    expect(pickLocale("en;q=0")).toBe("tr");
    expect(pickLocale("en;q=abc,tr")).toBe("tr");
  });
});
