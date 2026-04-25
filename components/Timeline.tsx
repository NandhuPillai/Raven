"use client";
import { TimelineEntry } from "@/types";

const statusIcon = {
  success: "✓",
  pending: "○",
  failed: "✗",
};

const statusColor = {
  success: "text-emerald-400",
  pending: "text-blue-400",
  failed: "text-red-400",
};

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  if (entries.length === 0) return null;

  return (
    <div className="border-t border-slate-800 pt-4">
      <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Resolution Timeline</h3>
      <div className="space-y-2 max-h-40 overflow-y-auto">
        {entries.map((entry) => (
          <div key={entry.id} className="flex gap-3 items-start text-xs">
            <span className={`font-bold flex-shrink-0 mt-0.5 ${statusColor[entry.status]}`}>
              {statusIcon[entry.status]}
            </span>
            <span className="text-slate-500 flex-shrink-0 font-mono">
              {entry.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
            </span>
            <span className="text-slate-400">
              <span className="text-slate-300 font-medium">{entry.agent}</span>
              {" — "}
              {entry.outcome}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
