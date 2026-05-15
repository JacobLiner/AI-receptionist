'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

const tabs = ['AI Personality', 'Voice Config', 'Prompt Editor', 'Integrations', 'Team', 'Notifications'];

const integrations = [
  { name: 'Twilio',           desc: 'Voice & SMS',      status: 'connected', color: '#ff4444' },
  { name: 'Google Calendar',  desc: 'Scheduling',       status: 'connected', color: '#4285f4' },
  { name: 'HubSpot',          desc: 'CRM',              status: 'disconnected', color: '#ff7a59' },
  { name: 'Salesforce',       desc: 'Enterprise CRM',   status: 'disconnected', color: '#0096d6' },
  { name: 'Gmail',            desc: 'Email',            status: 'connected', color: '#ea4335' },
  { name: 'Stripe',           desc: 'Payments',         status: 'connected', color: '#635bff' },
  { name: 'Slack',            desc: 'Team Alerts',      status: 'disconnected', color: '#4a154b' },
  { name: 'Zapier',           desc: 'Automation',       status: 'disconnected', color: '#ff4a00' },
];

function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button onClick={() => onChange(!on)}
      className="relative rounded-full transition-all flex-shrink-0"
      style={{
        width: '44px', height: '24px',
        background: on ? '#0066ff' : '#1a1a2e',
        border: 'none', cursor: 'pointer',
        boxShadow: on ? '0 0 12px rgba(0,102,255,0.4)' : 'none',
      }}>
      <span className="absolute top-1 rounded-full transition-all"
        style={{
          width: '16px', height: '16px',
          background: '#fff',
          left: on ? '24px' : '4px',
        }} />
    </button>
  );
}

