'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

const plans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 97,
    desc: 'Perfect for small businesses',
    minutes: 500,
    numbers: 1,
    features: ['500 AI minutes/month', '1 phone number', 'Live chat widget', 'Basic CRM', 'Email support', 'API access'],
    current: false,
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 297,
    desc: 'For growing businesses',
    minutes: 2000,
    numbers: 3,
    features: ['2,000 AI minutes/month', '3 phone numbers', 'HubSpot + Salesforce', 'Google Calendar sync', 'Custom AI personality', 'Priority support', 'Advanced analytics', 'Call recordings'],
    current: true,
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 797,
    desc: 'For enterprise operations',
    minutes: -1,
    numbers: 10,
    features: ['Unlimited AI minutes', '10 phone numbers', 'White-label option', 'Salesforce integration', 'Custom voice clone', 'Dedicated account manager', 'SLA guarantee', 'Custom integrations', 'SSO / SAML'],
    current: false,
  },
];

const invoices = [
  { id: 'INV-2024-011', date: 'Nov 1, 2024',  amount: '$297.00', status: 'Paid'    },
  { id: 'INV-2024-010', date: 'Oct 1, 2024',  amount: '$297.00', status: 'Paid'    },
  { id: 'INV-2024-009', date: 'Sep 1, 2024',  amount: '$297.00', status: 'Paid'    },
  { id: 'INV-2024-008', date: 'Aug 1, 2024',  amount: '$297.00', status: 'Paid'    },
  { id: 'INV-2024-007', date: 'Jul 1, 2024',  amount: '$297.00', status: 'Paid'    },
];

const addons = [
  { name: 'Extra AI Minutes',        price: '$0.05/min',  desc: 'Pay per additional minute over limit'    },
  { name: 'Premium Voice Clone',     price: '$49/month',  desc: 'Custom trained voice for your brand'     },
  { name: 'White Label',             price: '$149/month', desc: 'Remove NEXACORP branding completely'     },
  { name: 'Additional Phone Number', price: '$15/month',  desc: 'Add more Twilio numbers to your account' },
];

