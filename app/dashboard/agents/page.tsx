"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer } from "@/components/ui/chart-container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useDashboardStore } from "@/store/dashboard-store";
import { formatDuration, formatCurrency } from "@/lib/utils";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
} from "recharts";
import { Activity, DollarSign, Zap, AlertTriangle, ExternalLink } from "lucide-react";

export default function AgentsPage() {
  const { agentTraces } = useDashboardStore();
  const [selectedTrace, setSelectedTrace] = React.useState<typeof agentTraces[0] | null>(null);

  const concurrencyData = Array.from({ length: 20 }, (_, i) => ({
    time: `${i}m`,
    concurrent: Math.floor(Math.random() * 15) + 5,
    queue: Math.floor(Math.random() * 30) + 10,
  }));

  const toolCallsData = [
    { tool: "web_search", calls: 1240, avgTime: 850 },
    { tool: "code_execute", calls: 890, avgTime: 1200 },
    { tool: "file_read", calls: 2340, avgTime: 120 },
    { tool: "api_call", calls: 1680, avgTime: 450 },
    { tool: "database_query", calls: 540, avgTime: 280 },
  ];

  const successRate = (agentTraces.filter((t) => t.status === "success").length / agentTraces.length) * 100;
  const avgLatency = agentTraces.reduce((sum, t) => sum + t.duration, 0) / agentTraces.length;
  const totalCost = agentTraces.reduce((sum, t) => sum + t.cost, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2">AI Agents</h1>
          <p className="text-secondary">
            Monitor agent runs, performance metrics, and cost analysis
          </p>
        </div>
        <Select defaultValue="all">
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Agents</SelectItem>
            <SelectItem value="agent_1">Customer Support Agent</SelectItem>
            <SelectItem value="agent_2">Data Analysis Agent</SelectItem>
            <SelectItem value="agent_3">Code Review Agent</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-sm bg-brand-3 flex items-center justify-center">
                <Activity className="h-5 w-5 text-brand-9" />
              </div>
              <div>
                <p className="text-xs text-secondary">Total Runs</p>
                <p className="text-2xl font-semibold">{agentTraces.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-sm bg-success-1 flex items-center justify-center">
                <Zap className="h-5 w-5 text-success-9" />
              </div>
              <div>
                <p className="text-xs text-secondary">Success Rate</p>
                <p className="text-2xl font-semibold">{successRate.toFixed(1)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-sm bg-warning-1 flex items-center justify-center">
                <AlertTriangle className="h-5 w-5 text-warning-9" />
              </div>
              <div>
                <p className="text-xs text-secondary">Avg. Latency</p>
                <p className="text-2xl font-semibold">{formatDuration(avgLatency)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-sm bg-info-1 flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-info-9" />
              </div>
              <div>
                <p className="text-xs text-secondary">Total Cost</p>
                <p className="text-2xl font-semibold">{formatCurrency(totalCost)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartContainer title="Concurrency & Queue Depth">
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={concurrencyData}>
              <defs>
                <linearGradient id="concurrent" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="queue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--neutral-4))" opacity={0.3} />
              <XAxis dataKey="time" stroke="hsl(var(--neutral-9))" fontSize={11} />
              <YAxis stroke="hsl(var(--neutral-9))" fontSize={11} />
              <RechartsTooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--neutral-2))",
                  border: "1px solid hsl(var(--neutral-4))",
                  borderRadius: "8px",
                }}
              />
              <Area
                type="monotone"
                dataKey="concurrent"
                stroke="hsl(var(--chart-1))"
                fill="url(#concurrent)"
              />
              <Area
                type="monotone"
                dataKey="queue"
                stroke="hsl(var(--chart-2))"
                fill="url(#queue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <CardTitle className="text-base font-semibold">Hallucination Risk Proxy</CardTitle>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="h-6 w-6">
                  <AlertTriangle className="h-3 w-3" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p className="max-w-xs text-xs">
                  Estimated risk based on model confidence, token patterns, and retrieval accuracy.
                  Not a definitive measure.
                </p>
              </TooltipContent>
            </Tooltip>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-secondary">Low Risk Responses</span>
                <span className="text-sm font-medium">89.2%</span>
              </div>
              <div className="h-2 rounded-full bg-neutral-4 overflow-hidden">
                <div className="h-full bg-success-9 w-[89.2%]" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-secondary">Medium Risk</span>
                <span className="text-sm font-medium">8.5%</span>
              </div>
              <div className="h-2 rounded-full bg-neutral-4 overflow-hidden">
                <div className="h-full bg-warning-9 w-[8.5%]" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-secondary">High Risk (Flagged)</span>
                <span className="text-sm font-medium">2.3%</span>
              </div>
              <div className="h-2 rounded-full bg-neutral-4 overflow-hidden">
                <div className="h-full bg-danger-9 w-[2.3%]" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Tool Calls Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {toolCallsData.map((tool) => (
              <div
                key={tool.tool}
                className="flex items-center justify-between p-3 rounded-sm border border-neutral-4/40 bg-neutral-3"
              >
                <div className="flex items-center gap-4 flex-1">
                  <code className="text-sm font-mono text-brand-11">{tool.tool}</code>
                  <div className="flex-1">
                    <div className="h-2 rounded-full bg-neutral-4 overflow-hidden">
                      <div
                        className="h-full bg-brand-9"
                        style={{ width: `${(tool.calls / 2340) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4 ml-4">
                  <div className="text-right">
                    <p className="text-xs text-secondary">Calls</p>
                    <p className="text-sm font-medium">{tool.calls}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-secondary">Avg Time</p>
                    <p className="text-sm font-medium">{tool.avgTime}ms</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Trace Explorer</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-neutral-4/40">
                  <th className="text-left py-3 px-2 text-xs font-semibold text-secondary">Run ID</th>
                  <th className="text-left py-3 px-2 text-xs font-semibold text-secondary">Status</th>
                  <th className="text-left py-3 px-2 text-xs font-semibold text-secondary">Model</th>
                  <th className="text-left py-3 px-2 text-xs font-semibold text-secondary">Steps</th>
                  <th className="text-left py-3 px-2 text-xs font-semibold text-secondary">Duration</th>
                  <th className="text-left py-3 px-2 text-xs font-semibold text-secondary">Cost</th>
                  <th className="text-left py-3 px-2 text-xs font-semibold text-secondary">Tokens</th>
                  <th className="text-left py-3 px-2 text-xs font-semibold text-secondary"></th>
                </tr>
              </thead>
              <tbody>
                {agentTraces.slice(0, 15).map((trace) => (
                  <tr
                    key={trace.id}
                    className="border-b border-neutral-4/40 hover:bg-neutral-3 transition-colors"
                  >
                    <td className="py-3 px-2">
                      <code className="text-xs font-mono text-neutral-11">{trace.id.slice(0, 12)}...</code>
                    </td>
                    <td className="py-3 px-2">
                      <Badge
                        variant={
                          trace.status === "success"
                            ? "success"
                            : trace.status === "failed"
                            ? "danger"
                            : "warning"
                        }
                      >
                        {trace.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-2 text-sm">{trace.model}</td>
                    <td className="py-3 px-2 text-sm">{trace.steps}</td>
                    <td className="py-3 px-2 text-sm">{formatDuration(trace.duration)}</td>
                    <td className="py-3 px-2 text-sm">{formatCurrency(trace.cost)}</td>
                    <td className="py-3 px-2 text-xs text-secondary">
                      {trace.tokensIn.toLocaleString()} / {trace.tokensOut.toLocaleString()}
                    </td>
                    <td className="py-3 px-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => setSelectedTrace(trace)}
                      >
                        <ExternalLink className="h-3 w-3" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={!!selectedTrace} onOpenChange={() => setSelectedTrace(null)}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Run Details: {selectedTrace?.id}</DialogTitle>
          </DialogHeader>
          {selectedTrace && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-secondary">Status</p>
                  <Badge
                    variant={
                      selectedTrace.status === "success"
                        ? "success"
                        : selectedTrace.status === "failed"
                        ? "danger"
                        : "warning"
                    }
                    className="mt-1"
                  >
                    {selectedTrace.status}
                  </Badge>
                </div>
                <div>
                  <p className="text-xs text-secondary">Model</p>
                  <p className="text-sm font-medium mt-1">{selectedTrace.model}</p>
                </div>
                <div>
                  <p className="text-xs text-secondary">Duration</p>
                  <p className="text-sm font-medium mt-1">{formatDuration(selectedTrace.duration)}</p>
                </div>
                <div>
                  <p className="text-xs text-secondary">Cost</p>
                  <p className="text-sm font-medium mt-1">{formatCurrency(selectedTrace.cost)}</p>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-3">Tool Calls</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedTrace.tools.map((tool, i) => (
                    <Badge key={i} variant="brand">
                      {tool}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-3">Token Breakdown</h3>
                <div className="space-y-2">
                  <div className="flex justify-between p-2 rounded-sm bg-neutral-3">
                    <span className="text-sm text-secondary">Input Tokens</span>
                    <span className="text-sm font-medium">{selectedTrace.tokensIn.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between p-2 rounded-sm bg-neutral-3">
                    <span className="text-sm text-secondary">Output Tokens</span>
                    <span className="text-sm font-medium">{selectedTrace.tokensOut.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between p-2 rounded-sm bg-neutral-3">
                    <span className="text-sm text-secondary">Total</span>
                    <span className="text-sm font-medium">
                      {(selectedTrace.tokensIn + selectedTrace.tokensOut).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-3">Step Timeline</h3>
                <div className="space-y-2">
                  {Array.from({ length: selectedTrace.steps }, (_, i) => (
                    <div key={i} className="flex items-center gap-3 p-2 rounded-sm bg-neutral-3">
                      <div className="h-6 w-6 rounded-full bg-brand-3 flex items-center justify-center text-xs font-medium text-brand-11">
                        {i + 1}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm">Step {i + 1}</p>
                        <p className="text-xs text-secondary">
                          {formatDuration(Math.floor(selectedTrace.duration / selectedTrace.steps))}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
