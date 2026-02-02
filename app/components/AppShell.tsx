"use client";

import ChatPanel from "../features/chat/ChatPanel";
import DashboardCanvas from "../features/dashboard/DashboardCanvas";

export default function AppShell() {
  return (
    <div className="h-screen w-screen">
      <div className="grid h-full grid-cols-[420px_1fr]">
        {/* Left Chat */}
        <div className="border-r border-zinc-800">
          <ChatPanel />
        </div>

        {/* Right Dashboard */}
        <div className="p-6">
          <DashboardCanvas />
        </div>
      </div>
    </div>
  );
}
