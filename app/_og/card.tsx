import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png";

// Same tokens as the dark theme in app/globals.css.
const BG = "#0e0f13";
const INK = "#edeef3";
const MUTED = "#a3a7b3";
const LINE = "#6f7380";
const ACCENT = "#ff86b8";

const PAD = 72;
const TICK_STEP = 12;
const MAJOR_EVERY = 8;

// Bricolage Grotesque (SIL OFL, see assets/fonts/OFL.txt), static instances cut from
// the variable font: satori reads one outline per font entry, so the condensed
// display weight and the small-label weight are separate files.
const fontDir = join(process.cwd(), "assets", "fonts");
const loadFonts = async () => [
  {
    name: "Bricolage",
    data: await readFile(join(fontDir, "BricolageGrotesque-ExtraCondensed-ExtraBold.ttf")),
    weight: 800 as const,
    style: "normal" as const,
  },
  {
    name: "Bricolage",
    data: await readFile(join(fontDir, "BricolageGrotesque-Medium.ttf")),
    weight: 500 as const,
    style: "normal" as const,
  },
];

// The timeline scale used as the site's hero baseline: minor ticks every 12 px,
// major ticks every 96 px, and the accent playhead at the left edge.
function Ruler() {
  const count = Math.floor((OG_SIZE.width - PAD * 2) / TICK_STEP) + 1;
  return (
    <div style={{ display: "flex", position: "relative", height: 44, width: "100%" }}>
      {Array.from({ length: count }, (_, i) => {
        const major = i % MAJOR_EVERY === 0;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: i * TICK_STEP,
              bottom: 0,
              width: 2,
              height: major ? 28 : 14,
              background: LINE,
            }}
          />
        );
      })}
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          width: 8,
          height: 44,
          background: ACCENT,
        }}
      />
    </div>
  );
}

type CardProps = {
  /** Large line. */
  headline: string;
  /** Font size of the headline in px. */
  headlineSize: number;
  /** Line under the headline. */
  sub: string;
  /** Small line above the headline. */
  kicker: string;
  /** Small line right of the ruler's baseline row. */
  footer: string;
};

export async function renderCard({ headline, headlineSize, sub, kicker, footer }: CardProps) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: `${PAD - 8}px ${PAD}px 56px`,
          background: BG,
          color: INK,
          fontFamily: "Bricolage",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, fontWeight: 500, color: ACCENT }}>
          {kicker}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: headlineSize,
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: "-0.02em",
              marginBottom: 28,
            }}
          >
            {headline}
          </div>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 500, color: MUTED }}>{sub}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <Ruler />
          <div
            style={{
              display: "flex",
              marginTop: 20,
              fontSize: 26,
              fontWeight: 500,
              color: MUTED,
            }}
          >
            {footer}
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: await loadFonts() },
  );
}
