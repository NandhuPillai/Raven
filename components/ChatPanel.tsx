"use client";
import { useRef, useEffect } from "react";
import { ChatMessage } from "@/types";

const DEMO_INPUT = "Hi, I'm trying to get my Adderall XR 20mg prescription filled at CVS on Main St. The pharmacy says they don't have it in stock and told me to call my doctor's office. My doctor is Dr. Patel at Maryland Family Medicine. I've called both of them three times this week and nothing is happening. Can you help?";

export function ChatPanel({
  messages,
  input,
  isLoading,
  onInputChange,
  onSend,
}: {
  messages: ChatMessage[];
  input: string;
  isLoading: boolean;
  onInputChange: (v: string) => void;
  onSend: () => void;
}) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-3 mb-4">
        <div className="h-8 w-8 rounded-full bg-violet-600 flex items-center justify-center text-white text-sm font-bold">R</div>
        <div>
          <h1 className="text-white font-semibold">Raven</h1>
          <p className="text-xs text-slate-400">Your prescription advocate</p>
        </div>
        {isLoading && (
          <div className="ml-auto flex items-center gap-1.5 text-xs text-blue-400">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-bounce [animation-delay:-0.3s]" />
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-bounce [animation-delay:-0.15s]" />
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-bounce" />
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-1">
        {messages.length === 0 && (
          <div className="text-center text-slate-500 text-sm pt-8">
            <p className="mb-3">Tell me what&apos;s going wrong with your prescription.</p>
            <button
              onClick={() => onInputChange(DEMO_INPUT)}
              className="text-xs text-violet-400 hover:text-violet-300 underline underline-offset-2 transition-colors"
            >
              Use demo scenario →
            </button>
          </div>
        )}
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
              msg.role === "user"
                ? "bg-violet-600 text-white rounded-tr-sm"
                : "bg-slate-800 text-slate-200 rounded-tl-sm"
            }`}>
              {msg.content}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="flex gap-2 items-end">
        <textarea
          value={input}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); onSend(); } }}
          placeholder="Describe your prescription issue..."
          rows={3}
          disabled={isLoading}
          className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-500 resize-none focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent disabled:opacity-50 transition"
        />
        <button
          onClick={onSend}
          disabled={isLoading || !input.trim()}
          className="bg-violet-600 hover:bg-violet-500 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl px-4 py-3 text-sm font-semibold transition-colors"
        >
          Send
        </button>
      </div>
    </div>
  );
}
