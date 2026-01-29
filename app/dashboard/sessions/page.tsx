"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDashboardStore } from "@/store/dashboard-store";
import { formatDuration } from "@/lib/utils";
import { ChevronDown, ChevronUp, Search } from "lucide-react";

export default function SessionsPage() {
  const { sessions } = useDashboardStore();
  const [sortBy, setSortBy] = React.useState<"duration" | "pageviews">("duration");
  const [sortOrder, setSortOrder] = React.useState<"asc" | "desc">("desc");
  const [expandedRow, setExpandedRow] = React.useState<string | null>(null);

  const sortedSessions = [...sessions].sort((a, b) => {
    const multiplier = sortOrder === "asc" ? 1 : -1;
    return (a[sortBy] - b[sortBy]) * multiplier;
  });

  const toggleSort = (field: "duration" | "pageviews") => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("desc");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-2">Sessions</h1>
        <p className="text-secondary">
          View live user sessions, analyze behavior patterns, and replay user journeys
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-xs text-secondary">Total Sessions</p>
            <p className="text-2xl font-semibold mt-1">{sessions.length}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-xs text-secondary">Active Now</p>
            <p className="text-2xl font-semibold mt-1">
              {sessions.filter((s) => s.status === "active").length}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-xs text-secondary">Avg. Duration</p>
            <p className="text-2xl font-semibold mt-1">
              {formatDuration(
                (sessions.reduce((sum, s) => sum + s.duration, 0) / sessions.length) * 1000
              )}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-xs text-secondary">Avg. Pageviews</p>
            <p className="text-2xl font-semibold mt-1">
              {(sessions.reduce((sum, s) => sum + s.pageviews, 0) / sessions.length).toFixed(1)}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Live Sessions</CardTitle>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-9" />
                <Input placeholder="Search sessions..." className="pl-9 w-64" />
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="idle">Idle</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all-devices">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-devices">All Devices</SelectItem>
                  <SelectItem value="desktop">Desktop</SelectItem>
                  <SelectItem value="mobile">Mobile</SelectItem>
                  <SelectItem value="tablet">Tablet</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="sticky top-0 bg-neutral-2 z-10">
                <tr className="border-b border-neutral-4/40">
                  <th className="text-left py-3 px-3 text-xs font-semibold text-secondary">Session ID</th>
                  <th className="text-left py-3 px-3 text-xs font-semibold text-secondary">Country</th>
                  <th className="text-left py-3 px-3 text-xs font-semibold text-secondary">Device</th>
                  <th className="text-left py-3 px-3 text-xs font-semibold text-secondary">Status</th>
                  <th
                    className="text-left py-3 px-3 text-xs font-semibold text-secondary cursor-pointer hover:text-neutral-12"
                    onClick={() => toggleSort("duration")}
                  >
                    <div className="flex items-center gap-1">
                      Duration
                      {sortBy === "duration" && (
                        <span>{sortOrder === "asc" ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}</span>
                      )}
                    </div>
                  </th>
                  <th
                    className="text-left py-3 px-3 text-xs font-semibold text-secondary cursor-pointer hover:text-neutral-12"
                    onClick={() => toggleSort("pageviews")}
                  >
                    <div className="flex items-center gap-1">
                      Pageviews
                      {sortBy === "pageviews" && (
                        <span>{sortOrder === "asc" ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}</span>
                      )}
                    </div>
                  </th>
                  <th className="text-left py-3 px-3 text-xs font-semibold text-secondary"></th>
                </tr>
              </thead>
              <tbody>
                {sortedSessions.map((session) => (
                  <React.Fragment key={session.id}>
                    <tr
                      className="border-b border-neutral-4/40 hover:bg-neutral-3 transition-colors cursor-pointer"
                      onClick={() => setExpandedRow(expandedRow === session.id ? null : session.id)}
                    >
                      <td className="py-3 px-3">
                        <code className="text-xs font-mono text-neutral-11">{session.id.slice(0, 16)}...</code>
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2">
                          <span className="text-sm">{session.countryCode}</span>
                          <span className="text-xs text-secondary">{session.country}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-sm">{session.device}</td>
                      <td className="py-3 px-3">
                        <Badge variant={session.status === "active" ? "success" : "neutral"}>
                          {session.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-3 text-sm">{formatDuration(session.duration * 1000)}</td>
                      <td className="py-3 px-3 text-sm">{session.pageviews}</td>
                      <td className="py-3 px-3">
                        {expandedRow === session.id ? (
                          <ChevronUp className="h-4 w-4 text-neutral-9" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-neutral-9" />
                        )}
                      </td>
                    </tr>
                    {expandedRow === session.id && (
                      <tr>
                        <td colSpan={7} className="p-0">
                          <div className="p-4 bg-neutral-3 border-b border-neutral-4/40">
                            <div className="space-y-4">
                              <div>
                                <h4 className="text-sm font-semibold mb-3">Session Timeline</h4>
                                <div className="space-y-2">
                                  {Array.from({ length: session.pageviews }, (_, i) => (
                                    <div
                                      key={i}
                                      className="flex items-center gap-3 p-2 rounded-sm bg-neutral-2"
                                    >
                                      <div className="h-6 w-6 rounded-full bg-brand-3 flex items-center justify-center text-xs font-medium text-brand-11">
                                        {i + 1}
                                      </div>
                                      <div className="flex-1">
                                        <p className="text-sm">/page-{i + 1}</p>
                                        <p className="text-xs text-secondary">
                                          {formatDuration((session.duration * 1000) / session.pageviews)} on page
                                        </p>
                                      </div>
                                      <span className="text-xs text-secondary">
                                        {new Date(Date.now() - session.duration * 1000 + (i * session.duration * 1000) / session.pageviews).toLocaleTimeString()}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <h4 className="text-sm font-semibold mb-3">Session Replay</h4>
                                <div className="aspect-video rounded-sm bg-neutral-4 flex items-center justify-center">
                                  <p className="text-sm text-secondary">Replay player placeholder</p>
                                </div>
                              </div>

                              <div className="grid grid-cols-3 gap-4">
                                <div className="p-3 rounded-sm bg-neutral-2">
                                  <p className="text-xs text-secondary">Browser</p>
                                  <p className="text-sm font-medium mt-1">Chrome 120</p>
                                </div>
                                <div className="p-3 rounded-sm bg-neutral-2">
                                  <p className="text-xs text-secondary">OS</p>
                                  <p className="text-sm font-medium mt-1">Windows 11</p>
                                </div>
                                <div className="p-3 rounded-sm bg-neutral-2">
                                  <p className="text-xs text-secondary">Resolution</p>
                                  <p className="text-sm font-medium mt-1">1920x1080</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
