import type { Metric } from "@/content/types";

type Props = {
  metrics: Metric[];
  asOf?: string;
  /** "card" is the compact size for the home page; "case" the large one. */
  size?: "card" | "case";
};

// Each figure is a definition-list entry; the value is drawn above its label.
export function Metrics({ metrics, asOf, size = "case" }: Props) {
  const big = size === "case";
  return (
    <div>
      <dl className={`flex flex-wrap ${big ? "gap-x-10 gap-y-4" : "gap-x-7 gap-y-3"}`}>
        {metrics.map((m) => (
          <div key={m.label} className="flex flex-col-reverse">
            <dt className="font-heading text-sm text-muted">{m.label}</dt>
            <dd
              className={`font-heading font-bold leading-none tracking-tight [font-variant-numeric:tabular-nums] ${
                big ? "text-4xl sm:text-5xl" : "text-2xl sm:text-3xl"
              }`}
            >
              {m.value}
            </dd>
          </div>
        ))}
      </dl>
      {asOf && <p className="mt-3 font-heading text-sm text-muted">{asOf}</p>}
    </div>
  );
}
