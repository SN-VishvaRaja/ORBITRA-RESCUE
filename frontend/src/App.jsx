import { useCallback, useEffect, useState } from "react";
import AgentStatusPanel from "./components/AgentStatusPanel";
import AnalysisResultsPanel from "./components/AnalysisResultsPanel";
import ChennaiMap from "./components/ChennaiMap";
import EmergencyResponsePanel from "./components/EmergencyResponsePanel";
import ExportPanel from "./components/ExportPanel";
import MediaUploadPanel from "./components/MediaUploadPanel";
import Sidebar from "./components/Sidebar";
import StatCards from "./components/StatCards";
import TopBar from "./components/TopBar";
import { checkBackendHealth } from "./services/api";

function SettingsView({ backendHealth, onRefreshHealth }) {
  const apiUrl = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";
  return (
    <section
      aria-labelledby="settings-heading"
      className="rounded-xl border border-slate-800/90 bg-[#0b1830] p-6 shadow-lg"
    >
      <h2 id="settings-heading" className="text-base font-semibold text-white">
        Frontend &amp; System Configuration
      </h2>
      <p className="mt-1 text-xs text-slate-400">
        Read-only runtime configuration. Backend parameters are managed via{" "}
        <code>.env</code>.
      </p>

      <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
          <dt className="text-xs font-semibold uppercase text-slate-400">
            Backend API Base URL
          </dt>
          <dd className="mt-1 font-mono text-sm text-cyan-300">{apiUrl}</dd>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
          <dt className="text-xs font-semibold uppercase text-slate-400">
            Active Disaster Scenario
          </dt>
          <dd className="mt-1 text-sm font-medium text-orange-300">
            Floods (Chennai Demo Sector)
          </dd>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 sm:col-span-2">
          <dt className="text-xs font-semibold uppercase text-slate-400">
            Backend Health Status
          </dt>
          <dd className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm text-slate-200">{backendHealth.label}</span>
            <button
              type="button"
              onClick={onRefreshHealth}
              className="rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-3 py-1.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              Re-check Backend
            </button>
          </dd>
        </div>
      </dl>
    </section>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [backendHealth, setBackendHealth] = useState({
    status: "idle",
    label: "Checking API...",
  });

  const handleRefreshHealth = useCallback(async () => {
    setBackendHealth({ status: "loading", label: "Checking API..." });
    try {
      const data = await checkBackendHealth();
      setBackendHealth({
        status: "healthy",
        label: `API Online • v${data.version}`,
      });
    } catch {
      setBackendHealth({
        status: "error",
        label: "API Offline (UI Demo Mode)",
      });
    }
  }, []);

  useEffect(() => {
    handleRefreshHealth();
  }, [handleRefreshHealth]);

  return (
    <div className="flex min-h-screen bg-[#050c1a] text-slate-100">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          backendHealth={backendHealth}
          onRefreshHealth={handleRefreshHealth}
          onOpenMobileMenu={() => setMobileOpen(true)}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 p-4 sm:p-6">
          {activeTab === "dashboard" && (
            <>
              <StatCards />
              <ChennaiMap />
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <MediaUploadPanel />
                <AgentStatusPanel />
              </div>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <AnalysisResultsPanel />
                <EmergencyResponsePanel />
              </div>
              <ExportPanel />
            </>
          )}

          {activeTab === "live-map" && (
            <>
              <ChennaiMap tall />
              <ExportPanel />
            </>
          )}

          {activeTab === "image-analysis" && (
            <div className="space-y-6">
              <MediaUploadPanel />
              <AnalysisResultsPanel />
            </div>
          )}

          {activeTab === "damage-assessment" && (
            <div className="space-y-6">
              <StatCards />
              <AnalysisResultsPanel />
              <ChennaiMap />
            </div>
          )}

          {activeTab === "emergency-response" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <EmergencyResponsePanel />
              <AgentStatusPanel />
            </div>
          )}

          {activeTab === "reports" && (
            <div className="space-y-6">
              <ExportPanel />
              <AnalysisResultsPanel />
            </div>
          )}

          {activeTab === "settings" && (
            <SettingsView
              backendHealth={backendHealth}
              onRefreshHealth={handleRefreshHealth}
            />
          )}
        </main>
      </div>
    </div>
  );
}
