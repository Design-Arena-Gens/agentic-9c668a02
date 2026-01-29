"use client";

import { KPIStrip } from "@/components/dashboard/kpi-strip";
import { TrafficChart } from "@/components/charts/traffic-chart";
import { AgentRunsChart } from "@/components/charts/agent-runs-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useDashboardStore } from "@/store/dashboard-store";
import { formatDuration } from "@/lib/utils";
import { AlertCircle, CheckCircle, Clock, Globe } from "lucide-react";

export default function DashboardPage() {
  const { sessions } = useDashboardStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-2">Overview</h1>
        <p className="text-secondary">
          Real-time monitoring of web traffic, AI agents, and infrastructure health
        </p>
      </div>

      <KPIStrip />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TrafficChart />
        <AgentRunsChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Core Web Vitals</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <WebVitalMetric label="LCP" value={1.8} threshold={2.5} unit="s" />
            <WebVitalMetric label="INP" value={145} threshold={200} unit="ms" />
            <WebVitalMetric label="CLS" value={0.08} threshold={0.1} unit="" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Conversion Funnel</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <FunnelStep label="Landing" value={10000} percentage={100} />
            <FunnelStep label="Sign Up" value={4200} percentage={42} />
            <FunnelStep label="Onboarding" value={3150} percentage={31.5} />
            <FunnelStep label="First Action" value={2520} percentage={25.2} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Pages</CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-48">
              <div className="space-y-3">
                {[
                  { path: "/", views: 12450 },
                  { path: "/dashboard", views: 8920 },
                  { path: "/docs", views: 6340 },
                  { path: "/pricing", views: 4210 },
                  { path: "/blog", views: 3890 },
                ].map((page) => (
                  <div key={page.path} className="flex items-center justify-between">
                    <span className="text-sm text-neutral-11 font-mono">{page.path}</span>
                    <Badge variant="neutral">{page.views.toLocaleString()}</Badge>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Live Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-64">
              <div className="space-y-3">
                {sessions.slice(0, 8).map((session) => (
                  <div
                    key={session.id}
                    className="flex items-start justify-between p-2 rounded-sm border border-neutral-4/40 bg-neutral-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs">{session.countryCode}</span>
                        <Badge
                          variant={session.status === "active" ? "success" : "neutral"}
                          className="text-xs"
                        >
                          {session.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-secondary">{session.device}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-medium">{formatDuration(session.duration * 1000)}</p>
                      <p className="text-xs text-secondary">{session.pageviews} views</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Agent Queue Health</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-secondary">Queue Depth</span>
                <span className="text-sm font-medium">47</span>
              </div>
              <div className="h-2 rounded-full bg-neutral-4 overflow-hidden">
                <div className="h-full bg-brand-9 w-[47%]" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-secondary">Active Workers</span>
                <span className="text-sm font-medium">12 / 20</span>
              </div>
              <div className="h-2 rounded-full bg-neutral-4 overflow-hidden">
                <div className="h-full bg-success-9 w-[60%]" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-secondary">Retry Rate</span>
                <span className="text-sm font-medium">3.2%</span>
              </div>
              <div className="h-2 rounded-full bg-neutral-4 overflow-hidden">
                <div className="h-full bg-warning-9 w-[3.2%]" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Active Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-64">
              <div className="space-y-3">
                {[
                  {
                    severity: "warning",
                    message: "High latency detected in EU region",
                    time: "2m ago",
                  },
                  {
                    severity: "info",
                    message: "Deployment completed successfully",
                    time: "15m ago",
                  },
                  {
                    severity: "danger",
                    message: "Error rate spike in payment service",
                    time: "1h ago",
                  },
                ].map((alert, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-2 rounded-sm border border-neutral-4/40 bg-neutral-3"
                  >
                    {alert.severity === "danger" && (
                      <AlertCircle className="h-4 w-4 text-danger-9 flex-shrink-0 mt-0.5" />
                    )}
                    {alert.severity === "warning" && (
                      <Clock className="h-4 w-4 text-warning-9 flex-shrink-0 mt-0.5" />
                    )}
                    {alert.severity === "info" && (
                      <CheckCircle className="h-4 w-4 text-info-9 flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1 space-y-1">
                      <p className="text-xs text-neutral-11">{alert.message}</p>
                      <p className="text-xs text-secondary">{alert.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Regions Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { region: "US East", rtt: "12ms", error: "0.05%" },
              { region: "EU West", rtt: "45ms", error: "0.12%" },
              { region: "Asia Pacific", rtt: "78ms", error: "0.08%" },
              { region: "South America", rtt: "92ms", error: "0.15%" },
            ].map((region) => (
              <div
                key={region.region}
                className="p-4 rounded-sm border border-neutral-4/40 bg-neutral-3"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Globe className="h-4 w-4 text-brand-9" />
                  <h3 className="font-medium">{region.region}</h3>
                </div>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-secondary">RTT</span>
                    <span className="font-medium">{region.rtt}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary">Error Rate</span>
                    <span className="font-medium">{region.error}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function WebVitalMetric({
  label,
  value,
  threshold,
  unit,
}: {
  label: string;
  value: number;
  threshold: number;
  unit: string;
}) {
  const percentage = (value / threshold) * 100;
  const isGood = value < threshold;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-sm text-secondary">
          {value}
          {unit} / {threshold}
          {unit}
        </span>
      </div>
      <div className="h-2 rounded-full bg-neutral-4 overflow-hidden">
        <div
          className={`h-full ${isGood ? "bg-success-9" : "bg-warning-9"}`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
    </div>
  );
}

function FunnelStep({
  label,
  value,
  percentage,
}: {
  label: string;
  value: number;
  percentage: number;
}) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span className="text-secondary">{label}</span>
        <span className="font-medium">
          {value.toLocaleString()} ({percentage}%)
        </span>
      </div>
      <div className="h-6 rounded-sm bg-neutral-4 overflow-hidden">
        <div
          className="h-full bg-brand-9 flex items-center justify-center text-xs text-white font-medium"
          style={{ width: `${percentage}%` }}
        >
          {percentage > 15 && `${percentage}%`}
        </div>
      </div>
    </div>
  );
}
