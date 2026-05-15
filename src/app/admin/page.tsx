'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

type AdminTab = 'Overview' | 'Users' | 'Companies' | 'System' | 'Logs';

const companies = [
  { name: 'TechStart Inc',        plan: 'Professional', users: 5,  convos: 1240, revenue: '$297', created: 'Jan 2024' },
  { name: 'GlobalVentures LLC',   plan: 'Enterprise',   users: 14, convos: 4820, revenue: '$797', created: 'Mar 2024' },
  { name: 'Bloom Boutique',       plan: 'Starter',      users: 2,  convos: 312,  revenue: '$97',  created: 'Jun 2024' },
  { name: 'Apex Consulting',      plan: 'Professional', users: 8,  convos: 2100, revenue: '$297', created: 'Aug 2024' },
  { name: 'CloudBridge Co',       plan: 'Enterprise',   users: 22, convos: 6890, revenue: '$797', created: 'Sep 2024' },
];

const users = [
  { name: 'Alex Morgan',    email: 'alex@techstart.io',   company: 'TechStart Inc',      role: 'ADMIN',  status: 'Active',   lastActive: '2 min ago'   },
  { name: 'Jordan Lee',     email: 'jordan@gventures.com', company: 'GlobalVentures',     role: 'AGENT',  status: 'Active',   lastActive: '15 min ago'  },
  { name: 'Casey Rivera',   email: 'casey@bloom.co',       company: 'Bloom Boutique',     role: 'ADMIN',  status: 'Inactive', lastActive: '3 days ago'  },
  { name: 'Taylor Kim',     email: 'taylor@apex.com',      company: 'Apex Consulting',    role: 'VIEWER', status: 'Active',   lastActive: '1 hour ago'  },
  { name: 'Morgan Chen',    email: 'morgan@cloudbridge.io',company: 'CloudBridge Co',     role: 'ADMIN',  status: 'Active',   lastActive: '5 min ago'   },
  { name: 'Sam Patel',      email: 'sam@nexacorp.ai',      company: 'NEXACORP Internal',  role: 'ADMIN',  status: 'Active',   lastActive: 'Just now'    },
];

const recentSignups = [
  { company: 'PixelDrift Studio',  plan: 'Starter',      date: 'Nov 14',  users: 2,  status: 'Active'  },
  { company: 'NovaSphere Tech',    plan: 'Professional', date: 'Nov 13',  users: 6,  status: 'Active'  },
  { company: 'Rize Fitness',       plan: 'Starter',      date: 'Nov 12',  users: 1,  status: 'Trial'   },
  { company: 'DataForge AI',       plan: 'Enterprise',   date: 'Nov 11',  users: 18, status: 'Active'  },
  { company: 'LightPath Media',    plan: 'Professional', date: 'Nov 10',  users: 4,  status: 'Active'  },
];

const systemServices = [
  { name: 'API Server',           status: 'Operational', latency: '145ms',  color: '#00ff88' },
  { name: 'Database',             status: 'Operational', latency: '8ms',    color: '#00ff88' },
  { name: 'AI Service (OpenAI)',   status: 'Operational', latency: '320ms',  color: '#00ff88' },
  { name: 'Voice Service',         status: 'Operational', latency: '210ms',  color: '#00ff88' },
  { name: 'Twilio',               status: 'Operational', latency: '180ms',  color: '#00ff88' },
  { name: 'Stripe',               status: 'Operational', latency: '95ms',   color: '#00ff88' },
  { name: 'Redis Cache',           status: 'Operational', latency: '2ms',    color: '#00ff88' },
  { name: 'Email (SMTP)',          status: 'Degraded',    latency: '1.2s',   color: '#ffaa00' },
];

const revenueChart = [
  { month: 'Jun', val: 54200, pct: 68 },
  { month: 'Jul', val: 61800, pct: 77 },
  { month: 'Aug', val: 69400, pct: 87 },
  { month: 'Sep', val: 73100, pct: 91 },
  { month: 'Oct', val: 80250, pct: 100 },
  { month: 'Nov', val: 87453, pct: 109 },
];

