import fs from "node:fs";
import { expect, it } from "vitest";

it("identifies the publisher and explains model use before the home tools", () => {
  const source = fs.readFileSync("portable/site.html", "utf8");
  const home = source.slice(source.indexOf("function home()"), source.indexOf("${window.toolMenu()}"));
  expect(home).toContain("<h1>Açık Zekâ</h1>");
  expect(home).toContain("TÜBİTAK veya TÜBİTAK BİLGEM ile resmî bir bağlantısı yoktur");
  expect(home).toContain("Bu sitede BİLGE çalıştırılmaz");
});

it("keeps model attribution out of unconditional project notices", () => {
  for (const name of ["README.md", "README.tr.md", "NOTICE", "content/en/pages/about.md", "content/tr/pages/about.md"]) {
    const text = fs.readFileSync("../" + name, "utf8");
    expect(text).not.toMatch(/Built with Bilge|Bilge ile geliştirilmiştir/i);
  }
});
