import * as React from "react";
import { cn } from "@/lib/utils";
import { Card } from "./card";
import { Badge } from "./badge";

interface MetricCardProps {
  label: string;
  value: string;
  delta?: number;
  sparkline?: number[];
  status?: 'healthy' | 'warning' | 'danger';
  className?: string;
}

export function MetricCard({ label, value, delta, sparkline, status = 'healthy', className }: MetricCardProps) {
  const statusColor = {
    healthy: 'bg-success-9',
    warning: 'bg-warning-9',
    danger: 'bg-danger-9',
  }[status];

  const deltaVariant = delta && delta > 0 ? 'success' : delta && delta < 0 ? 'danger' : 'neutral';

  return (
    <Card className={cn("p-4", className)}>
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs text-secondary">{label}</p>
          <p className="text-2xl font-semibold">{value}</p>
          {delta !== undefined && (
            <Badge variant={deltaVariant} className="text-xs">
              {delta > 0 ? '+' : ''}{delta.toFixed(1)}%
            </Badge>
          )}
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className={cn("h-2 w-2 rounded-full", statusColor)} />
          {sparkline && sparkline.length > 0 && (
            <Sparkline data={sparkline} className="h-8 w-16" />
          )}
        </div>
      </div>
    </Card>
  );
}

interface SparklineProps {
  data: number[];
  className?: string;
}

function Sparkline({ data, className }: SparklineProps) {
  if (!data || data.length === 0) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * 100;
    const y = 100 - ((value - min) / range) * 100;
    return `${x},${y}`;
  }).join(' ');

  return (
    <svg
      className={cn("stroke-brand-9", className)}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <polyline
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        points={points}
      />
    </svg>
  );
}
