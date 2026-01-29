"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

export default function SettingsPage() {
  const [contrast, setContrast] = React.useState([80]);
  const [radius, setRadius] = React.useState([12]);
  const [shadow, setShadow] = React.useState([50]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-2">Settings</h1>
        <p className="text-secondary">
          Configure theme, integrations, and application preferences
        </p>
      </div>

      <Tabs defaultValue="appearance" className="space-y-6">
        <TabsList>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="features">Feature Flags</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="appearance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Theme Controls</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Contrast</p>
                    <p className="text-xs text-secondary">Adjust text and UI element contrast</p>
                  </div>
                  <span className="text-sm font-medium text-brand-9">{contrast[0]}%</span>
                </div>
                <Slider
                  value={contrast}
                  onValueChange={setContrast}
                  min={60}
                  max={100}
                  step={5}
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Border Radius</p>
                    <p className="text-xs text-secondary">Control roundness of UI elements</p>
                  </div>
                  <span className="text-sm font-medium text-brand-9">{radius[0]}px</span>
                </div>
                <Slider
                  value={radius}
                  onValueChange={setRadius}
                  min={0}
                  max={20}
                  step={2}
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Shadow Intensity</p>
                    <p className="text-xs text-secondary">Depth of shadows on cards and modals</p>
                  </div>
                  <span className="text-sm font-medium text-brand-9">{shadow[0]}%</span>
                </div>
                <Slider
                  value={shadow}
                  onValueChange={setShadow}
                  min={0}
                  max={100}
                  step={10}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Color Tokens Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-semibold text-secondary mb-3">Brand Colors</p>
                  <div className="grid grid-cols-6 gap-2">
                    {[1, 5, 7, 9, 11, 12].map((step) => (
                      <div key={step} className="space-y-2">
                        <div
                          className={`h-12 rounded-sm border border-neutral-4/40`}
                          style={{ backgroundColor: `hsl(var(--brand-${step}))` }}
                        />
                        <p className="text-xs text-center text-secondary">brand-{step}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-secondary mb-3">Semantic Colors</p>
                  <div className="grid grid-cols-4 gap-3">
                    <div className="space-y-2">
                      <div className="h-12 rounded-sm bg-success-9" />
                      <p className="text-xs text-center text-secondary">Success</p>
                    </div>
                    <div className="space-y-2">
                      <div className="h-12 rounded-sm bg-warning-9" />
                      <p className="text-xs text-center text-secondary">Warning</p>
                    </div>
                    <div className="space-y-2">
                      <div className="h-12 rounded-sm bg-danger-9" />
                      <p className="text-xs text-center text-secondary">Danger</p>
                    </div>
                    <div className="space-y-2">
                      <div className="h-12 rounded-sm bg-info-9" />
                      <p className="text-xs text-center text-secondary">Info</p>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-secondary mb-3">Type Scale</p>
                  <div className="space-y-3">
                    <div className="p-3 rounded-sm bg-neutral-3">
                      <h1>Heading 1 - 24px / 32px / 650</h1>
                    </div>
                    <div className="p-3 rounded-sm bg-neutral-3">
                      <h2>Heading 2 - 18px / 26px / 650</h2>
                    </div>
                    <div className="p-3 rounded-sm bg-neutral-3">
                      <h3>Heading 3 - 16px / 24px / 600</h3>
                    </div>
                    <div className="p-3 rounded-sm bg-neutral-3">
                      <p>Body - 14px / 20px / 500</p>
                    </div>
                    <div className="p-3 rounded-sm bg-neutral-3">
                      <p className="text-secondary">Secondary - 14px / 20px / 400</p>
                    </div>
                    <div className="p-3 rounded-sm bg-neutral-3">
                      <code>Monospace - 12px / 18px / 500</code>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Connected Services</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    name: "Slack",
                    description: "Send alerts and notifications to Slack channels",
                    connected: true,
                  },
                  {
                    name: "PagerDuty",
                    description: "Integrate with PagerDuty for incident management",
                    connected: true,
                  },
                  {
                    name: "GitHub",
                    description: "Connect GitHub for deployment tracking",
                    connected: false,
                  },
                  {
                    name: "Datadog",
                    description: "Export metrics to Datadog",
                    connected: false,
                  },
                  {
                    name: "Sentry",
                    description: "Error tracking and performance monitoring",
                    connected: true,
                  },
                ].map((integration) => (
                  <div
                    key={integration.name}
                    className="flex items-center justify-between p-4 rounded-sm border border-neutral-4/40 bg-neutral-3"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{integration.name}</h3>
                        {integration.connected && (
                          <Badge variant="success">Connected</Badge>
                        )}
                      </div>
                      <p className="text-sm text-secondary">{integration.description}</p>
                    </div>
                    <Button
                      variant={integration.connected ? "secondary" : "primary"}
                      size="sm"
                    >
                      {integration.connected ? "Configure" : "Connect"}
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="features" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Feature Flags</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    name: "Real-time Updates",
                    description: "Enable live data streaming for dashboards",
                    enabled: true,
                  },
                  {
                    name: "Advanced Analytics",
                    description: "Access to AI-powered insights and predictions",
                    enabled: false,
                  },
                  {
                    name: "Session Replay",
                    description: "Record and replay user sessions",
                    enabled: true,
                  },
                  {
                    name: "Custom Alerts",
                    description: "Create complex alert rules with custom logic",
                    enabled: true,
                  },
                  {
                    name: "Export Data",
                    description: "Export dashboard data in various formats",
                    enabled: false,
                  },
                  {
                    name: "Team Collaboration",
                    description: "Share dashboards and insights with team members",
                    enabled: true,
                  },
                ].map((feature) => (
                  <div
                    key={feature.name}
                    className="flex items-center justify-between p-4 rounded-sm border border-neutral-4/40 bg-neutral-3"
                  >
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">{feature.name}</h3>
                      <p className="text-sm text-secondary">{feature.description}</p>
                    </div>
                    <Switch defaultChecked={feature.enabled} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold mb-4">Alert Notifications</h3>
                  <div className="space-y-4">
                    {[
                      { channel: "Email", alerts: true, reports: true, updates: false },
                      { channel: "Slack", alerts: true, reports: false, updates: true },
                      { channel: "SMS", alerts: true, reports: false, updates: false },
                      { channel: "Push", alerts: false, reports: false, updates: true },
                    ].map((pref) => (
                      <div
                        key={pref.channel}
                        className="grid grid-cols-4 gap-4 p-3 rounded-sm bg-neutral-3"
                      >
                        <div>
                          <p className="font-medium">{pref.channel}</p>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-secondary">Alerts</span>
                          <Switch defaultChecked={pref.alerts} />
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-secondary">Reports</span>
                          <Switch defaultChecked={pref.reports} />
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-secondary">Updates</span>
                          <Switch defaultChecked={pref.updates} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold mb-4">Quiet Hours</h3>
                  <div className="p-4 rounded-sm border border-neutral-4/40 bg-neutral-3">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-sm">Enable quiet hours</p>
                      <Switch />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-secondary">Start Time</label>
                        <input
                          type="time"
                          defaultValue="22:00"
                          className="mt-1 w-full h-9 rounded-sm border border-neutral-4/40 bg-neutral-2 px-3 text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-secondary">End Time</label>
                        <input
                          type="time"
                          defaultValue="08:00"
                          className="mt-1 w-full h-9 rounded-sm border border-neutral-4/40 bg-neutral-2 px-3 text-sm"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
