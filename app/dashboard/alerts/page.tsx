"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AlertCircle, CheckCircle, Clock, Plus, Bell } from "lucide-react";

export default function AlertsPage() {
  const activeIncidents = [
    {
      id: 1,
      severity: "critical",
      title: "High Error Rate in Payment Service",
      description: "Error rate exceeded 5% threshold in the last 10 minutes",
      status: "firing",
      startTime: "2024-01-29 14:23:15",
      duration: "12m 34s",
      affectedServices: ["Payment API", "Checkout Flow"],
    },
    {
      id: 2,
      severity: "warning",
      title: "Elevated Latency in EU Region",
      description: "P95 latency increased to 850ms (threshold: 500ms)",
      status: "firing",
      startTime: "2024-01-29 14:31:42",
      duration: "4m 18s",
      affectedServices: ["Web Frontend", "API Gateway"],
    },
    {
      id: 3,
      severity: "info",
      title: "Agent Queue Depth Rising",
      description: "Queue depth reached 75 jobs (warning threshold: 70)",
      status: "acknowledged",
      startTime: "2024-01-29 14:28:09",
      duration: "7m 51s",
      affectedServices: ["Agent Worker Pool"],
    },
  ];

  const alertHistory = [
    {
      time: "2m ago",
      type: "resolved",
      message: "Database connection pool exhaustion resolved",
      duration: "45m",
    },
    {
      time: "15m ago",
      type: "fired",
      message: "High memory usage on worker-03",
      duration: "ongoing",
    },
    {
      time: "1h ago",
      type: "resolved",
      message: "Rate limit exceeded for API endpoint /v1/search",
      duration: "12m",
    },
    {
      time: "2h ago",
      type: "acknowledged",
      message: "Slow query detected in analytics database",
      duration: "ongoing",
    },
    {
      time: "3h ago",
      type: "resolved",
      message: "Deployment health check failures",
      duration: "8m",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2">Alerts</h1>
          <p className="text-secondary">
            Monitor active incidents, configure alert rules, and view notification history
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          New Alert Rule
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-sm bg-danger-1 flex items-center justify-center">
                <AlertCircle className="h-5 w-5 text-danger-9" />
              </div>
              <div>
                <p className="text-xs text-secondary">Critical</p>
                <p className="text-2xl font-semibold">1</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-sm bg-warning-1 flex items-center justify-center">
                <Clock className="h-5 w-5 text-warning-9" />
              </div>
              <div>
                <p className="text-xs text-secondary">Warning</p>
                <p className="text-2xl font-semibold">1</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-sm bg-success-1 flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-success-9" />
              </div>
              <div>
                <p className="text-xs text-secondary">Resolved (24h)</p>
                <p className="text-2xl font-semibold">23</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Active Incidents</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {activeIncidents.map((incident) => (
            <div
              key={incident.id}
              className="p-4 rounded-sm border-l-4 bg-neutral-3"
              style={{
                borderLeftColor:
                  incident.severity === "critical"
                    ? "hsl(var(--danger-9))"
                    : incident.severity === "warning"
                    ? "hsl(var(--warning-9))"
                    : "hsl(var(--info-9))",
              }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold">{incident.title}</h3>
                    <Badge
                      variant={
                        incident.severity === "critical"
                          ? "danger"
                          : incident.severity === "warning"
                          ? "warning"
                          : "neutral"
                      }
                    >
                      {incident.severity}
                    </Badge>
                    <Badge variant={incident.status === "firing" ? "danger" : "warning"}>
                      {incident.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-secondary mb-3">{incident.description}</p>
                  <div className="flex items-center gap-4 text-xs text-secondary">
                    <span>Started: {incident.startTime}</span>
                    <span>Duration: {incident.duration}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs text-secondary">Affected Services:</span>
                {incident.affectedServices.map((service) => (
                  <Badge key={service} variant="neutral" className="text-xs">
                    {service}
                  </Badge>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="secondary">
                  Acknowledge
                </Button>
                <Button size="sm" variant="secondary">
                  Resolve
                </Button>
                <Button size="sm" variant="ghost">
                  View Details
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Alert Rules</CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="rule-1">
                <AccordionTrigger>
                  <div className="flex items-center gap-2">
                    <Bell className="h-4 w-4" />
                    <span>High Error Rate</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-3 pt-2">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-secondary">Metric</label>
                        <Input value="error_rate" className="mt-1" readOnly />
                      </div>
                      <div>
                        <label className="text-xs text-secondary">Threshold</label>
                        <Input value="> 5%" className="mt-1" readOnly />
                      </div>
                      <div>
                        <label className="text-xs text-secondary">Duration</label>
                        <Input value="10 minutes" className="mt-1" readOnly />
                      </div>
                      <div>
                        <label className="text-xs text-secondary">Channels</label>
                        <Badge variant="neutral" className="mt-1">
                          Email, Slack
                        </Badge>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="rule-2">
                <AccordionTrigger>
                  <div className="flex items-center gap-2">
                    <Bell className="h-4 w-4" />
                    <span>High Latency</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-3 pt-2">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-secondary">Metric</label>
                        <Input value="p95_latency" className="mt-1" readOnly />
                      </div>
                      <div>
                        <label className="text-xs text-secondary">Threshold</label>
                        <Input value="> 500ms" className="mt-1" readOnly />
                      </div>
                      <div>
                        <label className="text-xs text-secondary">Duration</label>
                        <Input value="5 minutes" className="mt-1" readOnly />
                      </div>
                      <div>
                        <label className="text-xs text-secondary">Channels</label>
                        <Badge variant="neutral" className="mt-1">
                          PagerDuty
                        </Badge>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="rule-3">
                <AccordionTrigger>
                  <div className="flex items-center gap-2">
                    <Bell className="h-4 w-4" />
                    <span>Agent Queue Depth</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-3 pt-2">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-secondary">Metric</label>
                        <Input value="queue_depth" className="mt-1" readOnly />
                      </div>
                      <div>
                        <label className="text-xs text-secondary">Threshold</label>
                        <Input value="> 70" className="mt-1" readOnly />
                      </div>
                      <div>
                        <label className="text-xs text-secondary">Duration</label>
                        <Input value="3 minutes" className="mt-1" readOnly />
                      </div>
                      <div>
                        <label className="text-xs text-secondary">Channels</label>
                        <Badge variant="neutral" className="mt-1">
                          Slack
                        </Badge>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Notification Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[400px]">
              <div className="space-y-4">
                {alertHistory.map((alert, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-1">
                      {alert.type === "resolved" ? (
                        <CheckCircle className="h-4 w-4 text-success-9" />
                      ) : alert.type === "fired" ? (
                        <AlertCircle className="h-4 w-4 text-danger-9" />
                      ) : (
                        <Clock className="h-4 w-4 text-warning-9" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge
                          variant={
                            alert.type === "resolved"
                              ? "success"
                              : alert.type === "fired"
                              ? "danger"
                              : "warning"
                          }
                          className="text-xs"
                        >
                          {alert.type}
                        </Badge>
                        <span className="text-xs text-secondary">{alert.time}</span>
                      </div>
                      <p className="text-sm text-neutral-11">{alert.message}</p>
                      <p className="text-xs text-secondary mt-1">Duration: {alert.duration}</p>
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
          <CardTitle>Status Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { service: "Web Frontend", status: "healthy", uptime: "99.98%" },
              { service: "API Gateway", status: "degraded", uptime: "99.12%" },
              { service: "Payment Service", status: "outage", uptime: "97.54%" },
              { service: "Agent Workers", status: "healthy", uptime: "99.95%" },
              { service: "Database", status: "healthy", uptime: "100.00%" },
            ].map((service) => (
              <div
                key={service.service}
                className="flex items-center justify-between p-3 rounded-sm border border-neutral-4/40 bg-neutral-3"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`h-3 w-3 rounded-full ${
                      service.status === "healthy"
                        ? "bg-success-9"
                        : service.status === "degraded"
                        ? "bg-warning-9"
                        : "bg-danger-9"
                    }`}
                  />
                  <span className="font-medium">{service.service}</span>
                </div>
                <div className="flex items-center gap-4">
                  <Badge
                    variant={
                      service.status === "healthy"
                        ? "success"
                        : service.status === "degraded"
                        ? "warning"
                        : "danger"
                    }
                  >
                    {service.status}
                  </Badge>
                  <span className="text-sm text-secondary">{service.uptime} uptime</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
