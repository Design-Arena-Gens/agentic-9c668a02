"use client";

import { useDashboardStore } from "@/store/dashboard-store";
import { ChartContainer } from "@/components/ui/chart-container";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export function TrafficChart() {
  const { trafficData } = useDashboardStore();

  const chartData = trafficData.map((d) => ({
    time: new Date(d.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    Pageviews: d.pageviews,
    Events: d.events,
    API: d.api,
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (!active || !payload) return null;
    return (
      <div className="rounded-md border border-neutral-4/40 bg-neutral-2 p-3 shadow-lg">
        <p className="text-xs text-secondary mb-2">{payload[0]?.payload?.time}</p>
        {payload.map((entry: any) => (
          <div key={entry.name} className="flex items-center gap-2 text-xs">
            <div className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="text-neutral-11">{entry.name}:</span>
            <span className="font-medium">{entry.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <ChartContainer
      title="Traffic & Events"
      legend={
        <>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-chart-1" />
            <span className="text-neutral-11">Pageviews</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-chart-2" />
            <span className="text-neutral-11">Events</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-chart-3" />
            <span className="text-neutral-11">API</span>
          </div>
        </>
      }
    >
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="colorPageviews" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorEvents" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorAPI" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--chart-3))" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(var(--chart-3))" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--neutral-4))" opacity={0.3} />
          <XAxis
            dataKey="time"
            stroke="hsl(var(--neutral-9))"
            fontSize={11}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="hsl(var(--neutral-9))"
            fontSize={11}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${(value / 1000).toFixed(1)}k`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="Pageviews"
            stroke="hsl(var(--chart-1))"
            fillOpacity={1}
            fill="url(#colorPageviews)"
            strokeWidth={2}
          />
          <Area
            type="monotone"
            dataKey="Events"
            stroke="hsl(var(--chart-2))"
            fillOpacity={1}
            fill="url(#colorEvents)"
            strokeWidth={2}
          />
          <Area
            type="monotone"
            dataKey="API"
            stroke="hsl(var(--chart-3))"
            fillOpacity={1}
            fill="url(#colorAPI)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
