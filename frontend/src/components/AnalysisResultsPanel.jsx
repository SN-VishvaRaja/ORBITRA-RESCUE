import { DEMO_DETECTIONS } from "../data/chennaiDemoData";

/**
 * Displays structured detection & georeferencing output schema (Demo Preview).
 */
export default function AnalysisResultsPanel() {
  return (
    <section
      aria-labelledby="analysis-results-heading"
      className="rounded-xl border border-slate-800/90 bg-[#0b1830] p-4 shadow-lg"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <div>
          <h2
            id="analysis-results-heading"
            className="text-base font-semibold text-white"
          >
            AI Analysis &amp; Detection Records
          </h2>
          <p className="text-xs text-slate-400">
            Sample schema preview • Real YOLO/OpenCV inference not yet connected
          </p>
        </div>
        <span className="rounded-full border border-orange-500/40 bg-orange-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-orange-300">
          Demo Preview
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400">
              <th className="py-2 pr-3 font-semibold">Class</th>
              <th className="py-2 pr-3 font-semibold">Conf.</th>
              <th className="py-2 pr-3 font-semibold">BBox</th>
              <th className="py-2 pr-3 font-semibold">Georeferenced Coords</th>
              <th className="py-2 font-semibold">Zone</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70 text-slate-200">
            {DEMO_DETECTIONS.map((row) => (
              <tr key={row.id} className="hover:bg-slate-800/30">
                <td className="py-2.5 pr-3 font-medium text-cyan-300">
                  {row.objectClass}
                </td>
                <td className="py-2.5 pr-3">
                  {(row.confidence * 100).toFixed(0)}%
                </td>
                <td className="py-2.5 pr-3 font-mono text-[11px] text-slate-400">
                  {row.bbox}
                </td>
                <td className="py-2.5 pr-3 font-mono text-[11px]">
                  {row.lat.toFixed(4)}, {row.lng.toFixed(4)}
                </td>
                <td className="py-2.5 text-slate-300">{row.zone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
