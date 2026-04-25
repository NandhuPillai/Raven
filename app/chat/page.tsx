"use client";
import { useState, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChatMessage, AgentState, TimelineEntry, AgentEvent } from "@/types";
import { AgentBoard } from "@/components/AgentBoard";
import { Timeline } from "@/components/Timeline";
import { PromptInputBox } from "@/components/ui/ai-prompt-box";
import { useRouter } from "next/navigation";

const DEMO_INPUT =
  "Hi, I'm trying to get my Adderall XR 20mg prescription filled at CVS on Main St. The pharmacy says they don't have it in stock and told me to call my doctor's office. My doctor is Dr. Patel at Maryland Family Medicine. I've called both of them three times this week and nothing is happening. Can you help?";

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [agents, setAgents] = useState<AgentState[]>([]);
  const [timeline, setTimeline] = useState<TimelineEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = useCallback(
    async (text: string) => {
      if (!text.trim() || isLoading) return;

      const userMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "user",
        content: text.trim(),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage]);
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
          for (const line of chunk.split("\n")) {
            if (!line.startsWith("data: ")) continue;
            const raw = line.slice(6).trim();
            if (!raw) continue;
            let event: AgentEvent;
            try { event = JSON.parse(raw); } catch { continue; }

            if (event.type === "tool_start" && event.agent) {
              setAgents((prev) => [
                ...prev,
                { id: `${event.agent}-${Date.now()}`, name: event.agent!, action: event.action ?? "Working...", status: "working", timestamp: new Date() },
              ]);
            } else if (event.type === "tool_result" && event.agent) {
              const preview = (() => {
                try { const p = JSON.parse(event.result ?? "{}"); return p.transcript ?? p.status ?? event.result ?? ""; }
                catch { return event.result ?? ""; }
              })();
              setAgents((prev) =>
                prev.map((a) => a.name === event.agent && a.status === "working" ? { ...a, status: "done", result: event.result, action: preview.slice(0, 120) } : a)
              );
              setTimeline((prev) => [
                ...prev,
                { id: crypto.randomUUID(), timestamp: new Date(), agent: event.agent!, action: "contacted", outcome: preview.slice(0, 100), status: "success" },
              ]);
            } else if (event.type === "text" && event.content) {
              assistantText += event.content;
              setMessages((prev) => {
                const exists = prev.find((m) => m.id === assistantId);
                if (exists) return prev.map((m) => m.id === assistantId ? { ...m, content: assistantText } : m);
                return [...prev, { id: assistantId, role: "assistant", content: assistantText, timestamp: new Date() }];
              });
            } else if (event.type === "error") {
              setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: "assistant", content: `Something went wrong: ${event.error}`, timestamp: new Date() }]);
            }
          }
        }
      } catch (err) {
        setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: "assistant", content: `Connection error: ${String(err)}`, timestamp: new Date() }]);
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading]
  );

  return (
    <div className="h-screen bg-slate-950 flex flex-col overflow-hidden">
      {/* Header */}
      <header className="border-b border-white/5 px-6 py-3 flex items-center gap-3 flex-shrink-0 bg-black/40 backdrop-blur-sm">
        <button onClick={() => router.push("/")} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="h-7 w-7 rounded-full bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold shadow-lg">R</div>
          <span className="text-white font-semibold tracking-tight">Raven</span>
        </button>
        <span className="text-white/30 text-xs">· Prescription Advocate</span>
        {isLoading && (
          <div className="ml-auto flex items-center gap-1.5 text-xs text-cyan-400">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:-0.3s]" />
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:-0.15s]" />
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-bounce" />
          </div>
        )}
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Chat */}
        <div className="flex flex-col w-1/2 border-r border-white/5 overflow-hidden">
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            <AnimatePresence initial={false}>
              {messages.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center pt-16"
                >
                  <div className="h-14 w-14 rounded-full bg-gradient-to-br from-cyan-500 to-orange-500 flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 shadow-xl shadow-cyan-500/20">R</div>
                  <h2 className="text-white font-semibold text-lg mb-1">How can I help?</h2>
                  <p className="text-slate-400 text-sm mb-6 max-w-xs mx-auto">Tell me what's going wrong with your prescription. I'll handle it.</p>
                  <button
                    onClick={() => send(DEMO_INPUT)}
                    className="text-xs text-cyan-400 hover:text-cyan-300 border border-cyan-500/30 hover:border-cyan-400/50 rounded-full px-4 py-2 transition-all backdrop-blur-sm"
                  >
                    Try the demo scenario →
                  </button>
                </motion.div>
              )}
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === "user"
                      ? "bg-gradient-to-br from-cyan-500/20 to-violet-600/20 border border-cyan-500/20 text-white rounded-tr-sm"
                      : "bg-white/5 border border-white/5 text-slate-200 rounded-tl-sm"
                  }`}>
                    {msg.content}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            <div ref={bottomRef} />
          </div>

          <div className="p-4 border-t border-white/5 bg-black/20">
            <PromptInputBox onSend={send} isLoading={isLoading} placeholder="Describe your prescription issue..." />
          </div>
        </div>

        {/* Right: agents + timeline */}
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
