import { ImageResponse } from "next/og";
import sharp from "sharp";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { firm } from "@/lib/site";

/* Shared renderer for every link-preview image (Open Graph + Twitter). */

export const ogSize = { width: 1200, height: 630 };
/* JPEG keeps each card well under the ~300 KB that WhatsApp accepts for link previews. */
export const ogContentType = "image/jpeg";

const fontDir = join(process.cwd(), "node_modules/@fontsource/cormorant-garamond/files");
const interDir = join(process.cwd(), "node_modules/@fontsource/inter/files");

/* Cached so the images are prerendered at build time (Cache Components treats raw file IO as dynamic). */
async function loadFonts() {
  "use cache";
  const files = await Promise.all([
    readFile(join(fontDir, "cormorant-garamond-latin-500-normal.woff")),
    readFile(join(fontDir, "cormorant-garamond-latin-600-normal.woff")),
    readFile(join(fontDir, "cormorant-garamond-latin-500-italic.woff")),
    readFile(join(interDir, "inter-latin-500-normal.woff")),
    readFile(join(interDir, "inter-latin-700-normal.woff")),
  ]);
  return files.map((f) => f.toString("base64"));
}

async function photoDataUrl(publicPath: string) {
  "use cache";
  const buf = await readFile(join(process.cwd(), "public", publicPath));
  return `data:image/jpeg;base64,${buf.toString("base64")}`;
}

const toBuffer = (b64: string) => Buffer.from(b64, "base64");

export type OgInput = {
  /** Small label above the title, e.g. "Practice Area 01". */
  eyebrow: string;
  /** Main headline. Wrap one word in *asterisks* to render it as a gradient italic accent. */
  title: string;
  /** One-line supporting text. */
  subtitle: string;
  /** Two or three hex colours for the accent gradient. */
  colors?: string[];
  /** Photo under /public to show in the arch on the right. */
  photo?: string;
  /** Shown in place of a photo: a big number or initials. */
  badge?: string;
  /** Caption under the arch. */
  caption?: string;
};

const SANS = "Inter";

