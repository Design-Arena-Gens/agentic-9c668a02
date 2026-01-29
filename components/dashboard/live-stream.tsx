"use client";

import * as React from "react";
import { X, Pause, Play } from "lucide-react";
import { useDashboardStore } from "@/store/dashboard-store";
import { cn, formatDuration } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

export function LiveStream() {
  const { liveStreamOpen, toggleLiveStream, liveEvents, pauseLiveEvents, togglePauseLiveEvents } =
    useDashboardStore();

  if (!liveStreamOpen) return null;

  return (
    <div className="fixed right-0 top-16 bottom-0 w-80 border-l border-neutral-4/40 bg-neutral-2 z-40">
      <div className="flex items-center justify-between border-b border-neutral-4/40 p-4">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-success-9 animate-pulse" />
          <h3 className="font-semibold">Live Stream</h3>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={togglePauseLiveEvents}
            className="h-8 w-8"
          >
            {pauseLiveEvents ? (
              <Play className="h-4 w-4" />
            ) : (
              <Pause className="h-4 w-4" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleLiveStream}
            className="h-8 w-8"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <ScrollArea className="h-[calc(100vh-8rem)]">
        <div className="space-y-2 p-4">
          {liveEvents.map((event) => (
            <div
              key={event.id}
              className="rounded-sm border border-neutral-4/40 bg-neutral-3 p-3 text-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <Badge
                  variant={
                    event.severity === "error"
                      ? "danger"
                      : event.severity === "warning"
                      ? "warning"
                      : "neutral"
                  }
                  className="text-xs"
                >
                  {event.type}
                </Badge>
                <span className="text-xs text-secondary">
                  {formatDuration(Date.now() - event.timestamp)} ago
                </span>
              </div>
              <p className="mt-2 text-neutral-11">{event.message}</p>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
