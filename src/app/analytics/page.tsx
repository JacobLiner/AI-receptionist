'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

const ranges = ['Today', '7D', '30D', '90D', 'Custom'] as const;

const kpis = [
  { label: 'Total Conversations', value: '8,432', change: '+12.4%', up: true },
  { label: 'Total Calls',         value: '3,211', change: '+8.1%',  up: true },
  { label: 'Leads Generated',     value: '1,089', change: '+23.7%', up: true },
  { label: 'Avg Response Time',   value: '0.9s',  change: '-18%',   up: true },
  { label: 'Satisfaction Score',  value: '4.8/5', change: '+0.2',   up: true },
  { label: 'Revenue Attributed',  value: '$124.5K', change: '+31%', up: true },
];

const chartBars = [
  { day: 'Mon', val: 980,  pct: 75 },
  { day: 'Tue', val: 1240, pct: 95 },
  { day: 'Wed', val: 1100, pct: 85 },
  { day: 'Thu', val: 1320, pct: 100 },
  { day: 'Fri', val: 890,  pct: 68 },
  { day: 'Sat', val: 540,  pct: 41 },
  { day: 'Sun', val: 358,  pct: 27 },
];

const funnel = [
  { label: 'Inquiries',  value: 1089, pct: 100 },
  { label: 'Qualified',  value: 734,  pct: 67  },
  { label: 'Contacted',  value: 421,  pct: 39  },
  { label: 'Scheduled',  value: 198,  pct: 18  },
  { label: 'Closed',     value: 87,   pct: 8   },
];

const intents = [
  { name: 'Website Development', count: 312, pct: 28.6 },
  { name: 'Pricing Inquiry',     count: 245, pct: 22.5 },
  { name: 'IT Support',          count: 189, pct: 17.4 },
  { name: 'General Information', count: 156, pct: 14.3 },
  { name: 'AI Consultation',     count: 134, pct: 12.3 },
  { name: 'Other',               count: 53,  pct: 4.9  },
];

const channels = [
  { name: 'Chat',  pct: 45, color: '#0066ff' },
  { name: 'Phone', pct: 35, color: '#00ff88' },
  { name: 'Email', pct: 12, color: '#ffaa00' },
  { name: 'SMS',   pct: 8,  color: '#cc44ff' },
];

const heatHours = ['12a','2a','4a','6a','8a','10a','12p','2p','4p','6p','8p','10p'];
const heatDays  = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const heatData = heatDays.map((_, d) =>
  heatHours.map((_, h) => {
    if (h < 2 || h > 10) return 0;
    const base = d < 5 ? 5 : 2;
    const hour = h === 4 || h === 5 ? 2 : 1;
    return Math.round((((d * 7 + h) * 2654435761) % 10) / 10 * base * hour);
  })
);

