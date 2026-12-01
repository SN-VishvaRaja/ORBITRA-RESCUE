import { DEMO_RECOMMENDATIONS } from "../data/chennaiDemoData";

/**
 * Prioritized flood emergency response recommendations (Demo Scenario).
 */
export default function EmergencyResponsePanel() {
  return (
    <section
      aria-labelledby="response-panel-heading"
      className="rounded-xl border border-slate-800/90 bg-[#0b1830] p-4 shadow-lg"
    >
      <div className="flex items-center justify-between gap-2 pb-3">
        <div>
          <h2
            id="response-panel-heading"
            className="text-base font-semibold text-white"
          >
            Emergency Response Dispatch
          </h2>
          <p className="text-xs text-slate-400">
            Prioritized team, equipment &amp; supply recommendations
          </p>
        </div>
        <span className="rounded-full border border-orange-500/40 bg-orange-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-orange-300">
          Demo Scenario
        </span>
      </div>

      <div className="space-y-3">
        {DEMO_RECOMMENDATIONS.map((item) => (
          <article
            key={item.id}
            className="rounded-lg border border-slate-800 bg-slate-900/60 p-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-orange-300">
                {item.priority}
              </span>
              <span className="text-xs font-medium text-cyan-300">
                {item.sector}
              </span>
            </div>
            <p className="mt-1.5 text-sm font-medium text-white">
              {item.action}
            </p>
            <p className="mt-1 text-xs text-slate-400">{item.rationale}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
