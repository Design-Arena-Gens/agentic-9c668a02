"use client";

import { useDashboardStore } from "@/store/dashboard-store";
import { MetricCard } from "@/components/ui/metric-card";

export function KPIStrip() {
  const { kpis } = useDashboardStore();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpis.map((kpi) => (
        <MetricCard
          key={kpi.label}
          label={kpi.label}
          value={kpi.value}
          delta={kpi.delta}
          sparkline={kpi.sparkline}
          status={kpi.status}
        />
      ))}
    </div>
  );
}
