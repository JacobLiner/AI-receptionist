'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

// --- Types ---
interface ToggleState {
  chat: boolean;
  voice: boolean;
  sms: boolean;
  email: boolean;
}

interface ActivityItem {
  id: number;
  time: string;
  text: string;
  type: 'lead' | 'call' | 'appointment' | 'chat' | 'transfer';
}

interface Lead {
  id: number;
  name: string;
  company: string;
  source: string;
  status: 'New' | 'Qualified' | 'Contacted' | 'Scheduled';
  score: number;
  date: string;
}

interface Call {
  id: number;
  name: string;
  duration: string;
  status: 'completed' | 'missed' | 'transferred';
  time: string;
}

interface Appointment {
  id: number;
  name: string;
  time: string;
  purpose: string;
}

// --- Static Data ---
const activityItems: ActivityItem[] = [
  { id: 1, time: '2 min ago',  text: 'New lead: Sarah Johnson — Website Inquiry',         type: 'lead'        },
  { id: 2, time: '5 min ago',  text: 'Call completed: 4:32 duration — IT Support',         type: 'call'        },
  { id: 3, time: '8 min ago',  text: 'Appointment booked: John Smith — Nov 15 2:00 PM',    type: 'appointment' },
  { id: 4, time: '12 min ago', text: 'Chat resolved: FAQ — Pricing question',               type: 'chat'        },
  { id: 5, time: '15 min ago', text: 'New lead: TechCorp Inc — Sales Inquiry',              type: 'lead'        },
  { id: 6, time: '18 min ago', text: 'Call transferred to human agent',                     type: 'transfer'    },
];

const chartData = [
  { day: 'Mon', value: 182, height: 55 },
  { day: 'Tue', value: 214, height: 65 },
  { day: 'Wed', value: 196, height: 59 },
  { day: 'Thu', value: 231, height: 70 },
  { day: 'Fri', value: 247, height: 75 },
  { day: 'Sat', value: 138, height: 42 },
  { day: 'Sun', value: 104, height: 32 },
];

const leads: Lead[] = [
  { id: 1, name: 'Sarah Johnson',   company: 'Apex Solutions',     source: 'Website',   status: 'New',       score: 92, date: 'Nov 15, 2024' },
  { id: 2, name: 'Marcus Reid',     company: 'TechCorp Inc',       source: 'LinkedIn',  status: 'Qualified', score: 85, date: 'Nov 14, 2024' },
  { id: 3, name: 'Elena Vasquez',   company: 'BluePeak Ltd',       source: 'Referral',  status: 'Contacted', score: 74, date: 'Nov 14, 2024' },
  { id: 4, name: 'David Park',      company: 'Momentum Capital',   source: 'Cold Call', status: 'Scheduled', score: 88, date: 'Nov 13, 2024' },
  { id: 5, name: 'Priya Mehta',     company: 'Greenfield Systems', source: 'Website',   status: 'New',       score: 57, date: 'Nov 13, 2024' },
  { id: 6, name: 'James O\'Brien',  company: 'Delta Ventures',     source: 'Event',     status: 'Qualified', score: 79, date: 'Nov 12, 2024' },
];

const recentCalls: Call[] = [
  { id: 1, name: 'Alice Monroe',   duration: '5:14', status: 'completed',  time: '10 min ago' },
  { id: 2, name: 'Unknown Caller', duration: '0:08', status: 'missed',     time: '22 min ago' },
  { id: 3, name: 'TechCorp Inc',   duration: '3:47', status: 'transferred', time: '41 min ago' },
  { id: 4, name: 'Ryan Nguyen',    duration: '7:02', status: 'completed',  time: '1 hr ago'   },
];

const upcomingAppointments: Appointment[] = [
  { id: 1, name: 'John Smith',    time: 'Today, 2:00 PM',   purpose: 'Product Demo'        },
  { id: 2, name: 'Laura Chen',    time: 'Today, 4:30 PM',   purpose: 'Onboarding Call'     },
  { id: 3, name: 'TechCorp Inc',  time: 'Tomorrow, 10:00 AM', purpose: 'Contract Review'   },
];

