"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer } from "@/components/ui/chart-container";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, Eye, MousePointer, ArrowUpRight } from "lucide-react";

export default function WebsitesPage() {
  const trafficData = Array.from({ length: 24 }, (_, i) => ({
    hour: `${i}:00`,
    traffic: Math.floor(Math.random() * 5000) + 2000,
  }));

  const deviceData = [
    { name: "Desktop", value: 5240, color: "hsl(var(--chart-1))" },
    { name: "Mobile", value: 8920, color: "hsl(var(--chart-2))" },
    { name: "Tablet", value: 1340, color: "hsl(var(--chart-3))" },
  ];

  const referrerData = [
    { source: "Google Search", visits: 12450, change: 12.3 },
    { source: "Direct", visits: 8920, change: -3.2 },
    { source: "Social Media", visits: 6340, change: 24.1 },
    { source: "Email", visits: 4210, change: 8.7 },
    { source: "Referral", visits: 2180, change: 15.9 },
  ];

  const errorData = [
    { type: "4xx Client", count: 234 },
    { type: "5xx Server", count: 12 },
    { type: "JS Errors", count: 89 },
    { type: "API Errors", count: 45 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2">Websites</h1>
          <p className="text-secondary">
            Monitor website traffic, SEO metrics, and Core Web Vitals
          </p>
        </div>
        <Select defaultValue="example.com">
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="example.com">example.com</SelectItem>
            <SelectItem value="app.example.com">app.example.com</SelectItem>
            <SelectItem value="blog.example.com">blog.example.com</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-sm bg-brand-3 flex items-center justify-center">
                <Eye className="h-5 w-5 text-brand-9" />
              </div>
              <div>
                <p className="text-xs text-secondary">Page Views</p>
                <p className="text-2xl font-semibold">124.8K</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-sm bg-success-1 flex items-center justify-center">
                <MousePointer className="h-5 w-5 text-success-9" />
              </div>
              <div>
                <p className="text-xs text-secondary">Unique Visitors</p>
                <p className="text-2xl font-semibold">42.3K</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-sm bg-warning-1 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-warning-9" />
              </div>
              <div>
                <p className="text-xs text-secondary">Bounce Rate</p>
                <p className="text-2xl font-semibold">38.2%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-sm bg-info-1 flex items-center justify-center">
                <ArrowUpRight className="h-5 w-5 text-info-9" />
              </div>
              <div>
                <p className="text-xs text-secondary">Avg. Session</p>
                <p className="text-2xl font-semibold">4m 32s</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <ChartContainer title="Traffic Heatmap (24h)">
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={trafficData}>
            <defs>
              <linearGradient id="traffic" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--neutral-4))" opacity={0.3} />
            <XAxis dataKey="hour" stroke="hsl(var(--neutral-9))" fontSize={11} />
            <YAxis stroke="hsl(var(--neutral-9))" fontSize={11} />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--neutral-2))",
                border: "1px solid hsl(var(--neutral-4))",
                borderRadius: "8px",
              }}
            />
            <Area
              type="monotone"
              dataKey="traffic"
              stroke="hsl(var(--chart-1))"
              fillOpacity={1}
              fill="url(#traffic)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartContainer>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>SEO Metrics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-secondary">Impressions</span>
                <span className="text-sm font-medium">842K</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-secondary">Clicks</span>
                <span className="text-sm font-medium">32.4K</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-secondary">CTR</span>
                <span className="text-sm font-medium">3.85%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-secondary">Avg. Position</span>
                <span className="text-sm font-medium">8.2</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Core Web Vitals Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { label: "LCP", value: "1.8s", status: "good" },
                { label: "INP", value: "145ms", status: "good" },
                { label: "CLS", value: "0.08", status: "good" },
              ].map((vital) => (
                <div key={vital.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-2 w-2 rounded-full ${
                        vital.status === "good" ? "bg-success-9" : "bg-warning-9"
                      }`}
                    />
                    <span className="text-sm font-medium">{vital.label}</span>
                  </div>
                  <span className="text-sm text-secondary">{vital.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Device Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={150}>
              <PieChart>
                <Pie
                  data={deviceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={60}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {deviceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {deviceData.map((device) => (
                <div key={device.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full" style={{ backgroundColor: device.color }} />
                    <span className="text-secondary">{device.name}</span>
                  </div>
                  <span className="font-medium">{device.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Top Referrers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {referrerData.map((ref) => (
                <div
                  key={ref.source}
                  className="flex items-center justify-between p-3 rounded-sm border border-neutral-4/40 bg-neutral-3"
                >
                  <div className="flex-1">
                    <p className="text-sm font-medium">{ref.source}</p>
                    <p className="text-xs text-secondary">{ref.visits.toLocaleString()} visits</p>
                  </div>
                  <Badge variant={ref.change > 0 ? "success" : "danger"}>
                    {ref.change > 0 ? "+" : ""}
                    {ref.change.toFixed(1)}%
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Error Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={errorData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--neutral-4))" opacity={0.3} />
                <XAxis dataKey="type" stroke="hsl(var(--neutral-9))" fontSize={11} />
                <YAxis stroke="hsl(var(--neutral-9))" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--neutral-2))",
                    border: "1px solid hsl(var(--neutral-4))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="count" fill="hsl(var(--danger-9))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