const logs = [
  { time: '14:22:33', level: 'INFO',  msg: 'AI chat handler processed 12 concurrent conversations' },
  { time: '14:21:11', level: 'INFO',  msg: 'Twilio webhook received: incoming call +1(555)201-3847' },
  { time: '14:19:45', level: 'WARN',  msg: 'OpenAI API rate limit approaching (85% of quota)' },
  { time: '14:18:02', level: 'INFO',  msg: 'New company registered: PixelDrift Studio [STARTER]' },
  { time: '14:15:30', level: 'ERROR', msg: 'SMTP delivery failed: timeout connecting to mail.example.com' },
  { time: '14:12:08', level: 'INFO',  msg: 'Stripe webhook: invoice.paid INV-2024-011 $297.00' },
  { time: '14:09:44', level: 'INFO',  msg: 'Appointment booked: Michael Chen — Nov 15 2:00 PM' },
  { time: '14:05:21', level: 'WARN',  msg: 'Database query slow: leads.findMany 1.3s' },
  { time: '14:02:59', level: 'INFO',  msg: 'Google Calendar sync completed: 8 events updated' },
  { time: '13:58:14', level: 'INFO',  msg: 'Cache hit rate: 78.4% (last 1 hour)' },
];

const logColors: Record<string, string> = {
  INFO: '#0066ff', WARN: '#ffaa00', ERROR: '#ff4466', DEBUG: '#8888aa',
};

