import { create } from 'zustand';
import { SeededRandom } from '@/lib/utils';

// Types
export interface TimeRange {
  label: string;
  value: string;
  minutes: number;
}

export interface KPIData {
  label: string;
  value: string;
  delta: number;
  sparkline: number[];
  status: 'healthy' | 'warning' | 'danger';
}

export interface TrafficDataPoint {
  timestamp: number;
  pageviews: number;
  events: number;
  api: number;
}

export interface AgentRunData {
  timestamp: number;
  runs: number;
  cost: number;
}

export interface LiveEvent {
  id: string;
  timestamp: number;
  type: 'pageview' | 'error' | 'agent_run' | 'alert' | 'deploy';
  severity: 'info' | 'warning' | 'error';
  message: string;
  metadata?: Record<string, unknown>;
}

export interface Session {
  id: string;
  country: string;
  countryCode: string;
  device: string;
  duration: number;
  pageviews: number;
  status: 'active' | 'idle';
}

export interface AgentTrace {
  id: string;
  agentId: string;
  status: 'success' | 'failed' | 'running';
  steps: number;
  duration: number;
  cost: number;
  model: string;
  tools: string[];
  tokensIn: number;
  tokensOut: number;
  timestamp: number;
}

interface DashboardState {
  isRealtime: boolean;
  timeRange: TimeRange;
  sidebarCollapsed: boolean;
  liveStreamOpen: boolean;

  // Data
  kpis: KPIData[];
  trafficData: TrafficDataPoint[];
  agentRunData: AgentRunData[];
  liveEvents: LiveEvent[];
  sessions: Session[];
  agentTraces: AgentTrace[];

  // Actions
  toggleRealtime: () => void;
  setTimeRange: (range: TimeRange) => void;
  toggleSidebar: () => void;
  toggleLiveStream: () => void;
  updateData: () => void;
  pauseLiveEvents: boolean;
  togglePauseLiveEvents: () => void;
}

// Data generation
const rng = new SeededRandom(42);

const generateKPIs = (): KPIData[] => [
  {
    label: 'Active Users',
    value: '12.4K',
    delta: 8.2,
    sparkline: Array.from({ length: 20 }, () => rng.nextFloat(10000, 15000)),
    status: 'healthy',
  },
  {
    label: 'Req/min',
    value: '3.2K',
    delta: 12.5,
    sparkline: Array.from({ length: 20 }, () => rng.nextFloat(2800, 3600)),
    status: 'healthy',
  },
  {
    label: 'Conversion',
    value: '4.2%',
    delta: -2.1,
    sparkline: Array.from({ length: 20 }, () => rng.nextFloat(3.8, 4.5)),
    status: 'warning',
  },
  {
    label: 'Error Rate',
    value: '0.08%',
    delta: -15.3,
    sparkline: Array.from({ length: 20 }, () => rng.nextFloat(0.05, 0.12)),
    status: 'healthy',
  },
  {
    label: 'P95 Latency',
    value: '245ms',
    delta: 5.2,
    sparkline: Array.from({ length: 20 }, () => rng.nextFloat(220, 280)),
    status: 'warning',
  },
  {
    label: 'Uptime 30d',
    value: '99.97%',
    delta: 0.02,
    sparkline: Array.from({ length: 20 }, () => rng.nextFloat(99.9, 100)),
    status: 'healthy',
  },
  {
    label: 'Token Spend',
    value: '$124.80',
    delta: 18.4,
    sparkline: Array.from({ length: 20 }, () => rng.nextFloat(100, 140)),
    status: 'healthy',
  },
  {
    label: 'Agent Success',
    value: '96.8%',
    delta: 2.3,
    sparkline: Array.from({ length: 20 }, () => rng.nextFloat(95, 98)),
    status: 'healthy',
  },
];

const generateTrafficData = (points: number): TrafficDataPoint[] => {
  const now = Date.now();
  return Array.from({ length: points }, (_, i) => ({
    timestamp: now - (points - i) * 60000,
    pageviews: rng.nextInt(1200, 2400),
    events: rng.nextInt(800, 1600),
    api: rng.nextInt(400, 900),
  }));
};

const generateAgentRunData = (points: number): AgentRunData[] => {
  const now = Date.now();
  return Array.from({ length: points }, (_, i) => ({
    timestamp: now - (points - i) * 60000,
    runs: rng.nextInt(40, 120),
    cost: rng.nextFloat(0.8, 2.5),
  }));
};

const countries = [
  { name: 'United States', code: 'US' },
  { name: 'United Kingdom', code: 'GB' },
  { name: 'Germany', code: 'DE' },
  { name: 'France', code: 'FR' },
  { name: 'Japan', code: 'JP' },
  { name: 'Canada', code: 'CA' },
  { name: 'Australia', code: 'AU' },
  { name: 'Brazil', code: 'BR' },
];

const devices = ['Desktop', 'Mobile', 'Tablet'];

