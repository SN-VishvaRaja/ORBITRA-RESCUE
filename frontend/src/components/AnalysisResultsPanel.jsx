import { DEMO_DETECTIONS } from "../data/chennaiDemoData";

/** Show real backend detections when available; otherwise retain labelled demo data. */
export default function AnalysisResultsPanel({ analysisResult = null }) {
  const live = Boolean(analysisResult);
  const rows = live ? analysisResult.detections : DEMO_DETECTIONS;

  return (
    <section aria-labelledby="analysis-results-heading" className="rounded-xl border border-slate-800/90 bg-[#0b1830] p-4 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <div>
          <h2 id="analysis-results-heading" className="text-base font-semibold text-white">AI Analysis &amp; Detection Records</h2>
          <p className="text-xs text-slate-400">
            {live ? `${analysisResult.file_name} • ${analysisResult.model} • ${analysisResult.detection_count} detections` : "Sample schema preview • Run image analysis to show model output"}
          </p>
        </div>
        <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase ${live ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300" : "border-orange-500/40 bg-orange-500/10 text-orange-300"}`}>
          {live ? "Live model result" : "Demo preview"}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400">
              <th className="py-2 pr-3 font-semibold">Class</th>
              <th className="py-2 pr-3 font-semibold">Confidence</th>
              <th className="py-2 pr-3 font-semibold">Bounding box</th>
              <th className="py-2 pr-3 font-semibold">Coordinates</th>
              <th className="py-2 font-semibold">Source</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70 text-slate-200">
            {rows.map((row, index) => {
              const className = live ? row.class_name : row.objectClass;
              const confidence = live ? row.confidence : row.confidence;
              const bbox = live ? row.bbox_xyxy.join(", ") : row.bbox;
              const coordinates = live ? "Image pixels" : `${row.lat.toFixed(4)}, ${row.lng.toFixed(4)}`;
              return (
                <tr key={live ? `${className}-${index}` : row.id} className="hover:bg-slate-800/30">
                  <td className="py-2.5 pr-3 font-medium text-cyan-300">{className}</td>
                  <td className="py-2.5 pr-3">{(confidence * 100).toFixed(1)}%</td>
                  <td className="py-2.5 pr-3 font-mono text-[11px] text-slate-400">[{bbox}]</td>
                  <td className="py-2.5 pr-3 font-mono text-[11px]">{coordinates}</td>
                  <td className="py-2.5 text-slate-300">{live ? "Model" : row.zone}</td>
                </tr>
              );
            })}
            {live && rows.length === 0 && (
              <tr><td colSpan="5" className="py-5 text-center text-slate-400">The model returned no detections for this image.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {live && (
        <p className="mt-3 text-[11px] text-amber-300">
          {analysisResult.coordinate_note} {analysisResult.safety_note}
        </p>
      )}
    </section>
  );
}
