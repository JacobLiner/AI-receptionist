'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

const leads = [
  { id: 1, name: 'Sarah Johnson',   company: 'TechStart Inc',      email: 'sarah@techstart.io',   phone: '+1 (555) 201-3847', source: 'Chat',    status: 'QUALIFIED', score: 87, value: '$12,500', lastContact: 'Today, 2:14 PM'    },
  { id: 2, name: 'Michael Chen',    company: 'GlobalVentures LLC', email: 'mchen@gventures.com',  phone: '+1 (555) 902-1234', source: 'Phone',   status: 'SCHEDULED', score: 94, value: '$28,000', lastContact: 'Today, 11:30 AM'   },
  { id: 3, name: 'Amanda Torres',   company: 'Bloom Boutique',     email: 'atorres@bloom.co',     phone: '+1 (555) 432-7890', source: 'Website', status: 'NEW',       score: 62, value: '$4,200',  lastContact: 'Yesterday'         },
  { id: 4, name: 'David Williams',  company: 'Apex Consulting',    email: 'dwilliams@apex.com',   phone: '+1 (555) 677-2341', source: 'Email',   status: 'CONTACTED', score: 71, value: '$9,800',  lastContact: '2 days ago'        },
  { id: 5, name: 'Jessica Park',    company: 'Sunrise Realty',     email: 'jpark@sunrise.re',     phone: '+1 (555) 344-5678', source: 'Chat',    status: 'QUALIFIED', score: 83, value: '$6,500',  lastContact: 'Today, 9:45 AM'    },
  { id: 6, name: 'Robert Martinez', company: 'CloudBridge Co',     email: 'rmartinez@cloud.io',   phone: '+1 (555) 789-0123', source: 'Phone',   status: 'CLOSED',    score: 96, value: '$45,000', lastContact: '1 week ago'        },
  { id: 7, name: 'Lisa Thompson',   company: 'FreshFit Studio',    email: 'lthompson@freshfit.co',phone: '+1 (555) 234-5678', source: 'Chat',    status: 'NEW',       score: 55, value: '$2,100',  lastContact: '3 days ago'        },
  { id: 8, name: 'James Rodriguez', company: 'Nexus Media Group',  email: 'jrodriguez@nexus.com', phone: '+1 (555) 890-2345', source: 'Website', status: 'SCHEDULED', score: 91, value: '$18,700', lastContact: 'Yesterday'         },
  { id: 9, name: 'Emily Davis',     company: 'DataPulse Analytics',email: 'edavis@datapulse.ai',  phone: '+1 (555) 345-6789', source: 'Email',   status: 'QUALIFIED', score: 78, value: '$15,300', lastContact: 'Today, 1:00 PM'    },
  { id: 10, name: 'Kevin Brown',    company: 'Skyline Properties', email: 'kbrown@skyline.re',    phone: '+1 (555) 456-7890', source: 'Phone',   status: 'CONTACTED', score: 67, value: '$7,600',  lastContact: '4 days ago'        },
  { id: 11, name: 'Maria Nguyen',   company: 'EcoThread Apparel',  email: 'mnguyen@ecothread.co', phone: '+1 (555) 567-8901', source: 'Chat',    status: 'NEW',       score: 48, value: '$1,800',  lastContact: '5 days ago'        },
  { id: 12, name: 'Chris Anderson', company: 'PeakOps Solutions',  email: 'canderson@peakops.com',phone: '+1 (555) 678-9012', source: 'Website', status: 'CLOSED',    score: 99, value: '$72,000', lastContact: '2 weeks ago'       },
];

const statusConfig: Record<string, { bg: string; color: string }> = {
  NEW:       { bg: 'rgba(0,102,255,0.15)',  color: '#4488ff' },
  QUALIFIED: { bg: 'rgba(0,255,136,0.15)',  color: '#00ff88' },
  CONTACTED: { bg: 'rgba(255,170,0,0.15)',  color: '#ffaa00' },
  SCHEDULED: { bg: 'rgba(170,0,255,0.15)',  color: '#cc44ff' },
  CLOSED:    { bg: 'rgba(0,200,100,0.15)',  color: '#00cc66' },
  LOST:      { bg: 'rgba(255,68,102,0.15)', color: '#ff4466' },
};