const generateSessions = (count: number): Session[] => {
  return Array.from({ length: count }, (_, i) => {
    const country = rng.choice(countries);
    return {
      id: `sess_${i}_${Date.now()}`,
      country: country.name,
      countryCode: country.code,
      device: rng.choice(devices),
      duration: rng.nextInt(30, 1200),
      pageviews: rng.nextInt(1, 15),
      status: rng.next() > 0.3 ? 'active' : 'idle',
    };
  });
};

const eventMessages = [
  'User signed up from landing page',
  'Payment processed successfully',
  'API rate limit exceeded',
  'Cache invalidation triggered',
  'Database query slow (>1s)',
  'New deployment to production',
  'Agent completed complex task',
  'User exported data',
  'Email notification sent',
  'Webhook received',
];

const generateLiveEvent = (): LiveEvent => {
  const types: LiveEvent['type'][] = ['pageview', 'error', 'agent_run', 'alert', 'deploy'];
  const severities: LiveEvent['severity'][] = ['info', 'warning', 'error'];

  return {
    id: `evt_${Date.now()}_${rng.nextInt(1000, 9999)}`,
    timestamp: Date.now(),
    type: rng.choice(types),
    severity: rng.choice(severities),
    message: rng.choice(eventMessages),
  };
};

const models = ['gpt-4o', 'claude-3.5-sonnet', 'gpt-4o-mini', 'claude-3-haiku'];
const tools = ['web_search', 'code_execute', 'file_read', 'api_call', 'database_query'];

const generateAgentTraces = (count: number): AgentTrace[] => {
  return Array.from({ length: count }, (_, i) => {
    const status = rng.next() > 0.1 ? 'success' : rng.next() > 0.5 ? 'failed' : 'running';
    return {
      id: `trace_${i}_${Date.now()}`,
      agentId: `agent_${rng.nextInt(1, 5)}`,
      status,
      steps: rng.nextInt(3, 12),
      duration: rng.nextInt(1200, 45000),
      cost: rng.nextFloat(0.01, 0.5),
      model: rng.choice(models),
      tools: Array.from({ length: rng.nextInt(1, 3) }, () => rng.choice(tools)),
      tokensIn: rng.nextInt(500, 3000),
      tokensOut: rng.nextInt(200, 1500),
      timestamp: Date.now() - rng.nextInt(0, 3600000),
    };
  });
};

// Store
export const useDashboardStore = create<DashboardState>((set, get) => ({
  isRealtime: true,
  timeRange: { label: '1 hour', value: '1h', minutes: 60 },
  sidebarCollapsed: false,
  liveStreamOpen: true,
  pauseLiveEvents: false,

  kpis: generateKPIs(),
  trafficData: generateTrafficData(60),
  agentRunData: generateAgentRunData(60),
  liveEvents: Array.from({ length: 20 }, () => generateLiveEvent()),
  sessions: generateSessions(15),
  agentTraces: generateAgentTraces(50),

  toggleRealtime: () => set({ isRealtime: !get().isRealtime }),
  setTimeRange: (range) => set({ timeRange: range }),
  toggleSidebar: () => set({ sidebarCollapsed: !get().sidebarCollapsed }),
  toggleLiveStream: () => set({ liveStreamOpen: !get().liveStreamOpen }),
  togglePauseLiveEvents: () => set({ pauseLiveEvents: !get().pauseLiveEvents }),

  updateData: () => {
    const state = get();
    if (!state.isRealtime) return;

    // Update traffic data
    const newTrafficPoint: TrafficDataPoint = {
      timestamp: Date.now(),
      pageviews: rng.nextInt(1200, 2400),
      events: rng.nextInt(800, 1600),
      api: rng.nextInt(400, 900),
    };
    const updatedTraffic = [...state.trafficData.slice(1), newTrafficPoint];

    // Update agent run data
    const newAgentPoint: AgentRunData = {
      timestamp: Date.now(),
      runs: rng.nextInt(40, 120),
      cost: rng.nextFloat(0.8, 2.5),
    };
    const updatedAgentData = [...state.agentRunData.slice(1), newAgentPoint];

    // Add new live event
    const newEvents = !state.pauseLiveEvents
      ? [generateLiveEvent(), ...state.liveEvents].slice(0, 100)
      : state.liveEvents;

    // Update KPIs sparklines
    const updatedKPIs = state.kpis.map((kpi) => ({
      ...kpi,
      sparkline: [...kpi.sparkline.slice(1), kpi.sparkline[kpi.sparkline.length - 1] * rng.nextFloat(0.95, 1.05)],
    }));

    set({
      trafficData: updatedTraffic,
      agentRunData: updatedAgentData,
      liveEvents: newEvents,
      kpis: updatedKPIs,
    });
  },
}));

// Start real-time updates
if (typeof window !== 'undefined') {
  setInterval(() => {
    useDashboardStore.getState().updateData();
  }, 1000);
}

export const TIME_RANGES: TimeRange[] = [
  { label: '15 minutes', value: '15m', minutes: 15 },
  { label: '1 hour', value: '1h', minutes: 60 },
  { label: '24 hours', value: '24h', minutes: 1440 },
  { label: '7 days', value: '7d', minutes: 10080 },
  { label: 'Custom', value: 'custom', minutes: 60 },
];
