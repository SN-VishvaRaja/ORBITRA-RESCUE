import { useState } from "react";
import {
  Circle,
  CircleMarker,
  MapContainer,
  Polyline,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

import {
  CHENNAI_CENTER,
  CHENNAI_DEFAULT_ZOOM,
  DEMO_BLOCKED_ROADS,
  DEMO_DAMAGED_BUILDINGS,
  DEMO_FLOOD_ZONES,
  DEMO_HOSPITALS,
  DEMO_SHELTERS,
} from "../data/chennaiDemoData";

const LAYER_CONFIG = [
  { id: "floodZones", label: "Flood Zones", color: "bg-orange-500" },
  { id: "damagedBuildings", label: "Damaged Buildings", color: "bg-red-500" },
  { id: "blockedRoads", label: "Blocked Roads", color: "bg-amber-400" },
  { id: "hospitals", label: "Hospitals", color: "bg-emerald-400" },
  { id: "shelters", label: "Shelters", color: "bg-cyan-400" },
];

function ResetMapControl() {
  const map = useMap();

  return (
    <button
      type="button"
      onClick={() => map.setView(CHENNAI_CENTER, CHENNAI_DEFAULT_ZOOM)}
      className="rounded-lg border border-cyan-500/40 bg-[#081327]/90 px-3 py-1.5 text-xs font-semibold text-cyan-300 shadow-md backdrop-blur-xs hover:bg-cyan-500/20 focus:outline-none focus:ring-2 focus:ring-cyan-400"
    >
      Reset View (Chennai)
    </button>
  );
}

/**
 * Interactive Leaflet + React-Leaflet + OpenStreetMap view centered on Chennai.
 */
export default function ChennaiMap({ tall = false }) {
  const [layers, setLayers] = useState({
    floodZones: true,
    damagedBuildings: true,
    blockedRoads: true,
    hospitals: true,
    shelters: true,
  });

  function toggleLayer(layerId) {
    setLayers((prev) => ({ ...prev, [layerId]: !prev[layerId] }));
  }

  return (
    <section
      aria-labelledby="chennai-map-heading"
      className="rounded-xl border border-slate-800/90 bg-[#0b1830] p-4 shadow-lg"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <h2
              id="chennai-map-heading"
              className="text-base font-semibold text-white"
            >
              Chennai Geospatial Situational Map
            </h2>
            <span className="rounded-full border border-orange-500/40 bg-orange-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-orange-300">
              Demo Markers
            </span>
          </div>
          <p className="text-xs text-slate-400">
            OpenStreetMap • Center: 13.0827° N, 80.2707° E • Zoom: 11 • Pan &amp;
            zoom enabled
          </p>
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Toggle map layers"
        >
          {LAYER_CONFIG.map((layer) => {
            const active = layers[layer.id];
            return (
              <button
                key={layer.id}
                type="button"
                aria-pressed={active}
                onClick={() => toggleLayer(layer.id)}
                className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                  active
                    ? "border-slate-600 bg-slate-800 text-white"
                    : "border-slate-800 bg-slate-900/60 text-slate-400 opacity-70 hover:opacity-100"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${layer.color}`}
                  aria-hidden="true"
                />
                <span>{layer.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        className={`relative overflow-hidden rounded-lg border border-slate-800 ${
          tall ? "h-[540px]" : "h-[400px]"
        }`}
      >
        <MapContainer
          center={CHENNAI_CENTER}
          zoom={CHENNAI_DEFAULT_ZOOM}
          scrollWheelZoom={true}
          className="h-full w-full z-0"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <div className="leaflet-top leaflet-right p-2.5 pointer-events-auto">
            <div className="leaflet-control">
              <ResetMapControl />
            </div>
          </div>

          {layers.floodZones &&
            DEMO_FLOOD_ZONES.map((zone) => (
              <Circle
                key={zone.id}
                center={zone.center}
                radius={zone.radiusMeters}
                pathOptions={{
                  color: zone.color,
                  fillColor: zone.color,
                  fillOpacity: 0.22,
                  weight: 2,
                }}
              >
                <Popup>
                  <div className="text-xs text-slate-900">
                    <p className="font-bold">{zone.name}</p>
                    <p>Severity: {zone.severity}</p>
                    <p>Estimated Depth: {zone.depthEstimate}</p>
                  </div>
                </Popup>
              </Circle>
            ))}

          {layers.blockedRoads &&
            DEMO_BLOCKED_ROADS.map((road) => (
              <Polyline
                key={road.id}
                positions={road.positions}
                pathOptions={{
                  color: "#f59e0b",
                  weight: 5,
                  dashArray: "8 6",
                }}
              >
                <Popup>
                  <div className="text-xs text-slate-900">
                    <p className="font-bold">{road.name}</p>
                    <p>Status: {road.status}</p>
                  </div>
                </Popup>
              </Polyline>
            ))}

          {layers.damagedBuildings &&
            DEMO_DAMAGED_BUILDINGS.map((bld) => (
              <CircleMarker
                key={bld.id}
                center={bld.coords}
                radius={7}
                pathOptions={{
                  color: "#ffffff",
                  fillColor: "#ef4444",
                  fillOpacity: 0.9,
                  weight: 1.5,
                }}
              >
                <Popup>
                  <div className="text-xs text-slate-900">
                    <p className="font-bold">{bld.name}</p>
                    <p>{bld.damageLevel}</p>
                  </div>
                </Popup>
              </CircleMarker>
            ))}

          {layers.hospitals &&
            DEMO_HOSPITALS.map((hosp) => (
              <CircleMarker
                key={hosp.id}
                center={hosp.coords}
                radius={7}
                pathOptions={{
                  color: "#ffffff",
                  fillColor: "#10b981",
                  fillOpacity: 0.9,
                  weight: 1.5,
                }}
              >
                <Popup>
                  <div className="text-xs text-slate-900">
                    <p className="font-bold">{hosp.name}</p>
                    <p>{hosp.capacity}</p>
                  </div>
                </Popup>
              </CircleMarker>
            ))}

          {layers.shelters &&
            DEMO_SHELTERS.map((shelter) => (
              <CircleMarker
                key={shelter.id}
                center={shelter.coords}
                radius={7}
                pathOptions={{
                  color: "#ffffff",
                  fillColor: "#06b6d4",
                  fillOpacity: 0.9,
                  weight: 1.5,
                }}
              >
                <Popup>
                  <div className="text-xs text-slate-900">
                    <p className="font-bold">{shelter.name}</p>
                    <p>Occupancy: {shelter.occupancy}</p>
                  </div>
                </Popup>
              </CircleMarker>
            ))}
        </MapContainer>
      </div>
    </section>
  );
}
