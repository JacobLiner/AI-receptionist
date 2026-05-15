'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

type ViewMode = 'month' | 'week' | 'day';
type ApptStatus = 'Confirmed' | 'Pending' | 'Cancelled' | 'Completed';

interface Appointment {
  id: number;
  date: string;
  time: string;
  name: string;
  company: string;
  type: string;
  status: ApptStatus;
  duration: string;
  notes: string;
}

const appointments: Appointment[] = [
  { id: 1, date: 'Nov 15, 2024', time: '2:00 PM',  name: 'Michael Chen',    company: 'GlobalVentures',  type: 'Sales Consultation',   status: 'Confirmed',  duration: '60 min', notes: 'Enterprise website project discussion' },
  { id: 2, date: 'Nov 15, 2024', time: '4:30 PM',  name: 'Sarah Johnson',   company: 'TechStart Inc',   type: 'Discovery Call',       status: 'Confirmed',  duration: '30 min', notes: 'Web app requirements gathering' },
  { id: 3, date: 'Nov 18, 2024', time: '10:00 AM', name: 'Emily Davis',     company: 'DataPulse AI',    type: 'AI Consultation',      status: 'Pending',    duration: '45 min', notes: 'AI integration for existing platform' },
  { id: 4, date: 'Nov 19, 2024', time: '1:00 PM',  name: 'James Rodriguez', company: 'Nexus Media',     type: 'Product Demo',         status: 'Confirmed',  duration: '60 min', notes: 'Platform demo and pricing overview' },
  { id: 5, date: 'Nov 21, 2024', time: '3:00 PM',  name: 'Lisa Thompson',   company: 'FreshFit Studio', type: 'Strategy Session',     status: 'Pending',    duration: '90 min', notes: 'Full digital transformation plan' },
  { id: 6, date: 'Nov 22, 2024', time: '11:00 AM', name: 'David Williams',  company: 'Apex Consulting', type: 'Follow-up Meeting',    status: 'Confirmed',  duration: '30 min', notes: 'Contract review and next steps' },
];

const statusConfig: Record<ApptStatus, { color: string; bg: string }> = {
  Confirmed: { color: '#00ff88', bg: 'rgba(0,255,136,0.12)' },
  Pending:   { color: '#ffaa00', bg: 'rgba(255,170,0,0.12)' },
  Cancelled: { color: '#ff4466', bg: 'rgba(255,68,102,0.12)' },
  Completed: { color: '#8888aa', bg: 'rgba(136,136,170,0.12)' },
};

const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);
const appointmentDays = new Set([15, 18, 19, 21, 22, 25, 27]);
const today = 15;

