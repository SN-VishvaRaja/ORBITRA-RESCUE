/**
 * Demonstration geospatial and disaster-assessment data for Chennai, Tamil Nadu.
 * All operational metrics, flood polygons, and incident markers are clearly
 * labelled as [DEMO] placeholders for UI visualization only.
 */

export const CHENNAI_CENTER = [13.0827, 80.2707];
export const CHENNAI_DEFAULT_ZOOM = 11;

export const DEMO_STATS = [
  {
    id: "affected-area",
    label: "Affected Area",
    value: "42.6 km²",
    subtext: "Demo baseline • 3 flood basins",
    accent: "cyan",
  },
  {
    id: "detected-objects",
    label: "Detected Objects",
    value: "1,284",
    subtext: "Demo preview • People, vehicles, roofs",
    accent: "blue",
  },
  {
    id: "critical-zones",
    label: "Critical Zones",
    value: "7",
    subtext: "Demo baseline • High-priority sectors",
    accent: "orange",
  },
  {
    id: "response-units",
    label: "Response Units",
    value: "18",
    subtext: "Demo roster • Boats, NDRF, medical",
    accent: "emerald",
  },
];

export const DEMO_FLOOD_ZONES = [
  {
    id: "fz-velachery",
    name: "[DEMO] Velachery – Pallikaranai Basin",
    severity: "Critical",
    depthEstimate: "1.4 m (Demo)",
    center: [12.9755, 80.2206],
    radiusMeters: 2200,
    color: "#f97316",
  },
  {
    id: "fz-saidapet",
    name: "[DEMO] Adyar River – Saidapet Corridor",
    severity: "High",
    depthEstimate: "1.1 m (Demo)",
    center: [13.0213, 80.2231],
    radiusMeters: 1700,
    color: "#06b6d4",
  },
  {
    id: "fz-ennore",
    name: "[DEMO] North Chennai – Ennore Lowland",
    severity: "Moderate",
    depthEstimate: "0.7 m (Demo)",
    center: [13.1956, 80.3088],
    radiusMeters: 2000,
    color: "#3b82f6",
  },
];

export const DEMO_DAMAGED_BUILDINGS = [
  {
    id: "bld-1",
    name: "[DEMO] Structure Cluster #104 (Velachery)",
    damageLevel: "Severe Roof / Ground Inundation",
    coords: [12.9815, 80.218],
  },
  {
    id: "bld-2",
    name: "[DEMO] Structure Cluster #219 (Saidapet)",
    damageLevel: "Moderate Structural Waterlogging",
    coords: [13.0238, 80.2275],
  },
  {
    id: "bld-3",
    name: "[DEMO] Warehouse Block #087 (Ennore)",
    damageLevel: "Partial Perimeter Submersion",
    coords: [13.1902, 80.3025],
  },
];

export const DEMO_BLOCKED_ROADS = [
  {
    id: "rd-1",
    name: "[DEMO] Velachery Main Rd – Submergence",
    status: "Impassable (Demo)",
    positions: [
      [12.9901, 80.2178],
      [12.9765, 80.2212],
    ],
  },
  {
    id: "rd-2",
    name: "[DEMO] Maraimalai Adigal Bridge Approach",
    status: "Restricted – High Water (Demo)",
    positions: [
      [13.0235, 80.221],
      [13.016, 80.2265],
    ],
  },
];

export const DEMO_HOSPITALS = [
  {
    id: "hosp-1",
    name: "[DEMO] Rajiv Gandhi Govt General Hospital",
    capacity: "Emergency Trauma Ready (Demo)",
    coords: [13.0816, 80.2756],
  },
  {
    id: "hosp-2",
    name: "[DEMO] Government Stanley Medical College",
    capacity: "North Sector Triage (Demo)",
    coords: [13.1067, 80.287],
  },
  {
    id: "hosp-3",
    name: "[DEMO] Guindy / Adyar Relief Medical Post",
    capacity: "South Sector Support (Demo)",
    coords: [13.0086, 80.2367],
  },
];

