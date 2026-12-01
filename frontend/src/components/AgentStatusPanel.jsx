import { AI_AGENTS_STATUS } from "../data/chennaiDemoData";

/**
 * Displays the five specialized disaster-response AI agents and their honest status.
 */
export default function AgentStatusPanel() {
  return (
    <section
      aria-labelledby="agent-status-heading"
      className="rounded-xl border border-slate-800/90 bg-[#0b1830] p-4 shadow-lg"
    >
      <div className="flex items-center justify-between gap-2 pb-3">
        <div>
          <h2
            id="agent-status-heading"
            className="text-base font-semibold text-white"
          >
            Specialized AI Agents
          </h2>
          <p className="text-xs text-slate-400">
            Multi-agent orchestration architecture
          </p>
        </div>
        <span className="rounded-full border border-slate-700 bg-slate-800 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-slate-300">
          5 Scaffolded
        </span>
      </div>

      <ul className="space-y-2.5">
        {AI_AGENTS_STATUS.map((agent) => (
          <li
            key={agent.id}
            className="rounded-lg border border-slate-800 bg-slate-900/60 p-3"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-white">{agent.name}</p>
              <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase text-blue-300">
                {agent.status}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-300">{agent.role}</p>
            <p className="mt-0.5 text-[11px] text-slate-400">{agent.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
