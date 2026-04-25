"use client";
import { AgentState } from "@/types";

const statusColors = {
  working: "border-blue-500 bg-blue-500/10",
  done: "border-emerald-500 bg-emerald-500/10",
  failed: "border-red-500 bg-red-500/10",
};

const statusDot = {
  working: "bg-blue-400 animate-pulse",
  done: "bg-emerald-400",
  failed: "bg-red-400",
};

const statusLabel = {
  working: "Working",
  done: "Done",
  failed: "Failed",
};

export function AgentCard({ agent }: { agent: AgentState }) {
  return (
    <div className={`rounded-xl border p-4 transition-all duration-500 ${statusColors[agent.status]}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full flex-shrink-0 mt-1 ${statusDot[agent.status]}`} />
          <span className="font-semibold text-sm text-white">{agent.name}</span>
        </div>
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${
          agent.status === "working" ? "border-blue-400 text-blue-300" :
          agent.status === "done" ? "border-emerald-400 text-emerald-300" :
          "border-red-400 text-red-300"
        }`}>
          {statusLabel[agent.status]}
        </span>
      </div>
      <p className="mt-2 text-sm text-slate-300 leading-snug">{agent.action}</p>
      {agent.result && (
        <div className="mt-2 text-xs text-slate-400 bg-black/20 rounded-lg p-2 line-clamp-3 font-mono">
          {(() => {
            try {
              const parsed = JSON.parse(agent.result);
              return parsed.transcript ?? parsed.status ?? agent.result;
            } catch {
              return agent.result;
            }
          })()}
        </div>
      )}
      <p className="mt-2 text-xs text-slate-500">
        {agent.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
      </p>
    </div>
  );
}
