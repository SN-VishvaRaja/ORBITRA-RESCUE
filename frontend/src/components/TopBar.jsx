import { IconMenu } from "./Icons";

/**
 * Top command bar displaying branding, active region, and live backend status.
 */
export default function TopBar({
  backendHealth,
  onRefreshHealth,
  onOpenMobileMenu,
}) {
  const statusStyles = {
    healthy: "border-emerald-500/40 bg-emerald-500/15 text-emerald-300",
    loading: "border-cyan-500/40 bg-cyan-500/15 text-cyan-300",
    error: "border-orange-500/40 bg-orange-500/15 text-orange-300",
    idle: "border-slate-700 bg-slate-800/70 text-slate-300",
  };

  const dotStyles = {
    healthy: "bg-emerald-400",
    loading: "bg-cyan-400 animate-pulse",
    error: "bg-orange-400",
    idle: "bg-slate-400",
  };

  return (
    <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-[#081327]/90 px-4 py-3 backdrop-blur-md sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="rounded-lg border border-slate-700 bg-slate-900 p-2 text-slate-200 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-400 lg:hidden"
          >
            <IconMenu className="h-5 w-5" />
          </button>

          <div>
            <h1 className="text-base font-bold tracking-tight text-white sm:text-lg">
              ORBITRA RESCUE{" "}
              <span className="hidden font-normal text-slate-400 sm:inline">
                • Agentic Disaster Intelligence
              </span>
            </h1>
            <p className="text-xs text-slate-400">
              Active Sector:{" "}
              <span className="font-medium text-cyan-300">
                Chennai, Tamil Nadu, India
              </span>{" "}
              (13.0827° N, 80.2707° E)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <div
            role="status"
            aria-live="polite"
            className={`flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${
              statusStyles[backendHealth.status] || statusStyles.idle
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                dotStyles[backendHealth.status] || dotStyles.idle
              }`}
              aria-hidden="true"
            />
            <span>{backendHealth.label}</span>
          </div>

          <button
            type="button"
            onClick={onRefreshHealth}
            disabled={backendHealth.status === "loading"}
            className="rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-500/20 focus:outline-none focus:ring-2 focus:ring-cyan-400 disabled:opacity-50"
          >
            Check API
          </button>
        </div>
      </div>
    </header>
  );
}
