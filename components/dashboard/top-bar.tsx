"use client";

import * as React from "react";
import { Search, ChevronDown, User } from "lucide-react";
import { useDashboardStore, TIME_RANGES } from "@/store/dashboard-store";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export function TopBar() {
  const { timeRange, setTimeRange, isRealtime, toggleRealtime } = useDashboardStore();
  const [commandOpen, setCommandOpen] = React.useState(false);

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setCommandOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  return (
    <div className="flex h-16 items-center justify-between border-b border-neutral-4/40 bg-neutral-2 px-6">
      <div className="flex items-center gap-4">
        <Select defaultValue="production">
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="production">Production</SelectItem>
            <SelectItem value="staging">Staging</SelectItem>
            <SelectItem value="development">Development</SelectItem>
          </SelectContent>
        </Select>

        <Button
          variant="ghost"
          className="w-64 justify-start text-neutral-10"
          onClick={() => setCommandOpen(true)}
        >
          <Search className="h-4 w-4 mr-2" />
          <span>Search...</span>
          <kbd className="ml-auto pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border border-neutral-4/40 bg-neutral-3 px-1.5 font-mono text-xs text-neutral-11">
            <span className="text-xs">⌘</span>K
          </kbd>
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <Select
          value={timeRange.value}
          onValueChange={(value) => {
            const range = TIME_RANGES.find((r) => r.value === value);
            if (range) setTimeRange(range);
          }}
        >
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {TIME_RANGES.map((range) => (
              <SelectItem key={range.value} value={range.value}>
                {range.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="flex items-center gap-2">
          <label className="text-sm text-secondary">Real-time</label>
          <Switch checked={isRealtime} onCheckedChange={toggleRealtime} />
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div>
                <p className="font-medium">John Doe</p>
                <p className="text-xs text-secondary">john@example.com</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Team Settings</DropdownMenuItem>
            <DropdownMenuItem>Billing</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <Dialog open={commandOpen} onOpenChange={setCommandOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Command Palette</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Input
              placeholder="Type a command or search..."
              className="w-full"
              autoFocus
            />
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {[
                { category: "Navigation", items: ["Go to Dashboard", "Go to Websites", "Go to Agents"] },
                { category: "Actions", items: ["Export Data", "Create Alert", "View Logs"] },
              ].map((group) => (
                <div key={group.category}>
                  <p className="text-xs font-semibold text-secondary px-2 py-1">{group.category}</p>
                  {group.items.map((item) => (
                    <button
                      key={item}
                      className="w-full text-left px-3 py-2 rounded-sm hover:bg-neutral-3 transition-colors"
                      onClick={() => setCommandOpen(false)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