const systemPrompt = `You are the AI receptionist for NEXACORP. You are friendly, professional, and highly capable.

Your primary goals are:
1. Greet customers warmly and professionally
2. Understand their needs and qualify them as leads
3. Collect contact information (name, email, phone, company, budget, timeline)
4. Book appointments or consultations when appropriate
5. Answer FAQs about services, pricing, and availability
6. Detect urgency and escalate to human agents when needed

When collecting information, ask questions naturally one at a time.`;

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('AI Personality');
  const [aiName, setAiName] = useState('NEXACORP Assistant');
  const [personality, setPersonality] = useState('Professional');
  const [language, setLanguage] = useState('English (US)');
  const [toneValue, setToneValue] = useState(30);
  const [respLength, setRespLength] = useState<'Short'|'Medium'|'Long'>('Medium');
  const [specs, setSpecs] = useState(['Web Development','IT Support','Sales']);
  const [voiceModel, setVoiceModel] = useState('ElevenLabs');
  const [prompt, setPrompt] = useState(systemPrompt);
  const [integrationStates, setIntegrationStates] = useState<Record<string, boolean>>({
    chat: true, voice: true, sms: true, email: true,
  });

  const toggleSpec = (s: string) =>
    setSpecs(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Settings</h1>
          <p className="text-sm mt-1" style={{ color: '#8888aa' }}>Configure your AI receptionist, integrations, and team</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-xl" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e', width: 'fit-content' }}>
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
              style={{
                background: activeTab === tab ? '#0066ff' : 'transparent',
                color: activeTab === tab ? '#fff' : '#8888aa',
                border: 'none', cursor: 'pointer',
                boxShadow: activeTab === tab ? '0 0 16px rgba(0,102,255,0.3)' : 'none',
              }}>
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {activeTab === 'AI Personality' && (
              <div className="rounded-xl p-6 space-y-6" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
                <h2 className="text-base font-semibold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>AI Personality Configuration</h2>

                <div className="space-y-2">
                  <label className="text-sm font-medium" style={{ color: '#8888aa' }}>AI Display Name</label>
                  <input value={aiName} onChange={e => setAiName(e.target.value)}
                    className="w-full rounded-lg px-4 py-3 text-sm text-white outline-none"
                    style={{ background: '#0f0f1a', border: '1px solid #1a1a2e', caretColor: '#0066ff' }} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium" style={{ color: '#8888aa' }}>Personality Style</label>
                    <select value={personality} onChange={e => setPersonality(e.target.value)}
                      className="w-full rounded-lg px-4 py-3 text-sm text-white outline-none"
                      style={{ background: '#0f0f1a', border: '1px solid #1a1a2e', cursor: 'pointer' }}>
                      {['Professional','Friendly','Formal','Casual','Empathetic'].map(p => <option key={p}>{p}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium" style={{ color: '#8888aa' }}>Language</label>
                    <select value={language} onChange={e => setLanguage(e.target.value)}
                      className="w-full rounded-lg px-4 py-3 text-sm text-white outline-none"
                      style={{ background: '#0f0f1a', border: '1px solid #1a1a2e', cursor: 'pointer' }}>
                      {['English (US)','English (UK)','Spanish','French','German','Portuguese'].map(l => <option key={l}>{l}</option>)}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium" style={{ color: '#8888aa' }}>Response Length</label>
                  <div className="flex gap-2">
                    {(['Short','Medium','Long'] as const).map(r => (
                      <button key={r} onClick={() => setRespLength(r)}
                        className="flex-1 py-2.5 rounded-lg text-sm font-medium transition-all"
                        style={{
                          background: respLength === r ? 'rgba(0,102,255,0.2)' : '#0f0f1a',
                          border: respLength === r ? '1px solid #0066ff' : '1px solid #1a1a2e',
                          color: respLength === r ? '#0066ff' : '#8888aa',
                          cursor: 'pointer',
                        }}>
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium" style={{ color: '#8888aa' }}>
                    Tone: {toneValue < 33 ? 'Professional' : toneValue < 66 ? 'Balanced' : 'Conversational'}
                  </label>
                  <div className="flex items-center gap-4">
                    <span className="text-xs" style={{ color: '#8888aa' }}>Professional</span>
                    <input type="range" min="0" max="100" value={toneValue} onChange={e => setToneValue(+e.target.value)}
                      className="flex-1 accent-blue-500" />
                    <span className="text-xs" style={{ color: '#8888aa' }}>Conversational</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium" style={{ color: '#8888aa' }}>Specializations</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Web Development','IT Support','Sales','Marketing','HR','Finance','Legal','Healthcare'].map(s => (
                      <label key={s} className="flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all"
                        style={{
                          background: specs.includes(s) ? 'rgba(0,102,255,0.1)' : '#0f0f1a',
                          border: specs.includes(s) ? '1px solid rgba(0,102,255,0.3)' : '1px solid #1a1a2e',
                        }}>
                        <div className="w-4 h-4 rounded flex items-center justify-center flex-shrink-0"
                          style={{ background: specs.includes(s) ? '#0066ff' : '#1a1a2e', border: specs.includes(s) ? 'none' : '1px solid #3a3a5e' }}
                          onClick={() => toggleSpec(s)}>
                          {specs.includes(s) && (
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                          )}
                        </div>
                        <span className="text-sm" style={{ color: specs.includes(s) ? '#fff' : '#8888aa' }}>{s}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button className="w-full py-3 rounded-lg text-sm font-semibold text-white"
                  style={{ background: 'linear-gradient(135deg,#0066ff,#0044cc)', boxShadow: '0 0 20px rgba(0,102,255,0.3)' }}>
                  Save Personality Settings
                </button>
              </div>
            )}

            {activeTab === 'Voice Config' && (
              <div className="rounded-xl p-6 space-y-6" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
                <h2 className="text-base font-semibold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Voice AI Configuration</h2>

                <div className="space-y-2">
                  <label className="text-sm font-medium" style={{ color: '#8888aa' }}>Voice Provider</label>
                  <div className="grid grid-cols-2 gap-3">
                    {['ElevenLabs','Bland AI','Vapi','Retell AI'].map(provider => (
                      <button key={provider} onClick={() => setVoiceModel(provider)}
                        className="p-4 rounded-xl text-left transition-all"
                        style={{
                          background: voiceModel === provider ? 'rgba(0,102,255,0.1)' : '#0f0f1a',
                          border: voiceModel === provider ? '1px solid #0066ff' : '1px solid #1a1a2e',
                          cursor: 'pointer',
                        }}>
                        <div className="text-sm font-semibold" style={{ color: voiceModel === provider ? '#0066ff' : '#fff' }}>{provider}</div>
                        <div className="text-xs mt-1" style={{ color: '#8888aa' }}>
                          {provider === 'ElevenLabs' ? 'Ultra-realistic voices' : provider === 'Bland AI' ? 'Business-focused' : provider === 'Vapi' ? 'Low-latency' : 'Enterprise grade'}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium" style={{ color: '#8888aa' }}>Voice Sample</label>
                  <div className="flex items-center gap-4 p-4 rounded-xl" style={{ background: '#0f0f1a', border: '1px solid #1a1a2e' }}>
                    <button className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: 'linear-gradient(135deg,#0066ff,#0044cc)' }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                    </button>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-white">Rachel — Professional</div>
                      <div className="flex items-end gap-0.5 mt-2 h-6">
                        {Array.from({ length: 40 }).map((_, i) => (
                          <div key={i} className="w-1 rounded-full" style={{
                            height: `${20 + Math.sin(i * 0.7) * 12 + Math.cos(i * 1.3) * 8}%`,
                            background: '#0066ff', opacity: 0.7,
                          }} />
                        ))}
                      </div>
                    </div>
                    <span className="text-xs" style={{ color: '#8888aa' }}>0:08</span>
                  </div>
                </div>

                {[
                  { label: 'Speaking Rate', min: 0.5, max: 2, step: 0.1, default: 1 },
                  { label: 'Pitch', min: -20, max: 20, step: 1, default: 0 },
                ].map(s => (
                  <div key={s.label} className="space-y-2">
                    <div className="flex justify-between">
                      <label className="text-sm font-medium" style={{ color: '#8888aa' }}>{s.label}</label>
                      <span className="text-sm" style={{ color: '#0066ff' }}>{s.default}x</span>
                    </div>
                    <input type="range" min={s.min} max={s.max} step={s.step} defaultValue={s.default} className="w-full accent-blue-500" />
                  </div>
                ))}

                <div className="space-y-3">
                  <label className="text-sm font-medium" style={{ color: '#8888aa' }}>Voice Features</label>
                  {[
                    { label: 'Allow Voice Interruption', key: 'interrupt' },
                    { label: 'Natural Pauses', key: 'pauses' },
                    { label: 'Emotion Detection', key: 'emotion' },
                    { label: 'Background Noise Reduction', key: 'noise' },
                  ].map(f => (
                    <div key={f.key} className="flex items-center justify-between p-3 rounded-xl"
                      style={{ background: '#0f0f1a', border: '1px solid #1a1a2e' }}>
                      <span className="text-sm text-white">{f.label}</span>
                      <Toggle on={integrationStates[f.key] ?? true} onChange={v => setIntegrationStates(prev => ({ ...prev, [f.key]: v }))} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'Prompt Editor' && (
              <div className="rounded-xl p-6 space-y-4" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>System Prompt Editor</h2>
                  <div className="flex gap-2">
                    <button className="px-3 py-1.5 rounded-lg text-xs font-medium" style={{ background: '#0f0f1a', border: '1px solid #1a1a2e', color: '#8888aa', cursor: 'pointer' }}>Reset</button>
                    <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-white" style={{ background: '#0066ff', cursor: 'pointer' }}>Save</button>
                  </div>
                </div>
                <textarea value={prompt} onChange={e => setPrompt(e.target.value)} rows={16}
                  className="w-full rounded-xl p-4 text-sm font-mono resize-none outline-none"
                  style={{ background: '#060609', border: '1px solid #1a1a2e', color: '#e0e0ff', caretColor: '#00ff88', lineHeight: '1.7' }} />
                <div className="flex items-center gap-2 text-xs" style={{ color: '#8888aa' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                  Use {'{company_name}'}, {'{agent_name}'}, {'{date}'} as dynamic variables
                </div>
              </div>
            )}

            {(activeTab === 'Team' || activeTab === 'Notifications') && (
              <div className="rounded-xl p-6" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
                <h2 className="text-base font-semibold text-white mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{activeTab}</h2>
                <div className="text-sm" style={{ color: '#8888aa' }}>
                  {activeTab === 'Team' ? 'Team management and permissions configuration coming soon.' : 'Notification preferences and alert configuration coming soon.'}
                </div>
              </div>
            )}
          </div>

          {/* Right Panel */}
          <div className="space-y-4">
            {/* Quick Toggles */}
            <div className="rounded-xl p-4" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
              <h3 className="text-sm font-semibold text-white mb-4">Channel Controls</h3>
              <div className="space-y-3">
                {[
                  { label: 'Live Chat', key: 'chat', icon: '💬' },
                  { label: 'Voice Calls', key: 'voice', icon: '📞' },
                  { label: 'SMS', key: 'sms', icon: '💬' },
                  { label: 'Email', key: 'email', icon: '📧' },
                ].map(ch => (
                  <div key={ch.key} className="flex items-center justify-between p-3 rounded-xl"
                    style={{ background: '#0f0f1a', border: '1px solid #1a1a2e' }}>
                    <span className="text-sm text-white">{ch.label}</span>
                    <Toggle on={integrationStates[ch.key] ?? true} onChange={v => setIntegrationStates(prev => ({ ...prev, [ch.key]: v }))} />
                  </div>
                ))}
              </div>
            </div>

            {/* Integrations */}
            <div className="rounded-xl p-4" style={{ background: '#0a0a0f', border: '1px solid #1a1a2e' }}>
              <h3 className="text-sm font-semibold text-white mb-4">Integrations</h3>
              <div className="space-y-2">
                {integrations.map((int) => (
                  <div key={int.name} className="flex items-center justify-between p-3 rounded-xl"
                    style={{ background: '#0f0f1a', border: '1px solid #1a1a2e' }}>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                        style={{ background: int.color }}>
                        {int.name.slice(0, 1)}
                      </div>
                      <div>
                        <div className="text-xs font-medium text-white">{int.name}</div>
                        <div className="text-xs" style={{ color: '#8888aa' }}>{int.desc}</div>
                      </div>
                    </div>
                    {int.status === 'connected' ? (
                      <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#00ff88' }} />
                        <span className="text-xs" style={{ color: '#00ff88' }}>On</span>
                      </div>
                    ) : (
                      <button className="text-xs px-2 py-1 rounded-lg" style={{ background: 'rgba(0,102,255,0.15)', color: '#0066ff', border: '1px solid rgba(0,102,255,0.3)', cursor: 'pointer' }}>Connect</button>
                    )}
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
