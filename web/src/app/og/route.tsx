import { ImageResponse } from "next/og";
import { site } from "@/config/site";

/** Dynamic social image: /og?title=...&locale=tr */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("title") ?? site.name).slice(0, 140);
  const locale = searchParams.get("locale") === "en" ? "en" : "tr";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#fbfaf7", color: "#14130f", padding: 72, borderTop: "24px solid #14130f" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 32 }}>
          <div style={{ width: 28, height: 28, background: "#a4410e" }} />
          <span>{locale === "tr" ? site.name : site.nameEn}</span>
        </div>
        <div style={{ fontSize: 68, fontWeight: 600, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: 1000 }}>{title}</div>
        <div style={{ fontSize: 24, color: "#5b5850" }}>
          {locale === "tr" ? "Bağımsız açık kaynak proje · TÜBİTAK'ın resmî ürünü değildir" : "Independent open-source project · Not an official TÜBİTAK product"}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      // Same query → same image; let the CDN / browser keep it instead of re-rendering.
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800, immutable" },
    },
  );
}
