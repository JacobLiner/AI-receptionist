'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

type CallStatus = 'Completed' | 'Missed' | 'Transferred' | 'Voicemail';
type CallFilter = 'All' | 'Inbound' | 'Outbound' | 'Missed';

interface Call {
  id: number;
  name: string;
  phone: string;
  type: 'Inbound' | 'Outbound';
  duration: string;
  status: CallStatus;
  datetime: string;
  intent: string;
}

const calls: Call[] = [
  { id: 1,  name: 'Sarah Johnson',    phone: '+1 (555) 201-3847', type: 'Inbound',  duration: '4:32', status: 'Completed',   datetime: 'Today, 2:14 PM',   intent: 'Website Development' },
  { id: 2,  name: 'Michael Chen',     phone: '+1 (555) 902-1234', type: 'Inbound',  duration: '7:18', status: 'Transferred', datetime: 'Today, 11:30 AM',  intent: 'Sales Inquiry'       },
  { id: 3,  name: 'Unknown Caller',   phone: '+1 (555) 432-7890', type: 'Inbound',  duration: '0:00', status: 'Missed',      datetime: 'Today, 10:05 AM',  intent: '—'                   },
  { id: 4,  name: 'David Williams',   phone: '+1 (555) 677-2341', type: 'Outbound', duration: '3:44', status: 'Completed',   datetime: 'Today, 9:20 AM',   intent: 'Follow-up'           },
  { id: 5,  name: 'Jessica Park',     phone: '+1 (555) 344-5678', type: 'Inbound',  duration: '2:11', status: 'Voicemail',   datetime: 'Yesterday, 4:47 PM', intent: 'Pricing'           },
  { id: 6,  name: 'Robert Martinez',  phone: '+1 (555) 789-0123', type: 'Inbound',  duration: '9:03', status: 'Completed',   datetime: 'Yesterday, 2:00 PM', intent: 'IT Support'        },
  { id: 7,  name: 'Lisa Thompson',    phone: '+1 (555) 234-5678', type: 'Outbound', duration: '5:28', status: 'Completed',   datetime: 'Yesterday, 10:30 AM', intent: 'Consultation'    },
  { id: 8,  name: 'James Rodriguez',  phone: '+1 (555) 890-2345', type: 'Inbound',  duration: '0:00', status: 'Missed',      datetime: '2 days ago, 3:15 PM', intent: '—'              },
  { id: 9,  name: 'Emily Davis',      phone: '+1 (555) 345-6789', type: 'Inbound',  duration: '6:50', status: 'Completed',   datetime: '2 days ago, 1:00 PM', intent: 'AI Consultation'  },
  { id: 10, name: 'Kevin Brown',      phone: '+1 (555) 456-7890', type: 'Outbound', duration: '4:15', status: 'Completed',   datetime: '3 days ago, 11:00 AM', intent: 'Follow-up'      },
];

const statusConfig: Record<CallStatus, { color: string; bg: string }> = {
  Completed:   { color: '#00ff88', bg: 'rgba(0,255,136,0.12)' },
  Missed:      { color: '#ff4466', bg: 'rgba(255,68,102,0.12)' },
  Transferred: { color: '#ffaa00', bg: 'rgba(255,170,0,0.12)' },
  Voicemail:   { color: '#4488ff', bg: 'rgba(0,102,255,0.12)' },
};

const phoneNumbers = [
  { number: '+1 (800) 639-2267', label: 'Main Line',    status: 'Active', calls: 847 },
  { number: '+1 (800) 639-7531', label: 'Sales Line',   status: 'Active', calls: 312 },
  { number: '+1 (800) 639-4892', label: 'Support Line', status: 'Active', calls: 188 },
];