const planColor: Record<string, string> = {
  Starter: '#8888aa', Professional: '#0066ff', Enterprise: '#00ff88',
};

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>('Overview');
  const [logFilter, setLogFilter] = useState('All');

  const filteredLogs = logFilter === 'All' ? logs : logs.filter(l => l.level === logFilter);

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Admin Panel</h1>
            <p className="text-sm mt-1" style={{ color: '#8888aa' }}>System administration and platform management</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg"
            style={{ background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.2)' }}>
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#00ff88' }} />
            <span className="text-sm font-medium" style={{ color: '#00ff88' }}>All Systems Operational</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-xl" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e', width: 'fit-content' }}>
          {(['Overview', 'Users', 'Companies', 'System', 'Logs'] as AdminTab[]).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className="px-5 py-2 rounded-lg text-sm font-medium transition-all"
              style={{ background: activeTab === tab ? '#0066ff' : 'transparent', color: activeTab === tab ? '#fff' : '#8888aa', border: 'none', cursor: 'pointer' }}>
              {tab}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'Overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-4 gap-4">
              {[
                { label: 'Total Companies', value: '234',      color: '#0066ff' },
                { label: 'Total Users',     value: '1,847',    color: '#0066ff' },
                { label: 'Monthly Revenue', value: '$87,453',  color: '#00ff88' },
                { label: 'System Uptime',   value: '99.97%',   color: '#00ff88' },
              ].map(s => (
                <div key={s.label} className="rounded-xl p-5" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
                  <div className="text-xs mb-2" style={{ color: '#8888aa' }}>{s.label}</div>
                  <div className="text-2xl font-bold" style={{ color: s.color, fontFamily: 'var(--font-space-grotesk)' }}>{s.value}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Revenue Chart */}
              <div className="rounded-xl p-6" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
                <h3 className="text-base font-semibold text-white mb-6" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Monthly Revenue</h3>
                <div className="flex items-end gap-3 h-32">
                  {revenueChart.map((r, i) => (
                    <div key={r.month} className="flex-1 flex flex-col items-center gap-2">
                      <span className="text-xs" style={{ color: '#8888aa' }}>${(r.val/1000).toFixed(0)}k</span>
                      <div className="w-full rounded-t-md"
                        style={{
                          height: `${Math.min(r.pct, 100)}%`,
                          background: i === revenueChart.length - 1 ? 'linear-gradient(180deg,#00ff88,#00cc66)' : 'linear-gradient(180deg,#0066ff,#0044cc)',
                        }} />
                      <span className="text-xs" style={{ color: '#8888aa' }}>{r.month}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Signups */}
              <div className="rounded-xl overflow-hidden" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
                <div className="p-4" style={{ borderBottom: '1px solid #1a1a2e' }}>
                  <h3 className="text-base font-semibold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Recent Signups</h3>
                </div>
                <table className="w-full">
                  <thead><tr style={{ borderBottom: '1px solid #1a1a2e' }}>
                    {['Company','Plan','Date','Users','Status'].map(h => (
                      <th key={h} className="text-left px-4 py-2 text-xs font-medium uppercase tracking-wider" style={{ color: '#8888aa' }}>{h}</th>
                    ))}
                  </tr></thead>
                  <tbody>
                    {recentSignups.map((s, i) => (
                      <tr key={s.company} style={{ borderBottom: i < recentSignups.length - 1 ? '1px solid #1a1a2e' : 'none' }}>
                        <td className="px-4 py-3 text-sm font-medium text-white">{s.company}</td>
                        <td className="px-4 py-3">
                          <span className="text-xs font-medium" style={{ color: planColor[s.plan] }}>{s.plan}</span>
                        </td>
                        <td className="px-4 py-3 text-xs" style={{ color: '#8888aa' }}>{s.date}</td>
                        <td className="px-4 py-3 text-sm text-white">{s.users}</td>
                        <td className="px-4 py-3">
                          <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                            style={{ background: s.status === 'Active' ? 'rgba(0,255,136,0.12)' : 'rgba(255,170,0,0.12)', color: s.status === 'Active' ? '#00ff88' : '#ffaa00' }}>
                            {s.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'Users' && (
          <div className="rounded-xl overflow-hidden" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
            <div className="p-4 flex items-center justify-between" style={{ borderBottom: '1px solid #1a1a2e' }}>
              <h3 className="text-base font-semibold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>All Users ({users.length})</h3>
              <button className="text-sm px-3 py-1.5 rounded-lg text-black font-semibold"
                style={{ background: 'linear-gradient(135deg,#00ff88,#00cc66)' }}>+ Invite User</button>
            </div>
            <table className="w-full">
              <thead><tr style={{ borderBottom: '1px solid #1a1a2e' }}>
                {['Name','Email','Company','Role','Status','Last Active','Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider" style={{ color: '#8888aa' }}>{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {users.map((u, i) => (
                  <tr key={u.email} style={{ borderBottom: i < users.length - 1 ? '1px solid #1a1a2e' : 'none' }}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-black"
                          style={{ background: 'linear-gradient(135deg,#0066ff,#00ff88)' }}>
                          {u.name.split(' ').map(n=>n[0]).join('')}
                        </div>
                        <span className="text-sm font-medium text-white">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm" style={{ color: '#8888aa' }}>{u.email}</td>
                    <td className="px-4 py-3 text-sm text-white">{u.company}</td>
                    <td className="px-4 py-3">
                      <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                        style={{ background: u.role === 'ADMIN' ? 'rgba(0,102,255,0.15)' : 'rgba(136,136,170,0.15)', color: u.role === 'ADMIN' ? '#4488ff' : '#8888aa' }}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: u.status === 'Active' ? '#00ff88' : '#8888aa' }} />
                        <span className="text-xs" style={{ color: u.status === 'Active' ? '#00ff88' : '#8888aa' }}>{u.status}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs" style={{ color: '#8888aa' }}>{u.lastActive}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button className="text-xs px-2 py-1 rounded" style={{ background: 'rgba(0,102,255,0.1)', color: '#0066ff', border: '1px solid rgba(0,102,255,0.2)', cursor: 'pointer' }}>Edit</button>
                        <button className="text-xs px-2 py-1 rounded" style={{ background: 'rgba(255,68,102,0.1)', color: '#ff4466', border: '1px solid rgba(255,68,102,0.2)', cursor: 'pointer' }}>Remove</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Companies Tab */}
        {activeTab === 'Companies' && (
          <div className="rounded-xl overflow-hidden" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
            <div className="p-4" style={{ borderBottom: '1px solid #1a1a2e' }}>
              <h3 className="text-base font-semibold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Companies ({companies.length})</h3>
            </div>
            <table className="w-full">
              <thead><tr style={{ borderBottom: '1px solid #1a1a2e' }}>
                {['Company','Plan','Users','Convos/mo','Revenue','Since','Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider" style={{ color: '#8888aa' }}>{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {companies.map((c, i) => (
                  <tr key={c.name} style={{ borderBottom: i < companies.length - 1 ? '1px solid #1a1a2e' : 'none' }}>
                    <td className="px-4 py-3 text-sm font-semibold text-white">{c.name}</td>
                    <td className="px-4 py-3"><span className="text-xs font-medium" style={{ color: planColor[c.plan] }}>{c.plan}</span></td>
                    <td className="px-4 py-3 text-sm text-white">{c.users}</td>
                    <td className="px-4 py-3 text-sm text-white">{c.convos.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm font-semibold" style={{ color: '#00ff88' }}>{c.revenue}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: '#8888aa' }}>{c.created}</td>
                    <td className="px-4 py-3">
                      <button className="text-xs px-3 py-1 rounded-lg" style={{ background: 'rgba(0,102,255,0.1)', color: '#0066ff', border: '1px solid rgba(0,102,255,0.2)', cursor: 'pointer' }}>Manage</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* System Tab */}
        {activeTab === 'System' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-xl p-6" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
              <h3 className="text-base font-semibold text-white mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Service Health</h3>
              <div className="space-y-3">
                {systemServices.map(s => (
                  <div key={s.name} className="flex items-center justify-between p-3 rounded-xl"
                    style={{ background: '#0f0f1a', border: '1px solid #1a1a2e' }}>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full" style={{ background: s.color, boxShadow: `0 0 6px ${s.color}` }} />
                      <span className="text-sm text-white">{s.name}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-mono" style={{ color: '#8888aa' }}>{s.latency}</span>
                      <span className="text-xs font-medium" style={{ color: s.color }}>{s.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl p-6" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
                <h3 className="text-base font-semibold text-white mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>AI Usage Statistics</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Daily API Calls', value: '12,847' },
                    { label: 'Cache Hit Rate',  value: '78.4%'  },
                    { label: 'Avg Latency',     value: '320ms'  },
                    { label: 'Model',           value: 'GPT-4T' },
                  ].map(s => (
                    <div key={s.label} className="p-3 rounded-xl" style={{ background: '#0f0f1a', border: '1px solid #1a1a2e' }}>
                      <div className="text-xs mb-1" style={{ color: '#8888aa' }}>{s.label}</div>
                      <div className="text-lg font-bold text-white">{s.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl p-6" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
                <h3 className="text-base font-semibold text-white mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Environment</h3>
                <div className="space-y-2">
                  {['DATABASE_URL','OPENAI_API_KEY','TWILIO_ACCOUNT_SID','STRIPE_SECRET_KEY','NEXTAUTH_SECRET','ELEVENLABS_API_KEY'].map(key => (
                    <div key={key} className="flex items-center justify-between py-2" style={{ borderBottom: '1px solid #1a1a2e' }}>
                      <span className="text-xs font-mono" style={{ color: '#8888aa' }}>{key}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: 'rgba(0,255,136,0.1)', color: '#00ff88' }}>Set</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Logs Tab */}
        {activeTab === 'Logs' && (
          <div className="rounded-xl overflow-hidden" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
            <div className="p-4 flex items-center gap-4" style={{ borderBottom: '1px solid #1a1a2e' }}>
              <h3 className="text-base font-semibold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>System Logs</h3>
              <div className="flex gap-1 p-1 rounded-lg ml-auto" style={{ background: '#0f0f1a', border: '1px solid #1a1a2e' }}>
                {['All','INFO','WARN','ERROR'].map(l => (
                  <button key={l} onClick={() => setLogFilter(l)}
                    className="px-3 py-1 rounded-md text-xs font-medium transition-all"
                    style={{ background: logFilter === l ? (l === 'ERROR' ? '#ff4466' : l === 'WARN' ? '#ffaa00' : '#0066ff') : 'transparent', color: logFilter === l ? '#fff' : '#8888aa', border: 'none', cursor: 'pointer' }}>
                    {l}
                  </button>
                ))}
              </div>
            </div>
            <div className="p-4 space-y-1.5 font-mono text-xs" style={{ background: '#060609' }}>
              {filteredLogs.map((log, i) => (
                <div key={i} className="flex items-start gap-4 py-1.5 px-3 rounded-lg"
                  style={{ background: log.level === 'ERROR' ? 'rgba(255,68,102,0.05)' : 'transparent' }}>
                  <span style={{ color: '#8888aa', flexShrink: 0 }}>{log.time}</span>
                  <span className="font-bold px-1.5 py-0.5 rounded text-xs flex-shrink-0"
                    style={{ background: `${logColors[log.level]}22`, color: logColors[log.level] }}>{log.level}</span>
                  <span style={{ color: '#ccccdd' }}>{log.msg}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