export const DEMO_SHELTERS = [
  {
    id: "sh-1",
    name: "[DEMO] Relief Shelter – T. Nagar Community Hall",
    occupancy: "140 / 300 (Demo)",
    coords: [13.0418, 80.2341],
  },
  {
    id: "sh-2",
    name: "[DEMO] Relief Shelter – Perambur School Campus",
    occupancy: "95 / 250 (Demo)",
    coords: [13.1187, 80.2332],
  },
  {
    id: "sh-3",
    name: "[DEMO] Relief Shelter – Tambaram Civic Center",
    occupancy: "210 / 400 (Demo)",
    coords: [12.9249, 80.1],
  },
];

export const AI_AGENTS_STATUS = [
  {
    id: "agent-image",
    name: "Image Interpretation Agent",
    role: "UAV & satellite frame object detection",
    status: "Standby",
    detail: "Scaffolded in backend/app/agents/base.py (pipeline pending)",
  },
  {
    id: "agent-damage",
    name: "Damage Assessment Agent",
    role: "Building, road & infrastructure severity scoring",
    status: "Standby",
    detail: "Awaiting YOLO/OpenCV model weights",
  },
  {
    id: "agent-spatial",
    name: "Spatial Reasoning Agent",
    role: "GNSS georeferencing & route accessibility",
    status: "Standby",
    detail: "Scaffolded in backend/app/geospatial/",
  },
  {
    id: "agent-priority",
    name: "Prioritization Agent",
    role: "Multi-factor risk & population urgency ranking",
    status: "Standby",
    detail: "Ready for Phase 2 integration",
  },
  {
    id: "agent-response",
    name: "Response Planning Agent",
    role: "Team, boat, medical & supply dispatch",
    status: "Standby",
    detail: "Ready for Phase 2 integration",
  },
];

export const DEMO_DETECTIONS = [
  {
    id: "det-001",
    objectClass: "Stranded Person",
    confidence: 0.91,
    bbox: "[412, 228, 468, 310]",
    lat: 12.9762,
    lng: 80.2215,
    zone: "Velachery",
    timestamp: "2026-12-01T05:10:00Z",
    isDemo: true,
  },
  {
    id: "det-002",
    objectClass: "Submerged Vehicle",
    confidence: 0.88,
    bbox: "[185, 340, 310, 425]",
    lat: 13.0219,
    lng: 80.2241,
    zone: "Saidapet",
    timestamp: "2026-12-01T05:11:15Z",
    isDemo: true,
  },
  {
    id: "det-003",
    objectClass: "Flooded Building",
    confidence: 0.94,
    bbox: "[60, 110, 520, 490]",
    lat: 12.9815,
    lng: 80.218,
    zone: "Velachery",
    timestamp: "2026-12-01T05:12:30Z",
    isDemo: true,
  },
  {
    id: "det-004",
    objectClass: "Blocked Road Segment",
    confidence: 0.85,
    bbox: "[90, 200, 610, 290]",
    lat: 13.1902,
    lng: 80.3025,
    zone: "Ennore",
    timestamp: "2026-12-01T05:14:00Z",
    isDemo: true,
  },
];

export const DEMO_RECOMMENDATIONS = [
  {
    id: "rec-1",
    priority: "P1 • Critical",
    sector: "Velachery – Pallikaranai Basin",
    action: "Deploy 3 inflatable rescue boats & 1 medical triage unit",
    rationale: "[DEMO] High water-depth estimate with stranded cluster detections",
  },
  {
    id: "rec-2",
    priority: "P2 • High",
    sector: "Saidapet – Adyar River Corridor",
    action: "Reroute emergency vehicles via Anna Salai; stage pump truck",
    rationale: "[DEMO] Approach road marked impassable in spatial layer",
  },
  {
    id: "rec-3",
    priority: "P3 • Moderate",
    sector: "Ennore Lowland",
    action: "Pre-position dry rations and potable water at Perambur Shelter",
    rationale: "[DEMO] Preventive supply staging for North Chennai corridor",
  },
];