export default function AppointmentsPage() {
  const [viewMode, setViewMode] = useState<ViewMode>('month');
  const [selectedDay, setSelectedDay] = useState<number | null>(today);
  const [showBookForm, setShowBookForm] = useState(false);

  const dayAppts = appointments.filter(a => {
    const day = parseInt(a.date.split(' ')[1]);
    return day === selectedDay;
  });

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Appointments</h1>
            <p className="text-sm mt-1" style={{ color: '#8888aa' }}>Manage your consultation calendar</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex gap-1 p-1 rounded-lg" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
              {(['month', 'week', 'day'] as ViewMode[]).map(v => (
                <button key={v} onClick={() => setViewMode(v)}
                  className="px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-all"
                  style={{ background: viewMode === v ? '#0066ff' : 'transparent', color: viewMode === v ? '#fff' : '#8888aa', border: 'none', cursor: 'pointer' }}>
                  {v}
                </button>
              ))}
            </div>
            <button onClick={() => setShowBookForm(true)}
              className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-black"
              style={{ background: 'linear-gradient(135deg,#00ff88,#00cc66)', boxShadow: '0 0 20px rgba(0,255,136,0.3)' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              Schedule
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'This Month',  value: '34',  color: '#0066ff' },
            { label: 'Confirmed',   value: '28',  color: '#00ff88' },
            { label: 'Pending',     value: '4',   color: '#ffaa00' },
            { label: 'Completion Rate', value: '94%', color: '#00ff88' },
          ].map(s => (
            <div key={s.label} className="rounded-xl p-5" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
              <div className="text-xs mb-2" style={{ color: '#8888aa' }}>{s.label}</div>
              <div className="text-2xl font-bold" style={{ color: s.color, fontFamily: 'var(--font-space-grotesk)' }}>{s.value}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Calendar */}
          <div className="lg:col-span-3 rounded-xl p-6" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-base font-semibold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>November 2024</h2>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-lg transition-colors" style={{ background: '#0f0f1a', border: '1px solid #1a1a2e', color: '#8888aa', cursor: 'pointer' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
                </button>
                <button className="p-2 rounded-lg transition-colors" style={{ background: '#0f0f1a', border: '1px solid #1a1a2e', color: '#8888aa', cursor: 'pointer' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
                </button>
              </div>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 mb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                <div key={d} className="text-center text-xs py-2 font-medium" style={{ color: '#8888aa' }}>{d}</div>
              ))}
            </div>

            {/* Calendar grid — November 2024 starts on Friday (index 5) */}
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={`blank-${i}`} className="aspect-square" />
              ))}
              {daysInMonth.map(day => {
                const hasAppt = appointmentDays.has(day);
                const isToday = day === today;
                const isSelected = day === selectedDay;
                return (
                  <button key={day} onClick={() => setSelectedDay(day)}
                    className="aspect-square rounded-xl flex flex-col items-center justify-center gap-1 transition-all text-sm font-medium"
                    style={{
                      background: isSelected ? '#0066ff' : isToday ? 'rgba(0,102,255,0.15)' : 'transparent',
                      color: isSelected ? '#fff' : isToday ? '#0066ff' : '#ffffff',
                      border: isToday && !isSelected ? '1px solid rgba(0,102,255,0.4)' : '1px solid transparent',
                      cursor: 'pointer',
                      boxShadow: isSelected ? '0 0 16px rgba(0,102,255,0.4)' : 'none',
                    }}>
                    {day}
                    {hasAppt && (
                      <div className="flex gap-0.5">
                        <div className="w-1 h-1 rounded-full" style={{ background: isSelected ? 'rgba(255,255,255,0.6)' : '#00ff88' }} />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-4 mt-4 pt-4" style={{ borderTop: '1px solid #1a1a2e' }}>
              <div className="flex items-center gap-2 text-xs" style={{ color: '#8888aa' }}>
                <div className="w-2 h-2 rounded-full" style={{ background: '#0066ff' }} />Today
              </div>
              <div className="flex items-center gap-2 text-xs" style={{ color: '#8888aa' }}>
                <div className="w-2 h-2 rounded-full" style={{ background: '#00ff88' }} />Has appointment
              </div>
            </div>
          </div>

          {/* Appointment List */}
          <div className="lg:col-span-2 space-y-4">
            <div className="rounded-xl p-4" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
              <h2 className="text-base font-semibold text-white mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                {selectedDay ? `Nov ${selectedDay}` : 'Select a date'}
              </h2>

              {dayAppts.length > 0 ? (
                <div className="space-y-3">
                  {dayAppts.map((appt) => {
                    const sc = statusConfig[appt.status];
                    return (
                      <div key={appt.id} className="rounded-xl p-4 relative overflow-hidden"
                        style={{ background: '#0f0f1a', border: '1px solid #1a1a2e' }}>
                        <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl" style={{ background: sc.color }} />
                        <div className="pl-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-white font-semibold text-sm">{appt.name}</span>
                            <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                              style={{ background: sc.bg, color: sc.color }}>{appt.status}</span>
                          </div>
                          <div className="text-xs mb-1" style={{ color: '#8888aa' }}>{appt.company}</div>
                          <div className="flex items-center gap-3 text-xs" style={{ color: '#8888aa' }}>
                            <span className="flex items-center gap-1">
                              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                              {appt.time} · {appt.duration}
                            </span>
                            <span>{appt.type}</span>
                          </div>
                          {appt.notes && (
                            <div className="text-xs mt-2 py-2 px-3 rounded-lg" style={{ background: 'rgba(0,102,255,0.05)', color: '#8888aa' }}>
                              {appt.notes}
                            </div>
                          )}
                          <div className="flex gap-2 mt-3">
                            <button className="flex-1 py-1.5 rounded-lg text-xs font-medium" style={{ background: 'rgba(0,102,255,0.15)', color: '#0066ff', border: '1px solid rgba(0,102,255,0.3)', cursor: 'pointer' }}>Edit</button>
                            <button className="flex-1 py-1.5 rounded-lg text-xs font-medium" style={{ background: 'rgba(255,68,102,0.1)', color: '#ff4466', border: '1px solid rgba(255,68,102,0.2)', cursor: 'pointer' }}>Cancel</button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-4xl mb-3">📅</div>
                  <div className="text-sm" style={{ color: '#8888aa' }}>No appointments on this day</div>
                  <button onClick={() => setShowBookForm(true)} className="mt-3 text-xs font-medium" style={{ color: '#0066ff', background: 'none', border: 'none', cursor: 'pointer' }}>
                    + Schedule one
                  </button>
                </div>
              )}
            </div>

            {/* Upcoming */}
            <div className="rounded-xl p-4" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
              <h3 className="text-sm font-semibold text-white mb-3">Next 7 Days</h3>
              <div className="space-y-2">
                {appointments.slice(0, 4).map(appt => {
                  const sc = statusConfig[appt.status];
                  return (
                    <div key={appt.id} className="flex items-center gap-3 py-2" style={{ borderBottom: '1px solid #1a1a2e' }}>
                      <div className="text-center flex-shrink-0" style={{ width: '36px' }}>
                        <div className="text-xs" style={{ color: '#8888aa' }}>{appt.date.split(' ')[0]}</div>
                        <div className="text-lg font-bold" style={{ color: '#0066ff', fontFamily: 'var(--font-space-grotesk)' }}>{parseInt(appt.date.split(' ')[1])}</div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-white truncate">{appt.name}</div>
                        <div className="text-xs" style={{ color: '#8888aa' }}>{appt.time} · {appt.type}</div>
                      </div>
                      <span className="text-xs px-1.5 py-0.5 rounded-full flex-shrink-0"
                        style={{ background: sc.bg, color: sc.color }}>{appt.status}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Book Modal */}
        {showBookForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setShowBookForm(false)}>
            <div className="absolute inset-0 bg-black/60" />
            <div className="relative w-full max-w-md rounded-2xl p-6 space-y-4"
              style={{ background: '#0a0a0f', border: '1px solid #1a1a2e', zIndex: 1 }}
              onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Schedule Appointment</h2>
                <button onClick={() => setShowBookForm(false)} style={{ background: 'none', border: 'none', color: '#8888aa', cursor: 'pointer' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'First Name', placeholder: 'John', col: 1 },
                  { label: 'Last Name',  placeholder: 'Smith', col: 1 },
                ].map(f => (
                  <div key={f.label} className="space-y-1.5">
                    <label className="text-xs font-medium" style={{ color: '#8888aa' }}>{f.label}</label>
                    <input placeholder={f.placeholder}
                      className="w-full rounded-lg px-3 py-2.5 text-sm text-white outline-none"
                      style={{ background: '#0f0f1a', border: '1px solid #1a1a2e', caretColor: '#0066ff' }} />
                  </div>
                ))}
              </div>
              {[
                { label: 'Email',   placeholder: 'john@company.com', type: 'email' },
                { label: 'Purpose', placeholder: 'Discovery call, Demo, Consultation...', type: 'text' },
              ].map(f => (
                <div key={f.label} className="space-y-1.5">
                  <label className="text-xs font-medium" style={{ color: '#8888aa' }}>{f.label}</label>
                  <input type={f.type} placeholder={f.placeholder}
                    className="w-full rounded-lg px-3 py-2.5 text-sm text-white outline-none"
                    style={{ background: '#0f0f1a', border: '1px solid #1a1a2e', caretColor: '#0066ff' }} />
                </div>
              ))}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium" style={{ color: '#8888aa' }}>Date</label>
                  <input type="date"
                    className="w-full rounded-lg px-3 py-2.5 text-sm text-white outline-none"
                    style={{ background: '#0f0f1a', border: '1px solid #1a1a2e', colorScheme: 'dark' }} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium" style={{ color: '#8888aa' }}>Time</label>
                  <input type="time"
                    className="w-full rounded-lg px-3 py-2.5 text-sm text-white outline-none"
                    style={{ background: '#0f0f1a', border: '1px solid #1a1a2e', colorScheme: 'dark' }} />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium" style={{ color: '#8888aa' }}>Notes (optional)</label>
                <textarea rows={3} placeholder="Any additional details..."
                  className="w-full rounded-lg px-3 py-2.5 text-sm text-white outline-none resize-none"
                  style={{ background: '#0f0f1a', border: '1px solid #1a1a2e', caretColor: '#0066ff' }} />
              </div>
              <button onClick={() => setShowBookForm(false)}
                className="w-full py-3 rounded-xl text-sm font-semibold text-black"
                style={{ background: 'linear-gradient(135deg,#00ff88,#00cc66)', boxShadow: '0 0 20px rgba(0,255,136,0.3)' }}>
                Confirm Appointment
              </button>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