export default function BillingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const minutesUsed = 1247;
  const minutesLimit = 2000;
  const pct = Math.round((minutesUsed / minutesLimit) * 100);

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Billing & Subscription</h1>
          <p className="text-sm mt-1" style={{ color: '#8888aa' }}>Manage your plan, usage, and payment methods</p>
        </div>

        {/* Current Plan Card */}
        <div className="rounded-2xl p-6 relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg,rgba(0,102,255,0.12),rgba(0,255,136,0.05))',
            border: '1px solid rgba(0,102,255,0.3)',
          }}>
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-5"
            style={{ background: 'radial-gradient(circle,#0066ff 0%,transparent 70%)', transform: 'translate(30%,-30%)' }} />

          <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-semibold px-3 py-1 rounded-full"
                  style={{ background: 'rgba(0,255,136,0.2)', color: '#00ff88', border: '1px solid rgba(0,255,136,0.3)' }}>
                  CURRENT PLAN
                </span>
                <span className="text-xs font-semibold px-3 py-1 rounded-full"
                  style={{ background: 'rgba(0,102,255,0.2)', color: '#0066ff', border: '1px solid rgba(0,102,255,0.3)' }}>
                  PROFESSIONAL
                </span>
              </div>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-4xl font-bold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>$297</span>
                <span style={{ color: '#8888aa' }}>/month</span>
              </div>
              <div className="text-sm mb-4" style={{ color: '#8888aa' }}>
                Renews on <span className="text-white font-medium">December 1, 2024</span>
              </div>
              <div className="flex gap-3">
                <button className="px-4 py-2 rounded-lg text-sm font-semibold text-black"
                  style={{ background: 'linear-gradient(135deg,#00ff88,#00cc66)' }}>
                  Upgrade Plan
                </button>
                <button className="px-4 py-2 rounded-lg text-sm font-medium"
                  style={{ background: 'rgba(0,102,255,0.15)', color: '#0066ff', border: '1px solid rgba(0,102,255,0.3)', cursor: 'pointer' }}>
                  Manage Billing
                </button>
              </div>
            </div>

            <div>
              <div className="text-sm font-medium text-white mb-3">AI Minutes Usage</div>
              <div className="flex justify-between text-xs mb-2" style={{ color: '#8888aa' }}>
                <span>{minutesUsed.toLocaleString()} used</span>
                <span>{minutesLimit.toLocaleString()} limit</span>
              </div>
              <div className="h-3 rounded-full mb-2" style={{ background: '#1a1a2e' }}>
                <div className="h-3 rounded-full transition-all"
                  style={{
                    width: `${pct}%`,
                    background: pct > 80 ? 'linear-gradient(90deg,#ffaa00,#ff6600)' : 'linear-gradient(90deg,#0066ff,#00ff88)',
                    boxShadow: pct > 80 ? '0 0 12px rgba(255,170,0,0.4)' : '0 0 12px rgba(0,102,255,0.3)',
                  }} />
              </div>
              <div className="text-xs mb-4" style={{ color: '#8888aa' }}>{pct}% used this cycle</div>
              <div className="space-y-2">
                {[
                  { label: 'Chat',  val: 623, color: '#0066ff' },
                  { label: 'Voice', val: 487, color: '#00ff88' },
                  { label: 'SMS',   val: 137, color: '#ffaa00' },
                ].map(u => (
                  <div key={u.label} className="flex items-center gap-3 text-xs">
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: u.color }} />
                    <span style={{ color: '#8888aa' }}>{u.label}</span>
                    <span className="ml-auto text-white font-medium">{u.val} min</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Plans */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Plans</h2>
            <div className="flex items-center gap-3 p-1 rounded-lg" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
              {(['monthly', 'annual'] as const).map(c => (
                <button key={c} onClick={() => setBillingCycle(c)}
                  className="px-4 py-1.5 rounded-md text-xs font-medium capitalize transition-all"
                  style={{ background: billingCycle === c ? '#0066ff' : 'transparent', color: billingCycle === c ? '#fff' : '#8888aa', border: 'none', cursor: 'pointer' }}>
                  {c} {c === 'annual' && <span style={{ color: billingCycle === 'annual' ? '#00ff88' : '#00ff88' }}>-20%</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {plans.map((plan) => (
              <div key={plan.id} className="rounded-2xl p-6 relative"
                style={{
                  background: plan.current ? 'rgba(0,102,255,0.08)' : '#0a0a0f',
                  border: plan.current ? '1px solid rgba(0,102,255,0.4)' : '1px solid #1a1a2e',
                  boxShadow: plan.current ? '0 0 40px rgba(0,102,255,0.15)' : 'none',
                }}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap"
                      style={{ background: 'linear-gradient(135deg,#0066ff,#0044cc)', color: '#fff' }}>
                      MOST POPULAR
                    </span>
                  </div>
                )}

                <div className="mb-4">
                  <div className="text-sm font-medium mb-1" style={{ color: '#8888aa' }}>{plan.name}</div>
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-3xl font-bold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                      ${billingCycle === 'annual' ? Math.round(plan.price * 0.8) : plan.price}
                    </span>
                    <span className="text-sm" style={{ color: '#8888aa' }}>/mo</span>
                  </div>
                  <div className="text-xs" style={{ color: '#8888aa' }}>{plan.desc}</div>
                </div>

                <div className="space-y-2 mb-6">
                  {plan.features.map(f => (
                    <div key={f} className="flex items-center gap-2 text-sm">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00ff88" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                      <span style={{ color: '#ccccdd' }}>{f}</span>
                    </div>
                  ))}
                </div>

                {plan.current ? (
                  <div className="w-full py-2.5 rounded-xl text-sm font-medium text-center"
                    style={{ background: 'rgba(0,102,255,0.1)', color: '#0066ff', border: '1px solid rgba(0,102,255,0.3)' }}>
                    Current Plan
                  </div>
                ) : (
                  <button className="w-full py-2.5 rounded-xl text-sm font-semibold transition-all"
                    style={{
                      background: plan.id === 'enterprise' ? 'linear-gradient(135deg,#00ff88,#00cc66)' : 'transparent',
                      color: plan.id === 'enterprise' ? '#000' : '#8888aa',
                      border: plan.id === 'enterprise' ? 'none' : '1px solid #1a1a2e',
                      cursor: 'pointer',
                    }}>
                    {plan.id === 'enterprise' ? 'Upgrade' : 'Downgrade'}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Invoice History + Payment Method */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-xl overflow-hidden" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
            <div className="p-4 flex items-center justify-between" style={{ borderBottom: '1px solid #1a1a2e' }}>
              <h2 className="text-base font-semibold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Invoice History</h2>
              <button className="text-xs" style={{ color: '#0066ff', background: 'none', border: 'none', cursor: 'pointer' }}>View All</button>
            </div>
            <table className="w-full">
              <thead><tr style={{ borderBottom: '1px solid #1a1a2e' }}>
                {['Invoice', 'Date', 'Amount', 'Status', ''].map(h => (
                  <th key={h} className="text-left px-4 py-2 text-xs font-medium uppercase tracking-wider" style={{ color: '#8888aa' }}>{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {invoices.map((inv, i) => (
                  <tr key={inv.id} style={{ borderBottom: i < invoices.length - 1 ? '1px solid #1a1a2e' : 'none' }}>
                    <td className="px-4 py-3 text-sm font-mono" style={{ color: '#8888aa' }}>{inv.id}</td>
                    <td className="px-4 py-3 text-sm text-white">{inv.date}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-white">{inv.amount}</td>
                    <td className="px-4 py-3">
                      <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                        style={{ background: 'rgba(0,255,136,0.12)', color: '#00ff88' }}>{inv.status}</span>
                    </td>
                    <td className="px-4 py-3">
                      <button className="p-1.5 rounded" title="Download"
                        style={{ background: 'rgba(0,102,255,0.1)', border: '1px solid rgba(0,102,255,0.2)', cursor: 'pointer', color: '#0066ff' }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-4">
            {/* Payment Method */}
            <div className="rounded-xl p-5" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
              <h2 className="text-base font-semibold text-white mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Payment Method</h2>
              <div className="flex items-center gap-4 p-4 rounded-xl mb-4"
                style={{ background: '#0f0f1a', border: '1px solid #1a1a2e' }}>
                <div className="w-12 h-8 rounded-md flex items-center justify-center text-xs font-bold"
                  style={{ background: '#1434cb', color: '#fff' }}>VISA</div>
                <div>
                  <div className="text-sm font-medium text-white">Visa ending in 4242</div>
                  <div className="text-xs" style={{ color: '#8888aa' }}>Expires 12/26</div>
                </div>
                <div className="ml-auto">
                  <div className="w-2 h-2 rounded-full" style={{ background: '#00ff88', boxShadow: '0 0 6px #00ff88' }} />
                </div>
              </div>
              <button className="w-full py-2.5 rounded-lg text-sm font-medium"
                style={{ background: 'transparent', border: '1px solid #1a1a2e', color: '#8888aa', cursor: 'pointer' }}>
                Update Payment Method
              </button>
            </div>

            {/* Add-ons */}
            <div className="rounded-xl p-5" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
              <h2 className="text-base font-semibold text-white mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Add-ons</h2>
              <div className="space-y-3">
                {addons.map(a => (
                  <div key={a.name} className="flex items-center justify-between p-3 rounded-xl"
                    style={{ background: '#0f0f1a', border: '1px solid #1a1a2e' }}>
                    <div>
                      <div className="text-sm font-medium text-white">{a.name}</div>
                      <div className="text-xs mt-0.5" style={{ color: '#8888aa' }}>{a.desc}</div>
                    </div>
                    <div className="text-right ml-4">
                      <div className="text-sm font-semibold" style={{ color: '#0066ff' }}>{a.price}</div>
                      <button className="text-xs mt-1" style={{ color: '#00ff88', background: 'none', border: 'none', cursor: 'pointer' }}>Add</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