function ScoreBadge({ score }: { score: number }) {
  const color = score >= 80 ? '#00ff88' : score >= 60 ? '#ffaa00' : '#ff4466';
  return (
    <span className="font-bold text-sm" style={{ color }}>{score}</span>
  );
}

function StatusBadge({ status }: { status: string }) {
  const cfg = statusConfig[status] ?? { bg: 'rgba(136,136,170,0.15)', color: '#8888aa' };
  return (
    <span className="px-2 py-0.5 rounded-full text-xs font-medium" style={{ background: cfg.bg, color: cfg.color }}>
      {status.charAt(0) + status.slice(1).toLowerCase()}
    </span>
  );
}

export default function CRMPage() {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [selectedLead, setSelectedLead] = useState<typeof leads[0] | null>(null);

  const filtered = leads.filter((l) => {
    const matchSearch = !search || l.name.toLowerCase().includes(search.toLowerCase()) || l.company.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'ALL' || l.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const stats = {
    total: leads.length,
    new: leads.filter(l => l.status === 'NEW').length,
    qualified: leads.filter(l => l.status === 'QUALIFIED').length,
    scheduled: leads.filter(l => l.status === 'SCHEDULED').length,
    closed: leads.filter(l => l.status === 'CLOSED').length,
  };

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>CRM</h1>
            <p className="text-sm mt-1" style={{ color: '#8888aa' }}>Customer relationship management & lead tracking</p>
          </div>
          <button className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-black"
            style={{ background: 'linear-gradient(135deg,#00ff88,#00cc66)', boxShadow: '0 0 20px rgba(0,255,136,0.3)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Add Lead
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-5 gap-4">
          {[
            { label: 'Total',     value: stats.total,     color: '#8888aa' },
            { label: 'New',       value: stats.new,       color: '#4488ff' },
            { label: 'Qualified', value: stats.qualified, color: '#00ff88' },
            { label: 'Scheduled', value: stats.scheduled, color: '#cc44ff' },
            { label: 'Closed',    value: stats.closed,    color: '#00cc66' },
          ].map((s) => (
            <div key={s.label} className="rounded-xl p-4 text-center"
              style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
              <div className="text-2xl font-bold" style={{ color: s.color, fontFamily: 'var(--font-space-grotesk)' }}>{s.value}</div>
              <div className="text-xs mt-1" style={{ color: '#8888aa' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Filters + Table */}
        <div className="rounded-xl overflow-hidden" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
          <div className="p-4 flex items-center gap-4" style={{ borderBottom: '1px solid #1a1a2e' }}>
            <div className="flex-1 flex items-center gap-2 rounded-lg px-3 py-2"
              style={{ background: '#0f0f1a', border: '1px solid #1a1a2e', maxWidth: '320px' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8888aa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="text" placeholder="Search leads..." value={search} onChange={e => setSearch(e.target.value)}
                className="bg-transparent text-sm outline-none flex-1 text-white" style={{ caretColor: '#0066ff' }} />
            </div>
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
              className="rounded-lg px-3 py-2 text-sm outline-none"
              style={{ background: '#0f0f1a', border: '1px solid #1a1a2e', color: '#ffffff', cursor: 'pointer' }}>
              <option value="ALL">All Status</option>
              {['NEW','QUALIFIED','CONTACTED','SCHEDULED','CLOSED','LOST'].map(s => (
                <option key={s} value={s}>{s.charAt(0) + s.slice(1).toLowerCase()}</option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '1px solid #1a1a2e' }}>
                  {['Name','Company','Email','Source','Status','Score','Value','Last Contact',''].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider"
                      style={{ color: '#8888aa' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((lead, i) => (
                  <tr key={lead.id} onClick={() => setSelectedLead(lead)}
                    className="transition-all cursor-pointer"
                    style={{
                      borderBottom: '1px solid #1a1a2e',
                      background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(0,102,255,0.05)')}
                    onMouseLeave={e => (e.currentTarget.style.background = i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)')}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-black flex-shrink-0"
                          style={{ background: 'linear-gradient(135deg,#0066ff,#00ff88)' }}>
                          {lead.name.split(' ').map(n=>n[0]).join('').slice(0,2)}
                        </div>
                        <span className="text-sm font-medium text-white">{lead.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm" style={{ color: '#8888aa' }}>{lead.company}</td>
                    <td className="px-4 py-3 text-sm" style={{ color: '#8888aa' }}>{lead.email}</td>
                    <td className="px-4 py-3">
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: '#0f0f1a', color: '#8888aa', border: '1px solid #1a1a2e' }}>{lead.source}</span>
                    </td>
                    <td className="px-4 py-3"><StatusBadge status={lead.status} /></td>
                    <td className="px-4 py-3"><ScoreBadge score={lead.score} /></td>
                    <td className="px-4 py-3 text-sm font-medium" style={{ color: '#00ff88' }}>{lead.value}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: '#8888aa' }}>{lead.lastContact}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button className="p-1 rounded transition-colors" title="Edit"
                          style={{ color: '#8888aa', background: 'transparent' }}
                          onMouseEnter={e => (e.currentTarget.style.color = '#0066ff')}
                          onMouseLeave={e => (e.currentTarget.style.color = '#8888aa')}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                        </button>
                        <button className="p-1 rounded transition-colors" title="Delete"
                          style={{ color: '#8888aa', background: 'transparent' }}
                          onMouseEnter={e => (e.currentTarget.style.color = '#ff4466')}
                          onMouseLeave={e => (e.currentTarget.style.color = '#8888aa')}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Lead Detail Sidebar */}
        {selectedLead && (
          <div className="fixed inset-0 z-50 flex" onClick={() => setSelectedLead(null)}>
            <div className="flex-1 bg-black/50" />
            <div className="w-96 overflow-y-auto" style={{ background: '#0a0a0f', borderLeft: '1px solid #1a1a2e' }}
              onClick={e => e.stopPropagation()}>
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Lead Details</h2>
                  <button onClick={() => setSelectedLead(null)} style={{ color: '#8888aa', background: 'none', border: 'none', cursor: 'pointer' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                  </button>
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold text-black"
                    style={{ background: 'linear-gradient(135deg,#0066ff,#00ff88)' }}>
                    {selectedLead.name.split(' ').map(n=>n[0]).join('').slice(0,2)}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-lg">{selectedLead.name}</div>
                    <div style={{ color: '#8888aa' }} className="text-sm">{selectedLead.company}</div>
                    <div className="mt-1"><StatusBadge status={selectedLead.status} /></div>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  {[
                    { label: 'Email', value: selectedLead.email },
                    { label: 'Phone', value: selectedLead.phone },
                    { label: 'Source', value: selectedLead.source },
                    { label: 'Lead Score', value: `${selectedLead.score}/100` },
                    { label: 'Est. Value', value: selectedLead.value },
                    { label: 'Last Contact', value: selectedLead.lastContact },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between text-sm py-2" style={{ borderBottom: '1px solid #1a1a2e' }}>
                      <span style={{ color: '#8888aa' }}>{label}</span>
                      <span className="text-white font-medium">{value}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  <button className="w-full py-2.5 rounded-lg text-sm font-semibold text-black"
                    style={{ background: 'linear-gradient(135deg,#00ff88,#00cc66)' }}>
                    Book Appointment
                  </button>
                  <button className="w-full py-2.5 rounded-lg text-sm font-semibold text-white"
                    style={{ background: 'linear-gradient(135deg,#0066ff,#0044cc)' }}>
                    Start Conversation
                  </button>
                  <button className="w-full py-2.5 rounded-lg text-sm font-medium"
                    style={{ background: 'transparent', border: '1px solid #1a1a2e', color: '#8888aa' }}>
                    Send Email
                  </button>
                </div>

                <div className="mt-6">
                  <div className="text-sm font-medium text-white mb-3">Notes</div>
                  <textarea rows={4} placeholder="Add notes about this lead..."
                    className="w-full rounded-lg p-3 text-sm resize-none outline-none"
                    style={{ background: '#0f0f1a', border: '1px solid #1a1a2e', color: '#ffffff', caretColor: '#0066ff' }} />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
