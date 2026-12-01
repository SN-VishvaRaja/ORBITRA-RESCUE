import { DEMO_STATS } from "../data/chennaiDemoData";

const ACCENT_MAP = {
  cyan: "border-cyan-500/30 from-cyan-500/15 to-transparent text-cyan-300",
  blue: "border-blue-500/30 from-blue-500/15 to-transparent text-blue-300",
  orange:
    "border-orange-500/30 from-orange-500/15 to-transparent text-orange-300",
  emerald:
    "border-emerald-500/30 from-emerald-500/15 to-transparent text-emerald-300",
};

/**
 * Top KPI summary cards (clearly labelled as demonstration baseline metrics).
 */
export default function StatCards() {
  return (
    <section aria-label="Disaster assessment summary metrics">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {DEMO_STATS.map((stat) => (
          <article
            key={stat.id}
            className={`rounded-xl border bg-gradient-to-br bg-[#0b1830] p-4 shadow-md ${
              ACCENT_MAP[stat.accent] || ACCENT_MAP.cyan
            }`}
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {stat.label}
              </p>
              <span className="rounded bg-slate-900/80 px-1.5 py-0.5 text-[10px] font-semibold text-slate-300">
                DEMO
              </span>
            </div>
            <p className="mt-2 text-2xl font-bold tracking-tight text-white">
              {stat.value}
            </p>
            <p className="mt-1 text-xs text-slate-400">{stat.subtext}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
