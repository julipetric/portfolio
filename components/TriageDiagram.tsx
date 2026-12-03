import { labels } from "./labels";

// Generic flow of the alert-triage agent: no logos, no internal names. Text and
// strokes read the color tokens, so the diagram follows the color scheme.
// Two layouts are drawn: a horizontal one from the `lg` breakpoint up and a vertical
// one below it; the hidden one is `display: none`, so only one reaches assistive tech.

const DESCRIPTION =
  "A Slack alert starts the agent. The agent consults a knowledge base of known provider errors and exchanges data with its tools: New Relic, Grafana, the code repository and user-information endpoints. It produces a diagnosis and applies an idempotent fix, and an engineer validates the result.";

const TOOLS = ["New Relic", "Grafana", "Code repository", "User-info endpoints"];

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <marker
        id={id}
        viewBox="0 0 10 10"
        refX="9"
        refY="5"
        markerWidth="7"
        markerHeight="7"
        orient="auto-start-reverse"
      >
        <path d="M0 0 L10 5 L0 10 z" className="dg-head" />
      </marker>
    </defs>
  );
}

type NodeProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  agent?: boolean;
  soft?: boolean;
};

function Node({ x, y, w, h, title, sub, agent, soft }: NodeProps) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  const titleY = sub ? cy - 5 : cy + 6;
  const textClass = agent ? "dg-text dg-on-accent" : "dg-text";
  const subClass = agent ? "dg-sub dg-on-accent" : "dg-sub";
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={12}
        className={agent ? "dg-box dg-agent" : soft ? "dg-soft" : "dg-box"}
      />
      <text x={cx} y={titleY} textAnchor="middle" className={textClass}>
        {title}
      </text>
      {sub && (
        <text x={cx} y={cy + 17} textAnchor="middle" className={subClass}>
          {sub}
        </text>
      )}
    </g>
  );
}

function Arrow({ d, id, both }: { d: string; id: string; both?: boolean }) {
  return (
    <path
      d={d}
      className="dg-line"
      markerEnd={`url(#${id})`}
      markerStart={both ? `url(#${id})` : undefined}
    />
  );
}

function ToolsBox({
  x,
  y,
  w,
  h,
  columns,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  columns: boolean;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} className="dg-box" />
      <text x={x + 18} y={y + 30} className="dg-text">
        Tools
      </text>
      {columns ? (
        <>
          <text x={x + 18} y={y + 60} className="dg-sub">
            {TOOLS[0]}
          </text>
          <text x={x + w / 2 + 6} y={y + 60} className="dg-sub">
            {TOOLS[1]}
          </text>
          <text x={x + 18} y={y + 86} className="dg-sub">
            {TOOLS[2]}
          </text>
          <text x={x + w / 2 + 6} y={y + 86} className="dg-sub">
            {TOOLS[3]}
          </text>
        </>
      ) : (
        <>
          <text x={x + 18} y={y + 58} className="dg-sub">
            {TOOLS[0]}
          </text>
          <text x={x + 18} y={y + 82} className="dg-sub">
            {TOOLS[1]}
          </text>
          <text x={x + 18} y={y + 106} className="dg-sub">
            {TOOLS[2]}
          </text>
          <text x={x + 18} y={y + 130} className="dg-sub">
            User-info
          </text>
          <text x={x + 18} y={y + 148} className="dg-sub">
            endpoints
          </text>
        </>
      )}
    </g>
  );
}

function Horizontal() {
  return (
    <svg
      viewBox="0 0 958 440"
      role="img"
      aria-labelledby="triage-h-title triage-h-desc"
      className="dg hidden lg:block"
    >
      <title id="triage-h-title">{labels.diagramTitle}</title>
      <desc id="triage-h-desc">{DESCRIPTION}</desc>
      <Defs id="triage-h-arrow" />
      <Node x={0} y={154} w={150} h={88} title="Slack alert" sub="on-call" />
      <Node x={202} y={154} w={150} h={88} title="Agent" sub="tool calling" agent />
      <Node x={404} y={154} w={150} h={88} title="Diagnosis" sub="why it fired" />
      <Node x={606} y={154} w={150} h={88} title="Idempotent fix" sub="safe to re-run" />
      <Node x={808} y={154} w={150} h={88} title="Engineer" sub="validates" />
      <Node x={167} y={4} w={220} h={68} title="Knowledge base" sub="known provider errors" soft />
      <ToolsBox x={97} y={330} w={360} h={104} columns />
      <Arrow id="triage-h-arrow" d="M150 198 H202" />
      <Arrow id="triage-h-arrow" d="M352 198 H404" />
      <Arrow id="triage-h-arrow" d="M554 198 H606" />
      <Arrow id="triage-h-arrow" d="M756 198 H808" />
      <Arrow id="triage-h-arrow" d="M277 72 V154" />
      <Arrow id="triage-h-arrow" d="M277 242 V330" both />
    </svg>
  );
}

function Vertical() {
  return (
    <svg
      viewBox="0 0 340 468"
      role="img"
      aria-labelledby="triage-v-title triage-v-desc"
      className="dg mx-auto block max-w-[24rem] lg:hidden"
    >
      <title id="triage-v-title">{labels.diagramTitle}</title>
      <desc id="triage-v-desc">{DESCRIPTION}</desc>
      <Defs id="triage-v-arrow" />
      <Node x={190} y={0} w={150} h={56} title="Slack alert" />
      <Node x={190} y={84} w={150} h={120} title="Agent" sub="tool calling" agent />
      <Node x={190} y={232} w={150} h={56} title="Diagnosis" />
      <Node x={190} y={316} w={150} h={56} title="Idempotent fix" />
      <Node x={190} y={400} w={150} h={64} title="Engineer" sub="validates" />
      <Node x={0} y={84} w={150} h={72} title="Knowledge base" sub="known errors" soft />
      <ToolsBox x={0} y={176} w={150} h={176} columns={false} />
      <Arrow id="triage-v-arrow" d="M265 56 V84" />
      <Arrow id="triage-v-arrow" d="M150 120 H190" />
      <Arrow id="triage-v-arrow" d="M150 190 H190" both />
      <Arrow id="triage-v-arrow" d="M265 204 V232" />
      <Arrow id="triage-v-arrow" d="M265 288 V316" />
      <Arrow id="triage-v-arrow" d="M265 372 V400" />
    </svg>
  );
}

export function TriageDiagram() {
  return (
    <figure className="m-0">
      <Horizontal />
      <Vertical />
    </figure>
  );
}

// Small, decorative rendition for the work card: the card's text carries the meaning.
export function TriageDiagramMini() {
  return (
    <svg viewBox="-2 -2 484 254" aria-hidden="true" focusable="false" className="dg dg-mini">
      <Defs id="triage-m-arrow" />
      <Node x={0} y={40} w={96} h={64} title="Alert" />
      <Node x={128} y={40} w={96} h={64} title="Agent" agent />
      <Node x={256} y={40} w={96} h={64} title="Fix" />
      <Node x={384} y={40} w={96} h={64} title="Review" />
      <Node x={104} y={160} w={144} h={64} title="Tools" soft />
      <Arrow id="triage-m-arrow" d="M96 72 H128" />
      <Arrow id="triage-m-arrow" d="M224 72 H256" />
      <Arrow id="triage-m-arrow" d="M352 72 H384" />
      <Arrow id="triage-m-arrow" d="M176 104 V160" both />
    </svg>
  );
}