export default function CallsPage() {
  const [filter, setFilter] = useState<CallFilter>('All');
  const [playing, setPlaying] = useState<number | null>(null);

  const filtered = calls.filter(c => {
    if (filter === 'All') return true;
    if (filter === 'Missed') return c.status === 'Missed';
    return c.type === filter;
  });

  const stats = {
    total: calls.length,
    avgDuration: '3:42',
    answerRate: '94.2%',
    transferRate: '8.1%',
  };

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Call Center</h1>
            <p className="text-sm mt-1" style={{ color: '#8888aa' }}>Manage inbound and outbound voice calls</p>
          </div>
          <button className="flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white"
            style={{ background: 'linear-gradient(135deg,#0066ff,#0044cc)', boxShadow: '0 0 20px rgba(0,102,255,0.3)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.77 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            Outbound Call
          </button>
        </div>

        {/* Active Call Banner */}
        <div className="rounded-xl p-5 relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg,rgba(0,255,136,0.08),rgba(0,102,255,0.08))', border: '1px solid rgba(0,255,136,0.2)' }}>
          <div className="absolute inset-0 opacity-5"
            style={{ background: 'radial-gradient(circle at 20% 50%, #00ff88 0%, transparent 60%)' }} />
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(0,255,136,0.2)', border: '2px solid #00ff88' }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00ff88" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.77 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-black flex items-center justify-center"
                  style={{ background: '#00ff88' }}>
                  <div className="w-2 h-2 rounded-full bg-black animate-pulse" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-white font-semibold">AI Receptionist</span>
                  <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: 'rgba(0,255,136,0.15)', color: '#00ff88' }}>LIVE</span>
                </div>
                <div className="text-sm mt-0.5" style={{ color: '#8888aa' }}>Handling 3 simultaneous calls · All queues clear</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium" style={{ color: '#00ff88' }}>System Active</div>
              <div className="text-xs mt-1" style={{ color: '#8888aa' }}>Uptime: 99.97%</div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Total Calls',   value: stats.total.toLocaleString(), suffix: '' },
            { label: 'Avg Duration',  value: stats.avgDuration,            suffix: '' },
            { label: 'Answer Rate',   value: stats.answerRate,             suffix: '' },
            { label: 'Transfer Rate', value: stats.transferRate,           suffix: '' },
          ].map((s) => (
            <div key={s.label} className="rounded-xl p-5" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
              <div className="text-xs mb-2" style={{ color: '#8888aa' }}>{s.label}</div>
              <div className="text-2xl font-bold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Call History */}
        <div className="rounded-xl overflow-hidden" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
          <div className="flex items-center justify-between p-4" style={{ borderBottom: '1px solid #1a1a2e' }}>
            <h2 className="text-base font-semibold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Call History</h2>
            <div className="flex gap-1 p-1 rounded-lg" style={{ background: '#0f0f1a', border: '1px solid #1a1a2e' }}>
              {(['All', 'Inbound', 'Outbound', 'Missed'] as CallFilter[]).map(f => (
                <button key={f} onClick={() => setFilter(f)}
                  className="px-3 py-1.5 rounded-md text-xs font-medium transition-all"
                  style={{
                    background: filter === f ? '#0066ff' : 'transparent',
                    color: filter === f ? '#fff' : '#8888aa',
                    border: 'none', cursor: 'pointer',
                  }}>
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '1px solid #1a1a2e' }}>
                  {['Contact', 'Phone', 'Type', 'Duration', 'Status', 'Date & Time', 'Intent', 'Recording', ''].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider"
                      style={{ color: '#8888aa' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((call, i) => {
                  const sc = statusConfig[call.status];
                  return (
                    <tr key={call.id}
                      style={{ borderBottom: '1px solid #1a1a2e', background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)' }}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-black flex-shrink-0"
                            style={{ background: call.status === 'Missed' ? '#ff4466' : 'linear-gradient(135deg,#0066ff,#00ff88)' }}>
                            {call.name === 'Unknown Caller' ? '?' : call.name.split(' ').map(n=>n[0]).join('').slice(0,2)}
                          </div>
                          <span className="text-sm font-medium text-white">{call.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm" style={{ color: '#8888aa' }}>{call.phone}</td>
                      <td className="px-4 py-3">
                        <span className="flex items-center gap-1.5 text-xs font-medium"
                          style={{ color: call.type === 'Inbound' ? '#0066ff' : '#00ff88' }}>
                          {call.type === 'Inbound'
                            ? <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>
                            : <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
                          }
                          {call.type}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm font-mono" style={{ color: call.status === 'Missed' ? '#8888aa' : '#fff' }}>{call.duration}</td>
                      <td className="px-4 py-3">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium"
                          style={{ background: sc.bg, color: sc.color }}>
                          {call.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs" style={{ color: '#8888aa' }}>{call.datetime}</td>
                      <td className="px-4 py-3 text-xs" style={{ color: '#8888aa' }}>{call.intent}</td>
                      <td className="px-4 py-3">
                        {call.status !== 'Missed' && (
                          <button onClick={() => setPlaying(playing === call.id ? null : call.id)}
                            className="w-7 h-7 rounded-full flex items-center justify-center transition-all"
                            style={{
                              background: playing === call.id ? '#0066ff' : 'rgba(0,102,255,0.15)',
                              border: '1px solid rgba(0,102,255,0.3)',
                              cursor: 'pointer',
                            }}>
                            {playing === call.id
                              ? <svg width="10" height="10" viewBox="0 0 24 24" fill="white"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
                              : <svg width="10" height="10" viewBox="0 0 24 24" fill="#0066ff"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                            }
                          </button>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <button className="p-1.5 rounded transition-colors" style={{ color: '#8888aa', background: 'transparent', border: 'none', cursor: 'pointer' }}
                          onMouseEnter={e => (e.currentTarget.style.color = '#0066ff')}
                          onMouseLeave={e => (e.currentTarget.style.color = '#8888aa')}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Phone Numbers */}
        <div className="rounded-xl p-6" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Phone Numbers</h2>
            <button className="text-sm px-3 py-1.5 rounded-lg" style={{ background: 'rgba(0,102,255,0.15)', color: '#0066ff', border: '1px solid rgba(0,102,255,0.3)', cursor: 'pointer' }}>
              + Add Number
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {phoneNumbers.map((pn) => (
              <div key={pn.number} className="rounded-xl p-4" style={{ background: '#0f0f1a', border: '1px solid #1a1a2e' }}>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full" style={{ background: '#00ff88', boxShadow: '0 0 6px #00ff88' }} />
                  <span className="text-xs font-medium" style={{ color: '#00ff88' }}>{pn.status}</span>
                </div>
                <div className="text-white font-semibold mb-1">{pn.number}</div>
                <div className="text-xs" style={{ color: '#8888aa' }}>{pn.label} · {pn.calls} calls this month</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