export async function renderOg({
  eyebrow,
  title,
  subtitle,
  colors = ["#7c4dff", "#d946ef", "#f97316"],
  photo,
  badge,
  caption,
}: OgInput) {
  const [serif500, serif600, serifItalic, inter500, inter700] = (await loadFonts()).map(toBuffer);
  const img = photo ? await photoDataUrl(photo) : null;
  const gradient = `linear-gradient(120deg, ${colors.join(", ")})`;
  const [c1, c2, c3 = colors[1]] = colors;

  const words = title
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .flatMap((part) => {
      const accent = part.startsWith("*");
      return part
        .replace(/\*/g, "")
        .split(/\s+/)
        .filter(Boolean)
        .map((text) => ({ text, accent }));
    });
  const titleSize = title.length > 46 ? 64 : title.length > 30 ? 74 : 86;

  const png = new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#060920",
          backgroundImage: [
            `radial-gradient(circle at 8% 0%, ${c1}66 0%, transparent 45%)`,
            `radial-gradient(circle at 100% 100%, ${c3}55 0%, transparent 45%)`,
            `radial-gradient(circle at 70% 20%, ${c2}40 0%, transparent 40%)`,
          ].join(", "),
          color: "white",
          fontFamily: SANS,
        }}
      >
        {/* top accent bar */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 10, backgroundImage: gradient }} />

        {/* left column */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 0 56px 72px",
            width: img || badge ? 760 : 1100,
          }}
        >
          {/* brand */}
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: 999,
                backgroundImage: "linear-gradient(135deg, #6a35f0, #c026d3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "Cormorant",
                fontSize: 36,
                fontWeight: 600,
                boxShadow: "0 10px 30px rgba(124,77,255,0.45)",
              }}
            >
              M
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontFamily: "Cormorant", fontSize: 34, fontWeight: 600, lineHeight: 1 }}>{firm.name}</div>
              <div style={{ fontSize: 16, letterSpacing: 4, color: "#b9b2ff", marginTop: 6 }}>
                {`EST. ${firm.founded} · PESHAWAR, PAKISTAN`}
              </div>
            </div>
          </div>

          {/* headline */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 22 }}>
              <div style={{ width: 44, height: 4, borderRadius: 4, backgroundImage: gradient }} />
              <div style={{ fontSize: 20, letterSpacing: 5, color: "#d6d1ff", fontWeight: 700 }}>
                {eyebrow.toUpperCase()}
              </div>
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                fontFamily: "Cormorant",
                fontWeight: 500,
                fontSize: titleSize,
                lineHeight: 1.02,
                letterSpacing: -1,
              }}
            >
              {words.map((w, i) => (
                <span
                  key={i}
                  style={
                    w.accent
                      ? {
                          fontStyle: "italic",
                          backgroundImage: gradient,
                          backgroundClip: "text",
                          color: "transparent",
                          marginRight: titleSize * 0.26,
                          paddingRight: 4,
                        }
                      : { marginRight: titleSize * 0.22 }
                  }
                >
                  {w.text}
                </span>
              ))}
            </div>
            <div style={{ fontSize: 26, lineHeight: 1.4, color: "#c8cbe8", marginTop: 22, maxWidth: 640 }}>
              {subtitle}
            </div>
          </div>

          {/* footer */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                display: "flex",
                padding: "12px 24px",
                borderRadius: 999,
                backgroundImage: gradient,
                fontSize: 20,
                fontWeight: 700,
              }}
            >
              Book a consultation
            </div>
            <div
              style={{
                display: "flex",
                padding: "11px 22px",
                borderRadius: 999,
                border: "1.5px solid rgba(255,255,255,0.25)",
                fontSize: 20,
                color: "#e6e4ff",
              }}
            >
              {`WhatsApp ${firm.whatsapp}`}
            </div>
          </div>
        </div>

        {/* right visual */}
        {(img || badge) && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              flex: 1,
              paddingRight: 56,
            }}
          >
            <div
              style={{
                display: "flex",
                padding: 6,
                borderRadius: "200px 200px 28px 28px",
                backgroundImage: `linear-gradient(160deg, ${colors.join(", ")})`,
                boxShadow: `0 30px 80px ${c1}66`,
              }}
            >
              {img ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={img}
                  width={330}
                  height={430}
                  alt=""
                  style={{ borderRadius: "194px 194px 22px 22px", objectFit: "cover", objectPosition: "center top" }}
                />
              ) : (
                <div
                  style={{
                    width: 330,
                    height: 430,
                    borderRadius: "194px 194px 22px 22px",
                    backgroundColor: "#0d1233",
                    backgroundImage: `radial-gradient(circle at 50% 30%, ${c2}55 0%, transparent 60%)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "Cormorant",
                    fontSize: badge && badge.length > 2 ? 120 : 170,
                    fontWeight: 600,
                    color: "white",
                  }}
                >
                  {badge}
                </div>
              )}
            </div>
            {caption && (
              <div
                style={{
                  display: "flex",
                  marginTop: -28,
                  padding: "12px 22px",
                  borderRadius: 18,
                  backgroundColor: "white",
                  color: "#060920",
                  fontSize: 19,
                  fontWeight: 700,
                  boxShadow: "0 16px 40px rgba(0,0,0,0.35)",
                }}
              >
                {caption}
              </div>
            )}
          </div>
        )}
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Inter", data: inter500, weight: 500, style: "normal" },
        { name: "Inter", data: inter700, weight: 700, style: "normal" },
        { name: "Cormorant", data: serif500, weight: 500, style: "normal" },
        { name: "Cormorant", data: serif600, weight: 600, style: "normal" },
        { name: "Cormorant", data: serifItalic, weight: 500, style: "italic" },
      ],
    },
  );
  const jpg = await sharp(Buffer.from(await png.arrayBuffer()))
    .jpeg({ quality: 84, mozjpeg: true, chromaSubsampling: "4:4:4" })
    .toBuffer();
  return new Response(new Uint8Array(jpg), {
    headers: { "Content-Type": ogContentType, "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
