# Real-Time Web + AI Agents Analytics Dashboard

A production-grade analytics dashboard built with Next.js 15, TypeScript, Tailwind CSS, Radix UI, and Recharts. Monitors web traffic, AI agent performance, infrastructure health, and security metrics in real-time.

🚀 **Live Demo:** [https://agentic-9c668a02.vercel.app](https://agentic-9c668a02.vercel.app)

## Features

### Dashboard Overview
- **8 Real-Time KPIs**: Active users, requests/min, conversion rate, error rate, P95 latency, uptime, token spend, agent success rate
- **Live Traffic & Events Chart**: Real-time stacked area chart showing pageviews, events, and API calls
- **Agent Runs & Cost Visualization**: Combined bar and line chart tracking agent execution and costs
- **Core Web Vitals Monitoring**: LCP, INP, CLS metrics with threshold indicators
- **Conversion Funnel**: Multi-step funnel visualization with drop-off rates
- **Top Pages Analytics**: Most visited pages with traffic numbers
- **Live Sessions Panel**: Real-time user sessions with device, location, and duration
- **Agent Queue Health**: Worker pool status, queue depth, and retry metrics
- **Active Alerts Feed**: Critical alerts and incidents with severity indicators
- **Regional Overview**: Performance metrics across global regions

### Websites Analytics
- **Traffic Heatmap**: 24-hour traffic visualization
- **SEO Metrics**: Impressions, clicks, CTR, and average position tracking
- **Core Web Vitals Trends**: Historical performance of web vitals
- **Device Distribution**: Donut chart showing desktop/mobile/tablet breakdown
- **Top Referrers**: Traffic sources with growth indicators
- **Error Breakdown**: Categorized error analysis (4xx, 5xx, JS, API)

### AI Agents Monitoring
- **Multi-Agent Selection**: Monitor specific agents or view aggregate metrics
- **Performance KPIs**: Total runs, success rate, average latency, total cost
- **Concurrency & Queue Visualization**: Real-time worker and queue depth charts
- **Hallucination Risk Proxy**: ML-based risk assessment with confidence scores
- **Tool Calls Analysis**: Detailed breakdown of agent tool usage
- **Trace Explorer Table**: Searchable, sortable table of all agent runs
- **Run Details Dialog**: Deep dive into individual runs with step timeline, logs, token breakdown

### Alerts & Incidents
- **Active Incidents Dashboard**: Real-time critical, warning, and info alerts
- **Alert Rules Builder**: Configure custom alert rules with thresholds
- **Notification Timeline**: Historical view of all notifications
- **Status Overview**: Service health monitoring across all components

### Sessions
- **Live Sessions Table**: Sortable table with country, device, duration, and pageviews
- **Expandable Row Details**: Click any session to view timeline and replay
- **Advanced Filtering**: Filter by status, device type, and more
- **Session Timeline**: Visual journey through user's page visits

### Settings
- **Theme Controls**: Adjust contrast, border radius, and shadow intensity
- **Color Token Preview**: Visual swatches for brand, semantic, and chart colors
- **Type Scale Preview**: Typography system showcase
- **Integration Management**: Connect Slack, PagerDuty, GitHub, Datadog, Sentry
- **Feature Flags**: Toggle features like real-time updates, session replay

## Design System

### Color Palette
- **12-step Neutral Scale**: Dark theme optimized for readability
- **12-step Brand Scale**: Blue-violet gradient
- **Semantic Colors**: Success, Warning, Danger, Info
- **8-color Chart Palette**: Muted, distinguishable series colors

### Typography
- **Base**: Inter 14px / 20px / 500
- **Headings**: H1 (24px), H2 (18px), H3 (16px)
- **Monospace**: SF Mono 12px / 18px / 500

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Radix UI
- Lucide React
- Recharts
- Zustand

## Installation

```bash
npm install
npm run dev
npm run build
```

## Live Demo

Visit: [https://agentic-9c668a02.vercel.app](https://agentic-9c668a02.vercel.app)

## License

MIT
