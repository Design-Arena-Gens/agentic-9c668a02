"use client";

import { useDashboardStore } from "@/store/dashboard-store";
import { ChartContainer } from "@/components/ui/chart-container";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export function AgentRunsChart() {
  const { agentRunData } = useDashboardStore();

  const chartData = agentRunData.map((d) => ({
    time: new Date(d.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    Runs: d.runs,
    Cost: d.cost,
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
            <span className="font-medium">
              {entry.name === 'Cost' ? `$${entry.value.toFixed(2)}` : entry.value}
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <ChartContainer
      title="Agent Runs & Cost"
      legend={
        <>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm bg-chart-4" />
            <span className="text-neutral-11">Runs</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-0.5 w-4 bg-chart-5" />
            <span className="text-neutral-11">Cost ($)</span>
          </div>
        </>
      }
    >
      <ResponsiveContainer width="100%" height={300}>
        <ComposedChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--neutral-4))" opacity={0.3} />
          <XAxis
            dataKey="time"
            stroke="hsl(var(--neutral-9))"
            fontSize={11}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            yAxisId="left"
            stroke="hsl(var(--neutral-9))"
            fontSize={11}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            stroke="hsl(var(--neutral-9))"
            fontSize={11}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `$${value.toFixed(1)}`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar
            yAxisId="left"
            dataKey="Runs"
            fill="hsl(var(--chart-4))"
            radius={[4, 4, 0, 0]}
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="Cost"
            stroke="hsl(var(--chart-5))"
            strokeWidth={2}
            dot={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