// --- Helper components ---
function StatCard({
  label,
  value,
  change,
  positive,
  pulse,
}: {
  label: string;
  value: string | number;
  change?: string;
  positive?: boolean;
  pulse?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 flex flex-col gap-3 hover:border-blue-500/40 transition-colors duration-300">
      <span className="text-xs font-semibold tracking-widest text-gray-400 uppercase">{label}</span>
      <div className="flex items-center gap-3">
        {pulse && (
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
          </span>
        )}
        <span className="text-4xl font-bold text-white tracking-tight">{value}</span>
      </div>
      {change && (
        <span className={`text-sm font-medium flex items-center gap-1 ${positive ? 'text-green-400' : 'text-red-400'}`}>
          {positive ? '▲' : '▼'} {change}
        </span>
      )}
    </div>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-gray-300">{label}</span>
      <button
        onClick={onChange}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 focus:outline-none ${
          checked ? 'bg-green-500' : 'bg-gray-600'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-md transition-transform duration-300 ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}

function StatusBadge({ status }: { status: Lead['status'] }) {
  const map: Record<Lead['status'], string> = {
    New:       'bg-blue-500/20 text-blue-400 border-blue-500/40',
    Qualified: 'bg-green-500/20 text-green-400 border-green-500/40',
    Contacted: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40',
    Scheduled: 'bg-purple-500/20 text-purple-400 border-purple-500/40',
  };
  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold border ${map[status]}`}>
      {status}
    </span>
  );
}

function CallStatusBadge({ status }: { status: Call['status'] }) {
  const map: Record<Call['status'], string> = {
    completed:  'text-green-400',
    missed:     'text-red-400',
    transferred:'text-yellow-400',
  };
  const label: Record<Call['status'], string> = {
    completed:  'Completed',
    missed:     'Missed',
    transferred:'Transferred',
  };
  return <span className={`text-xs font-semibold ${map[status]}`}>{label[status]}</span>;
}

function ActivityBorder({ type }: { type: ActivityItem['type'] }) {
  const colors: Record<ActivityItem['type'], string> = {
    lead:        'bg-green-500',
    call:        'bg-blue-500',
    appointment: 'bg-yellow-400',
    chat:        'bg-blue-400',
    transfer:    'bg-orange-400',
  };
  return <div className={`w-1 self-stretch rounded-full flex-shrink-0 ${colors[type]}`} />;
}

// --- Main Page ---
export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);
  const [toggles, setToggles] = useState<ToggleState>({ chat: true, voice: true, sms: true, email: true });

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggle = (key: keyof ToggleState) =>
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <DashboardLayout>
      {/* Page container */}
      <div
        className="min-h-screen text-white"
        style={{ background: 'linear-gradient(135deg, #000000 0%, #0a0a0f 60%, #00061a 100%)' }}
      >
        {/* ── Top bar ─────────────────────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-6 pt-8 pb-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              <span className="text-white">NEXA</span>
              <span style={{ color: '#0066ff' }}>CORP</span>
              <span className="ml-3 text-base font-medium text-gray-400">Dashboard</span>
            </h1>
            <p className="text-sm text-gray-500 mt-1">Thursday, November 15, 2024 · Live data</p>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap gap-3">
            <button
              style={{ background: '#0066ff' }}
              className="px-4 py-2 rounded-xl text-sm font-semibold text-white hover:opacity-90 transition shadow-lg shadow-blue-900/40"
            >
              + Start New Chat
            </button>
            <button className="px-4 py-2 rounded-xl text-sm font-semibold text-white border border-white/10 bg-white/5 hover:bg-white/10 transition backdrop-blur-md">
              📞 Schedule Call
            </button>
            <button className="px-4 py-2 rounded-xl text-sm font-semibold text-white border border-white/10 bg-white/5 hover:bg-white/10 transition backdrop-blur-md">
              📊 View Analytics
            </button>
          </div>
        </div>

        <div className="px-6 pb-10 flex flex-col gap-6">

          {/* ── 1. Stats Row ──────────────────────────────────────────────── */}
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
            <StatCard label="Total Conversations Today" value={247} change="+18% vs yesterday" positive />
            <StatCard label="Active Calls" value={3} pulse />
            <StatCard label="Leads Captured" value={89} change="+23% vs yesterday" positive />
            <StatCard label="Appointments Booked" value={34} change="+12% vs yesterday" positive />
          </div>

          {/* ── 2 + 3. Activity & AI Status ───────────────────────────────── */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

            {/* Live Activity — 60% */}
            <div className="lg:col-span-3 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
                </span>
                <h2 className="text-lg font-bold tracking-wide">Live Activity</h2>
              </div>

              <div className="flex flex-col gap-3 overflow-y-auto max-h-72 pr-1">
                {activityItems.map((item, i) => (
                  <div
                    key={item.id}
                    className="flex items-stretch gap-3 rounded-xl border border-white/5 bg-white/5 p-3 transition-all duration-500"
                    style={{
                      opacity: mounted ? 1 : 0,
                      transform: mounted ? 'translateY(0)' : 'translateY(12px)',
                      transitionDelay: `${i * 80}ms`,
                    }}
                  >
                    <ActivityBorder type={item.type} />
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm text-white font-medium">{item.text}</span>
                      <span className="text-xs text-gray-500">{item.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Status Panel — 40% */}
            <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 flex flex-col gap-5">
              <h2 className="text-lg font-bold tracking-wide">AI Receptionist Status</h2>

              {/* Online indicator */}
              <div className="flex flex-col items-center gap-2 py-3">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center"
                  style={{
                    background: 'radial-gradient(circle, rgba(0,255,136,0.25) 0%, rgba(0,255,136,0.05) 70%)',
                    boxShadow: '0 0 32px rgba(0,255,136,0.3)',
                    border: '2px solid rgba(0,255,136,0.5)',
                  }}
                >
                  <span className="text-green-400 text-2xl font-black tracking-widest">ON</span>
                </div>
                <span className="text-green-400 font-bold text-xl tracking-widest">ONLINE</span>
                <span className="text-xs text-gray-400">Current mode: <span className="text-white font-semibold">Auto-Pilot</span></span>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 gap-2 text-sm">
                {[
                  { label: 'Conversations today', value: '247' },
                  { label: 'Avg response time', value: '0.8s' },
                  { label: 'Satisfaction score', value: '4.9 / 5' },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-400">{label}</span>
                    <span className="text-white font-semibold">{value}</span>
                  </div>
                ))}
              </div>

              {/* Toggles */}
              <div className="flex flex-col gap-3 pt-1">
                <Toggle label="Chat"  checked={toggles.chat}  onChange={() => toggle('chat')}  />
                <Toggle label="Voice" checked={toggles.voice} onChange={() => toggle('voice')} />
                <Toggle label="SMS"   checked={toggles.sms}   onChange={() => toggle('sms')}   />
                <Toggle label="Email" checked={toggles.email} onChange={() => toggle('email')} />
              </div>
            </div>
          </div>

          {/* ── 4. Conversation Volume Chart ──────────────────────────────── */}
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6">
            <h2 className="text-lg font-bold tracking-wide mb-6">Conversation Volume — Last 7 Days</h2>
            <div className="flex items-end gap-3 h-44">
              {chartData.map((d, i) => {
                const isToday = d.day === 'Fri';
                return (
                  <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
                    <span className="text-xs font-semibold" style={{ color: isToday ? '#00ff88' : '#9ca3af' }}>
                      {d.value}
                    </span>
                    <div className="w-full flex items-end justify-center" style={{ height: '120px' }}>
                      <div
                        className="w-full rounded-t-lg transition-all duration-700"
                        style={{
                          height: mounted ? `${d.height}%` : '0%',
                          transitionDelay: `${i * 60}ms`,
                          background: isToday
                            ? 'linear-gradient(180deg, #00ff88 0%, #00cc6a 100%)'
                            : 'linear-gradient(180deg, #0066ff 0%, #003d99 100%)',
                          boxShadow: isToday
                            ? '0 0 16px rgba(0,255,136,0.35)'
                            : '0 0 12px rgba(0,102,255,0.25)',
                        }}
                      />
                    </div>
                    <span className="text-xs text-gray-500">{d.day}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── 5. Lead Pipeline ──────────────────────────────────────────── */}
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold tracking-wide">Lead Pipeline</h2>
              <a href="#" style={{ color: '#0066ff' }} className="text-sm font-semibold hover:underline">
                View All →
              </a>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-left">
                    {['Name', 'Company', 'Source', 'Status', 'Score', 'Date'].map((h) => (
                      <th key={h} className="pb-3 pr-4 text-xs font-semibold tracking-wider text-gray-400 uppercase">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => (
                    <tr
                      key={lead.id}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors"
                    >
                      <td className="py-3 pr-4 font-medium text-white">{lead.name}</td>
                      <td className="py-3 pr-4 text-gray-300">{lead.company}</td>
                      <td className="py-3 pr-4 text-gray-400">{lead.source}</td>
                      <td className="py-3 pr-4">
                        <StatusBadge status={lead.status} />
                      </td>
                      <td className="py-3 pr-4">
                        <span
                          className="font-bold"
                          style={{
                            color:
                              lead.score >= 80
                                ? '#00ff88'
                                : lead.score >= 60
                                ? '#facc15'
                                : '#f87171',
                          }}
                        >
                          {lead.score}
                        </span>
                      </td>
                      <td className="py-3 pr-4 text-gray-500 text-xs">{lead.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ── 6. Recent Calls + Upcoming Appointments ───────────────────── */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* Recent Calls */}
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6">
              <h2 className="text-lg font-bold tracking-wide mb-5">Recent Calls</h2>
              <div className="flex flex-col gap-3">
                {recentCalls.map((call) => (
                  <div
                    key={call.id}
                    className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 px-4 py-3"
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-semibold text-white">{call.name}</span>
                      <span className="text-xs text-gray-500">{call.time}</span>
                    </div>
                    <div className="flex flex-col items-end gap-0.5">
                      <CallStatusBadge status={call.status} />
                      <span className="text-xs text-gray-400 font-mono">{call.duration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Appointments */}
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6">
              <h2 className="text-lg font-bold tracking-wide mb-5">Upcoming Appointments</h2>
              <div className="flex flex-col gap-3">
                {upcomingAppointments.map((appt) => (
                  <div
                    key={appt.id}
                    className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/5 px-4 py-3"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center text-xl"
                      style={{ background: 'rgba(0,102,255,0.15)', border: '1px solid rgba(0,102,255,0.3)' }}
                    >
                      📅
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-semibold text-white">{appt.name}</span>
                      <span className="text-xs text-gray-400">{appt.purpose}</span>
                      <span className="text-xs font-medium" style={{ color: '#00ff88' }}>{appt.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
          {/* ── End of content ─────────────────────────────────────────────── */}
        </div>
      </div>
    </DashboardLayout>
  );
}
