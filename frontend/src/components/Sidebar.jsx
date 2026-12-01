import {
  IconAlert,
  IconDashboard,
  IconMap,
  IconReport,
  IconSettings,
  IconShield,
  IconUpload,
} from "./Icons";

export const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", Icon: IconDashboard },
  { id: "live-map", label: "Live Map", Icon: IconMap },
  { id: "image-analysis", label: "Image Analysis", Icon: IconUpload },
  { id: "damage-assessment", label: "Damage Assessment", Icon: IconAlert },
  { id: "emergency-response", label: "Emergency Response", Icon: IconShield },
  { id: "reports", label: "Reports", Icon: IconReport },
  { id: "settings", label: "Settings", Icon: IconSettings },
];

/**
 * Left navigation sidebar for ORBITRA RESCUE intelligence dashboard.
 */
export default function Sidebar({
  activeTab,
  onSelectTab,
  mobileOpen,
  onCloseMobile,
}) {
  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-950/70 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Primary navigation"
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-800/80 bg-[#071124] transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center gap-3 border-b border-slate-800/80 px-5 py-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 font-bold text-slate-950 shadow-md shadow-cyan-500/20">
            OR
          </div>
          <div>
            <p className="text-sm font-bold tracking-wider text-white">
              ORBITRA RESCUE
            </p>
            <p className="text-[11px] font-medium text-cyan-400">
              Disaster Command UI
            </p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          {NAV_ITEMS.map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  onSelectTab(id);
                  onCloseMobile();
                }}
                aria-current={isActive ? "page" : undefined}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                  isActive
                    ? "border border-cyan-500/40 bg-cyan-500/15 text-cyan-300 shadow-xs"
                    : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-800/80 p-4">
          <div className="rounded-lg border border-orange-500/30 bg-orange-500/10 p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-orange-300">
              Scenario: Floods
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              Frontend visualization mode. Map &amp; metric panels display
              clearly labelled demonstration data.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
