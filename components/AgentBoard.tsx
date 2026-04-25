"use client";
import { AgentState } from "@/types";
import { AgentCard } from "./AgentCard";

export function AgentBoard({ agents }: { agents: AgentState[] }) {
  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <div className="h-2 w-2 rounded-full bg-violet-400 animate-pulse" />
        <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-widest">Agent Activity</h2>
        {agents.length > 0 && (
          <span className="ml-auto text-xs text-slate-500">{agents.filter(a => a.status === "done").length}/{agents.length} complete</span>
        )}
      </div>
      {agents.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-slate-600 text-sm">
          Agents will appear here as they work
        </div>
      ) : (
        <div className="flex flex-col gap-3 overflow-y-auto flex-1 pr-1">
          {agents.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>
      )}
    </div>
  );
}
