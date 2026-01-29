"use client";

import { Sidebar } from "@/components/dashboard/sidebar";
import { TopBar } from "@/components/dashboard/top-bar";
import { LiveStream } from "@/components/dashboard/live-stream";
import { useDashboardStore } from "@/store/dashboard-store";
import { cn } from "@/lib/utils";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { sidebarCollapsed, liveStreamOpen } = useDashboardStore();

  return (
    <div className="flex h-screen overflow-hidden bg-neutral-1">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopBar />
        <main
          className={cn(
            "flex-1 overflow-y-auto p-6 transition-all duration-300",
            liveStreamOpen && "mr-80"
          )}
        >
          {children}
        </main>
      </div>
      <LiveStream />
    </div>
  );
}