export default function AnalyticsPage() {
  const [range, setRange] = useState<(typeof ranges)[number]>('30D');

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Analytics</h1>
            <p className="text-sm mt-1" style={{ color: '#8888aa' }}>AI performance insights and business intelligence</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex rounded-lg overflow-hidden" style={{ border: '1px solid #1a1a2e' }}>
              {ranges.map((r) => (
                <button key={r} onClick={() => setRange(r)}
                  className="px-4 py-2 text-sm font-medium transition-all"
                  style={{ background: range === r ? '#0066ff' : '#0a0a0f', color: range === r ? '#fff' : '#8888aa', border: 'none', cursor: 'pointer' }}>
                  {r}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium"
              style={{ background: '#0f0f1a', border: '1px solid #1a1a2e', color: '#8888aa', cursor: 'pointer' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Export
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {kpis.map((k, i) => (
            <div key={k.label} className="rounded-xl p-4 relative overflow-hidden"
              style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
              <div className="absolute top-0 right-0 w-16 h-16 rounded-full opacity-10"
                style={{ background: i < 2 ? '#0066ff' : '#00ff88', filter: 'blur(20px)', transform: 'translate(25%,-25%)' }} />
              <div className="text-xs mb-2" style={{ color: '#8888aa' }}>{k.label}</div>
              <div className="text-xl font-bold text-white mb-1" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{k.value}</div>
              <div className="text-xs font-medium" style={{ color: '#00ff88' }}>↑ {k.change}</div>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 rounded-xl p-6" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
            <h3 className="text-base font-semibold text-white mb-6" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Conversation Volume (7 Days)</h3>
            <div className="flex items-end gap-3 h-40">
              {chartBars.map((b, i) => (
                <div key={b.day} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-xs" style={{ color: '#8888aa' }}>{b.val}</span>
                  <div className="w-full rounded-t-md"
                    style={{
                      height: `${b.pct}%`,
                      background: i === 3 ? 'linear-gradient(180deg,#00ff88,#00cc66)' : 'linear-gradient(180deg,#0066ff,#0044cc)',
                      boxShadow: i === 3 ? '0 0 12px rgba(0,255,136,0.3)' : '0 0 8px rgba(0,102,255,0.2)',
                    }} />
                  <span className="text-xs" style={{ color: i === 3 ? '#00ff88' : '#8888aa' }}>{b.day}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl p-6" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
            <h3 className="text-base font-semibold text-white mb-6" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Channel Distribution</h3>
            <div className="space-y-4">
              {channels.map((c) => (
                <div key={c.name}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-white font-medium">{c.name}</span>
                    <span style={{ color: c.color }}>{c.pct}%</span>
                  </div>
                  <div className="h-2 rounded-full" style={{ background: '#1a1a2e' }}>
                    <div className="h-2 rounded-full" style={{ width: `${c.pct}%`, background: c.color, boxShadow: `0 0 8px ${c.color}66` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-4" style={{ borderTop: '1px solid #1a1a2e' }}>
              <div className="text-xs" style={{ color: '#8888aa' }}>Total interactions</div>
              <div className="text-2xl font-bold text-white mt-1">8,432</div>
            </div>
          </div>
        </div>

        {/* Lead Funnel */}
        <div className="rounded-xl p-6" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
          <h3 className="text-base font-semibold text-white mb-6" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Lead Conversion Funnel</h3>
          <div className="flex items-stretch gap-1">
            {funnel.map((step, i) => (
              <div key={step.label} className="flex items-center flex-1">
                <div className="flex-1 rounded-xl p-4 text-center"
                  style={{
                    background: `rgba(0,102,255,${0.04 + (step.pct / 100) * 0.18})`,
                    border: `1px solid rgba(0,102,255,${0.1 + (step.pct / 100) * 0.3})`,
                  }}>
                  <div className="text-2xl font-bold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{step.value.toLocaleString()}</div>
                  <div className="text-xs mt-1" style={{ color: '#8888aa' }}>{step.label}</div>
                  <div className="text-xs font-semibold mt-1" style={{ color: '#0066ff' }}>{step.pct}%</div>
                </div>
                {i < funnel.length - 1 && (
                  <svg className="flex-shrink-0 mx-1" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1a1a2e" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-xl p-6" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
            <h3 className="text-base font-semibold text-white mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Top Customer Intents</h3>
            <div className="space-y-3">
              {intents.map((intent) => (
                <div key={intent.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-white">{intent.name}</span>
                    <span style={{ color: '#8888aa' }}>{intent.count} ({intent.pct}%)</span>
                  </div>
                  <div className="h-1.5 rounded-full" style={{ background: '#1a1a2e' }}>
                    <div className="h-1.5 rounded-full" style={{ width: `${Math.min(intent.pct * 3, 86)}%`, background: 'linear-gradient(90deg,#0066ff,#00ff88)' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl p-6" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
            <h3 className="text-base font-semibold text-white mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>AI Performance Metrics</h3>
            <div className="space-y-4">
              {[
                { label: 'First Contact Resolution', value: 78, color: '#00ff88' },
                { label: 'Positive Sentiment',       value: 82, color: '#00ff88' },
                { label: 'Neutral Sentiment',        value: 12, color: '#ffaa00' },
                { label: 'Escalation Rate',          value: 12, color: '#ff4466' },
              ].map((m) => (
                <div key={m.label}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-white">{m.label}</span>
                    <span className="font-semibold" style={{ color: m.color }}>{m.value}%</span>
                  </div>
                  <div className="h-2 rounded-full" style={{ background: '#1a1a2e' }}>
                    <div className="h-2 rounded-full" style={{ width: `${m.value}%`, background: m.color }} />
                  </div>
                </div>
              ))}
              <div className="grid grid-cols-2 gap-4 mt-4 pt-4" style={{ borderTop: '1px solid #1a1a2e' }}>
                <div>
                  <div className="text-xs" style={{ color: '#8888aa' }}>Avg Conv. Length</div>
                  <div className="text-xl font-bold text-white">4.2 turns</div>
                </div>
                <div>
                  <div className="text-xs" style={{ color: '#8888aa' }}>Avg AI Latency</div>
                  <div className="text-xl font-bold text-white">320ms</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Heatmap */}
        <div className="rounded-xl p-6" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
          <h3 className="text-base font-semibold text-white mb-6" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Activity Heatmap</h3>
          <div className="overflow-x-auto">
            <div style={{ minWidth: '600px' }}>
              <div className="flex gap-1 mb-2">
                <div style={{ width: '40px' }} />
                {heatHours.map((h) => <div key={h} className="flex-1 text-center text-xs" style={{ color: '#8888aa' }}>{h}</div>)}
              </div>
              {heatDays.map((day, d) => (
                <div key={day} className="flex gap-1 mb-1">
                  <div className="text-xs flex items-center" style={{ width: '40px', color: '#8888aa' }}>{day}</div>
                  {heatHours.map((_, h) => {
                    const v = heatData[d][h];
                    return (
                      <div key={h} className="flex-1 h-8 rounded"
                        style={{ background: v > 0 ? `rgba(0,102,255,${Math.min(v / 10, 1)})` : '#0f0f1a', border: '1px solid #1a1a2e' }} />
                    );
                  })}
                </div>
              ))}
              <div className="flex items-center gap-2 mt-4">
                <span className="text-xs" style={{ color: '#8888aa' }}>Less</span>
                {[0.1, 0.3, 0.5, 0.7, 1].map((op) => (
                  <div key={op} className="w-6 h-4 rounded" style={{ background: `rgba(0,102,255,${op})` }} />
                ))}
                <span className="text-xs" style={{ color: '#8888aa' }}>More</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
