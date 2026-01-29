import * as React from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "./card";

interface ChartContainerProps {
  title: string;
  actions?: React.ReactNode;
  legend?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

export function ChartContainer({ title, actions, legend, className, children }: ChartContainerProps) {
  return (
    <Card className={cn("", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-base font-semibold">{title}</CardTitle>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </CardHeader>
      <CardContent className="pb-4">
        {children}
        {legend && <div className="mt-4 flex flex-wrap items-center gap-4 text-xs">{legend}</div>}
      </CardContent>
    </Card>
  );
}
