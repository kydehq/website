import type { APIRoute } from "astro";
import { readFileSync } from "node:fs";
import satori from "satori";
import sharp from "sharp";
import { CARD_PAGES, FALLBACK_CARDS, cardText, ogSlug } from "../../data/content-index";

// One card image per page, drawn at build time and written as a static PNG.
// Uses the warm paper & ink ledger style of kyde.com (#F6F4EF / #141413).
export const prerender = true;

const FONTS = "node_modules/@fontsource";
const grotesk = readFileSync(`${FONTS}/schibsted-grotesk/files/schibsted-grotesk-latin-500-normal.woff`);
const groteskBold = readFileSync(`${FONTS}/schibsted-grotesk/files/schibsted-grotesk-latin-600-normal.woff`);
const mono = readFileSync(`${FONTS}/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff`);

const W = 1200;
const H = 630;
const BG = "#F6F4EF";
const INK = "#141413";
const INK2 = "#57554E";
const RULE = "#D6D3CB";

const titleSize = (title: string): number => {
  if (title.length > 78) return 48;
  if (title.length > 54) return 56;
  if (title.length > 32) return 64;
  return 74;
};

const el = (type: string, style: Record<string, unknown>, children?: unknown) => ({
  type,
  props: children === undefined ? { style } : { style, children },
});

export function getStaticPaths() {
  return [
    ...CARD_PAGES.map((entry) => ({
      params: { slug: ogSlug(entry.href) },
      props: { ...cardText(entry), kind: entry.kind },
    })),
    ...Object.values(FALLBACK_CARDS).map(({ slug, title, kind }) => ({
      params: { slug },
      props: { title, kind },
    })),
  ];
}

export const GET: APIRoute = async ({ props }) => {
  const raw = props as { title: string; kind: string; sub?: string };
  // Schibsted Grotesk has no glyph for the non-breaking hyphen U+2011 and would
  // draw a box. Draw a plain hyphen followed by a word joiner (U+2060), which
  // keeps the same no-break rule: "KI\u2011Agenten" never splits after "KI-".
  const nb = (text?: string) => text?.replace(/\u2011/g, "-\u2060");
  const title = nb(raw.title) as string;
  const sub = nb(raw.sub);
  const { kind } = raw;
  const size = titleSize(title);

  const svg = await satori(
    el(
      "div",
      {
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: W,
        height: H,
        backgroundColor: BG,
        padding: "56px 68px",
      },
      [
        // Top header bar matching kyde.com wordmark
        el(
          "div",
          {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingBottom: 24,
            borderBottom: `1px solid ${RULE}`,
          },
          [
            el("div", { display: "flex", alignItems: "center", gap: 16 }, [
              el(
                "div",
                {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 36,
                  height: 36,
                  border: `1.5px solid ${INK}`,
                  fontFamily: "IBM Plex Mono",
                  fontSize: 20,
                  color: INK,
                },
                "K",
              ),
              el("div", { display: "flex", alignItems: "baseline", gap: 10 }, [
                el("span", { fontFamily: "Schibsted Grotesk", fontWeight: 600, fontSize: 24, color: INK }, "Kyde"),
                el(
                  "span",
                  { fontFamily: "Schibsted Grotesk", fontWeight: 500, fontSize: 20, color: INK2 },
                  "Runtime Anomaly Detection & Compliance",
                ),
              ]),
            ]),
            el(
              "div",
              {
                display: "flex",
                fontFamily: "IBM Plex Mono",
                fontSize: 16,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: INK2,
              },
              kind,
            ),
          ],
        ),

        // Main headline
        el(
          "div",
          {
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            flexGrow: 1,
            paddingTop: 28,
            paddingBottom: 28,
          },
          [
            el(
              "div",
              {
                display: "flex",
                fontFamily: "Schibsted Grotesk",
                fontWeight: 500,
                fontSize: size,
                lineHeight: 1.08,
                letterSpacing: -0.025 * size,
                color: INK,
                maxWidth: 1040,
              },
              title,
            ),
            ...(sub
              ? [
                  el(
                    "div",
                    {
                      display: "flex",
                      fontFamily: "Schibsted Grotesk",
                      fontWeight: 500,
                      fontSize: 30,
                      lineHeight: 1.3,
                      color: INK2,
                      marginTop: 26,
                      maxWidth: 980,
                    },
                    sub,
                  ),
                ]
              : []),
          ],
        ),

        // Bottom footer bar
        el(
          "div",
          {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: `1px solid ${RULE}`,
            paddingTop: 20,
          },
          [
            el(
              "div",
              {
                display: "flex",
                fontFamily: "IBM Plex Mono",
                fontSize: 18,
                color: INK,
              },
              "kyde.com",
            ),
            el(
              "div",
              {
                display: "flex",
                fontFamily: "IBM Plex Mono",
                fontSize: 16,
                color: INK2,
              },
              "Metadata only · Built in Munich · EU",
            ),
          ],
        ),
      ],
    ),
    {
      width: W,
      height: H,
      fonts: [
        { name: "Schibsted Grotesk", data: grotesk, weight: 500, style: "normal" },
        { name: "Schibsted Grotesk", data: groteskBold, weight: 600, style: "normal" },
        { name: "IBM Plex Mono", data: mono, weight: 500, style: "normal" },
      ],
    },
  );

  const png = await sharp(Buffer.from(svg))
    .flatten({ background: BG })
    .removeAlpha()
    .png({ compressionLevel: 9 })
    .toBuffer();

  return new Response(new Uint8Array(png), {
    headers: {
      "content-type": "image/png",
      "cache-control": "public, max-age=31536000, immutable",
    },
  });
};
