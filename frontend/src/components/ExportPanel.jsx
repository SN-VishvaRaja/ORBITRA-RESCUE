import { useState } from "react";
import { DEMO_DETECTIONS } from "../data/chennaiDemoData";

function triggerDownload(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * CSV and GeoJSON export interface for detection records (exports demo preview records).
 */
export default function ExportPanel() {
  const [lastExport, setLastExport] = useState("");

  function exportCsv() {
    const headers = [
      "id",
      "object_class",
      "confidence",
      "bbox",
      "latitude",
      "longitude",
      "zone",
      "timestamp",
      "is_demo",
    ];
    const rows = DEMO_DETECTIONS.map((d) =>
      [
        d.id,
        `"${d.objectClass}"`,
        d.confidence,
        `"${d.bbox}"`,
        d.lat,
        d.lng,
        `"${d.zone}"`,
        d.timestamp,
        d.isDemo,
      ].join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    triggerDownload(csv, "orbitra_rescue_chennai_demo.csv", "text/csv;charset=utf-8;");
    setLastExport("Exported orbitra_rescue_chennai_demo.csv (Demo records)");
  }

  function exportGeoJson() {
    const featureCollection = {
      type: "FeatureCollection",
      metadata: {
        source: "ORBITRA RESCUE Frontend Preview",
        isDemo: true,
        location: "Chennai, Tamil Nadu, India",
      },
      features: DEMO_DETECTIONS.map((d) => ({
        type: "Feature",
        geometry: {
          type: "Point",
          coordinates: [d.lng, d.lat],
        },
        properties: {
          id: d.id,
          objectClass: d.objectClass,
          confidence: d.confidence,
          bbox: d.bbox,
          zone: d.zone,
          timestamp: d.timestamp,
          isDemo: d.isDemo,
        },
      })),
    };
    triggerDownload(
      JSON.stringify(featureCollection, null, 2),
      "orbitra_rescue_chennai_demo.geojson",
      "application/geo+json"
    );
    setLastExport("Exported orbitra_rescue_chennai_demo.geojson (Demo records)");
  }

  return (
    <section
      aria-labelledby="export-panel-heading"
      className="rounded-xl border border-slate-800/90 bg-[#0b1830] p-4 shadow-lg"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            id="export-panel-heading"
            className="text-base font-semibold text-white"
          >
            Geospatial &amp; Tabular Export
          </h2>
          <p className="text-xs text-slate-400">
            Download detection records in CSV or GeoJSON format (currently
            exports labelled demo records)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={exportCsv}
            className="rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/25 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            Export CSV
          </button>
          <button
            type="button"
            onClick={exportGeoJson}
            className="rounded-lg border border-blue-500/40 bg-blue-500/15 px-3.5 py-2 text-xs font-semibold text-blue-200 transition hover:bg-blue-500/25 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            Export GeoJSON
          </button>
        </div>
      </div>

      {lastExport && (
        <p role="status" className="mt-3 text-xs font-medium text-emerald-300">
          {lastExport}
        </p>
      )}
    </section>
  );
}
