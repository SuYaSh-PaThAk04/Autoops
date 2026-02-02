"use client";

import { useState } from "react";
import { useDashboardStore } from "../dashboard/dashboard.store";

export default function ChatPanel() {
  const [text, setText] = useState("");
  const setBlocks = useDashboardStore((s) => s.setBlocks);
  const clear = useDashboardStore((s) => s.clear);

  function handleSend() {
    const t = text.toLowerCase().trim();
    if (!t) return;

    // TEMP: Mock routing (will be replaced with Tambo AI)
    if (t.includes("revenue")) {
      setBlocks([
        { type: "kpi", props: { metric: "revenue" } },
        { type: "chart", props: { chartType: "line", metric: "revenue", range: "30d" } },
        { type: "table", props: { dataset: "orders", limit: 8 } },
      ]);
    } else if (t.includes("export")) {
      setBlocks([{ type: "export", props: { format: "pdf" } }]);
    } else if (t.includes("email") || t.includes("draft")) {
      setBlocks([
        {
          type: "email",
          props: { to: "finance@company.com", subject: "AutoOps Report", body: "" },
        },
      ]);
    } else if (t.includes("anomaly") || t.includes("issue")) {
      setBlocks([{ type: "alerts", props: { severity: "high" } }]);
    } else {
      setBlocks([{ type: "alerts", props: { severity: "medium" } }]);
    }

    setText("");
  }

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-zinc-800 p-4">
        <h2 className="text-base font-semibold">Commander Chat</h2>
        <p className="text-xs text-zinc-400">
          Tell AutoOps what you want. The UI adapts automatically.
        </p>
      </div>

      <div className="flex-1 space-y-2 overflow-auto p-4 text-sm text-zinc-400">
        <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-3">
          <div className="text-xs text-zinc-500">Tip</div>
          <div className="mt-1 text-zinc-200">
            Try: <span className="text-zinc-100">Show revenue last 30 days</span>
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-800 p-3 space-y-2">
        <input
          className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm outline-none focus:border-zinc-500"
          placeholder='Try: "Show revenue last 30 days"'
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />

        <div className="flex gap-2">
          <button
            className="flex-1 rounded-lg bg-white px-3 py-2 text-sm font-medium text-black"
            onClick={handleSend}
          >
            Send
          </button>

          <button
            className="rounded-lg border border-zinc-700 px-3 py-2 text-sm"
            onClick={clear}
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
