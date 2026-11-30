import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";

/**
 * Shared composition for the site's Open Graph / Twitter card image — one
 * design, reused by both src/app/[locale]/opengraph-image.tsx and
 * src/app/[locale]/twitter-image.tsx (Next requires each file-convention
 * route to export its own alt/size/contentType, so the rendering lives here
 * to avoid maintaining the same card twice).
 *
 * The card is built from the client's own aerial Las Vegas footage (a still
 * from lass.mp4, darkened into a navy grade), the white ALKEIF wordmark, and
 * the site's tagline. Locale-aware: the Arabic card is right-aligned and set
 * in a bundled Arabic font — ImageResponse's default font has no Arabic
 * glyphs and its shaper throws on Arabic text, which used to make
 * /ar/opengraph-image a 500.
 */

export const ogImageSize = { width: 1200, height: 630 };
// JPEG, not ImageResponse's native PNG: the card is mostly a photograph, and
// lossless PNG made it ~950KB — too heavy for WhatsApp/iMessage previews,
// which want well under 300KB. Re-encoded as JPEG (q85) it is ~65KB with no
// visible difference. See toJpegResponse below.
export const ogImageContentType = "image/jpeg" as const;
const OG_JPEG_QUALITY = 85;

// Next's `alt` file-convention export must be a plain string evaluated
// without request params, so it can't vary per `[locale]` the way the
// rendered image does — English is a reasonable, low-visibility fallback for
// this one secondary metadata field either way.
export const ogImageAlt = `${site.name.en} — ${site.tagline.en}`;

// Each asset is spelled out as a literal path. A variadic helper like
// `join(process.cwd(), ...parts)` can't be resolved statically, so Turbopack
// traced the *entire project* (public/ videos included) into the server
// bundle. Literal paths let it include just these three files.
const LOGO_PATH = join(process.cwd(), "public/brand/logo-white.png");
const BACKGROUND_PATH = join(process.cwd(), "src/assets/og-background.jpg");
const FONT_PATH = join(process.cwd(), "src/assets/fonts/Cairo-SemiBold.ttf");

const dataUri = (mime: string, buf: Buffer) => `data:${mime};base64,${buf.toString("base64")}`;

type Assets = { logo: string; background: string; font: ArrayBuffer };
let assetsPromise: Promise<Assets> | null = null;

function loadAssets(): Promise<Assets> {
  // Cached for the life of the server in production; re-read per request in
  // development so swapping an asset doesn't need a restart.
  if (!assetsPromise || process.env.NODE_ENV !== "production") {
    assetsPromise = Promise.all([
      readFile(LOGO_PATH),
      readFile(BACKGROUND_PATH),
      readFile(FONT_PATH),
    ]).then(([logo, background, font]) => ({
      logo: dataUri("image/png", logo),
      background: dataUri("image/jpeg", background),
      font: font.buffer.slice(font.byteOffset, font.byteOffset + font.byteLength) as ArrayBuffer,
    }));
  }
  return assetsPromise;
}

/** Breaks the tagline into two deliberate lines. Left to wrap on its own, the
 *  renderer lays wrapped Arabic lines out left-to-right; explicit single
 *  lines render correctly in both languages. */
function taglineLines(text: string): string[] {
  const comma = text.indexOf("،");
  if (comma > 0) return [text.slice(0, comma + 1), text.slice(comma + 1).trim()];
  const on = text.indexOf(" on the ");
  if (on > 0) return [text.slice(0, on), text.slice(on + 1)];
  return [text];
}

/** Re-encodes ImageResponse's PNG as a progressive JPEG (see ogImageContentType). */
async function toJpegResponse(png: ImageResponse): Promise<Response> {
  const input = Buffer.from(await png.arrayBuffer());
  const jpeg = await sharp(input).jpeg({ quality: OG_JPEG_QUALITY, mozjpeg: true, progressive: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), {
    headers: {
      "Content-Type": ogImageContentType,
      // Same caching ImageResponse applies to its own output.
      "Cache-Control": png.headers.get("Cache-Control") ?? "public, immutable, no-transform, max-age=31536000",
    },
  });
}

export async function renderOgImage(locale: Locale): Promise<Response> {
  return toJpegResponse(await renderOgPng(locale));
}

async function renderOgPng(locale: Locale) {
  const { logo, background, font } = await loadAssets();
  const rtl = locale === "ar";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#0a0f1e",
          fontFamily: "Cairo",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse (Satori) requires a plain <img>, not next/image */}
        <img
          src={background}
          alt=""
          width={1200}
          height={630}
          style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            backgroundImage: rtl
              ? "linear-gradient(270deg, rgba(10,15,30,0.94) 0%, rgba(10,15,30,0.7) 50%, rgba(10,15,30,0.3) 100%)"
              : "linear-gradient(90deg, rgba(10,15,30,0.94) 0%, rgba(10,15,30,0.7) 50%, rgba(10,15,30,0.3) 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            alignItems: rtl ? "flex-end" : "flex-start",
            padding: "72px 80px",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- see above */}
          <img src={logo} width={378} height={210} alt="" />
          <div style={{ marginTop: 34, width: 96, height: 2, backgroundColor: "#6fb3e8" }} />
          <div
            style={{
              marginTop: 26,
              display: "flex",
              flexDirection: "column",
              alignItems: rtl ? "flex-end" : "flex-start",
              fontSize: 38,
              lineHeight: 1.4,
              color: "#eaf1fb",
              direction: rtl ? "rtl" : "ltr",
            }}
          >
            {taglineLines(site.tagline[locale]).map((line) =>
              rtl ? (
                // The renderer shapes each Arabic word correctly but lays a
                // run of words out left-to-right, so set the words in a
                // reversed flex row to get true right-to-left order.
                <div key={line} style={{ display: "flex", flexDirection: "row-reverse", columnGap: 14 }}>
                  {line.split(" ").map((word, i) => (
                    <div key={i} style={{ display: "flex" }}>
                      {word}
                    </div>
                  ))}
                </div>
              ) : (
                <div key={line} style={{ display: "flex" }}>
                  {line}
                </div>
              )
            )}
          </div>
        </div>
      </div>
    ),
    {
      ...ogImageSize,
      fonts: [{ name: "Cairo", data: font, weight: 600, style: "normal" }],
    }
  );
}
