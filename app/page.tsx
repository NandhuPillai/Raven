"use client";
import { useState, useCallback } from "react";
import { ChatMessage, AgentState, TimelineEntry, AgentEvent } from "@/types";
import { ChatPanel } from "@/components/ChatPanel";
import { AgentBoard } from "@/components/AgentBoard";
import { Timeline } from "@/components/Timeline";

export default function Home() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [agents, setAgents] = useState<AgentState[]>([]);
  const [timeline, setTimeline] = useState<TimelineEntry[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const send = useCallback(async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);
    setAgents([]);
    setTimeline([]);

    let assistantText = "";
    const assistantId = crypto.randomUUID();

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage.content }),
      });

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) return;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const raw = line.slice(6).trim();
          if (!raw) continue;

          let event: AgentEvent;
          try { event = JSON.parse(raw); } catch { continue; }

          if (event.type === "tool_start" && event.agent) {
            const agentId = `${event.agent}-${Date.now()}`;
            setAgents((prev) => [
              ...prev,
              {
                id: agentId,
                name: event.agent!,
                action: event.action ?? "Working...",
                status: "working",
                timestamp: new Date(),
              },
            ]);
          } else if (event.type === "tool_result" && event.agent) {
            const resultPreview = (() => {
              try {
                const parsed = JSON.parse(event.result ?? "{}");
                return parsed.transcript ?? parsed.status ?? event.result ?? "";
              } catch { return event.result ?? ""; }
            })();

            setAgents((prev) =>
              prev.map((a) =>
                a.name === event.agent && a.status === "working"
                  ? { ...a, status: "done", result: event.result, action: resultPreview.slice(0, 120) }
                  : a
              )
            );

            setTimeline((prev) => [
              ...prev,
              {
                id: crypto.randomUUID(),
                timestamp: new Date(),
                agent: event.agent!,
                action: "contacted",
                outcome: resultPreview.slice(0, 100),
                status: "success",
              },
            ]);
          } else if (event.type === "text" && event.content) {
            assistantText += event.content;
            setMessages((prev) => {
              const exists = prev.find((m) => m.id === assistantId);
              if (exists) {
                return prev.map((m) => m.id === assistantId ? { ...m, content: assistantText } : m);
              }
              return [...prev, { id: assistantId, role: "assistant", content: assistantText, timestamp: new Date() }];
            });
          } else if (event.type === "error") {
            setMessages((prev) => [...prev, {
              id: crypto.randomUUID(),
              role: "assistant",
              content: `Something went wrong: ${event.error}`,
              timestamp: new Date(),
            }]);
          }
        }
      }
    } catch (err) {
      setMessages((prev) => [...prev, {
        id: crypto.randomUUID(),
        role: "assistant",
        content: `Connection error: ${String(err)}`,
        timestamp: new Date(),
      }]);
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading]);

  return (
    <div className="h-screen bg-slate-950 flex flex-col overflow-hidden">
      <header className="border-b border-slate-800 px-6 py-3 flex items-center gap-3 flex-shrink-0">
        <div className="h-7 w-7 rounded-full bg-violet-600 flex items-center justify-center text-white text-xs font-bold">R</div>
        <span className="text-white font-semibold tracking-tight">Raven</span>
        <span className="text-slate-500 text-xs">· Prescription Advocate</span>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Chat panel */}
        <div className="flex flex-col w-1/2 border-r border-slate-800 p-5 overflow-hidden">
          <ChatPanel
            messages={messages}
            input={input}
            isLoading={isLoading}
            onInputChange={setInput}
            onSend={send}
          />
        </div>

        {/* Right panel: agents + timeline */}
        <div className="flex flex-col w-1/2 p-5 gap-4 overflow-hidden">
          <div className="flex-1 overflow-hidden">
            <AgentBoard agents={agents} />
          </div>
          <Timeline entries={timeline} />
        </div>
      </div>
    </div>
  );
}
