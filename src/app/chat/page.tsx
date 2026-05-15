'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

// ─── Types ────────────────────────────────────────────────────────────────────

interface Message {
  id: number;
  sender: 'user' | 'ai';
  text: string;
  time: string;
}

interface Conversation {
  id: number;
  name: string;
  initials: string;
  avatarColor: string;
  lastMessage: string;
  time: string;
  unread: number;
  channel: 'chat' | 'phone' | 'email';
  status: 'active' | 'resolved' | 'escalated';
  email: string;
  phone: string;
  company: string;
  leadScore: number;
  leadStatus: 'Hot' | 'Warm' | 'Cold' | 'Qualified';
}

// ─── Static Data ──────────────────────────────────────────────────────────────

const conversations: Conversation[] = [
  {
    id: 1,
    name: 'Sarah Johnson',
    initials: 'SJ',
    avatarColor: '#0066ff',
    lastMessage: 'Do you offer custom web development packages?',
    time: '2m ago',
    unread: 3,
    channel: 'chat',
    status: 'active',
    email: 'sarah.johnson@techvision.io',
    phone: '+1 (555) 201-4892',
    company: 'TechVision Inc.',
    leadScore: 87,
    leadStatus: 'Hot',
  },
  {
    id: 2,
    name: 'Marcus Lee',
    initials: 'ML',
    avatarColor: '#00ff88',
    lastMessage: 'What is the typical project timeline?',
    time: '8m ago',
    unread: 1,
    channel: 'email',
    status: 'active',
    email: 'marcus.lee@growthco.com',
    phone: '+1 (555) 384-7721',
    company: 'GrowthCo',
    leadScore: 72,
    leadStatus: 'Warm',
  },
  {
    id: 3,
    name: 'Priya Sharma',
    initials: 'PS',
    avatarColor: '#a855f7',
    lastMessage: 'Can I schedule a demo call?',
    time: '14m ago',
    unread: 0,
    channel: 'phone',
    status: 'active',
    email: 'priya@novadigital.in',
    phone: '+91 98200 11234',
    company: 'Nova Digital',
    leadScore: 91,
    leadStatus: 'Hot',
  },
  {
    id: 4,
    name: 'James Carter',
    initials: 'JC',
    avatarColor: '#f59e0b',
    lastMessage: 'Thanks, I will review the proposal.',
    time: '32m ago',
    unread: 0,
    channel: 'chat',
    status: 'resolved',
    email: 'jcarter@bluehorizon.net',
    phone: '+1 (555) 920-3344',
    company: 'Blue Horizon LLC',
    leadScore: 65,
    leadStatus: 'Warm',
  },
  {
    id: 5,
    name: 'Elena Rossi',
    initials: 'ER',
    avatarColor: '#ef4444',
    lastMessage: 'I need to speak with a human agent.',
    time: '45m ago',
    unread: 2,
    channel: 'chat',
    status: 'escalated',
    email: 'e.rossi@milan-ventures.it',
    phone: '+39 02 4891 0020',
    company: 'Milan Ventures',
    leadScore: 44,
    leadStatus: 'Cold',
  },
  {
    id: 6,
    name: 'David Nguyen',
    initials: 'DN',
    avatarColor: '#06b6d4',
    lastMessage: 'Interested in your enterprise plan.',
    time: '1h ago',
    unread: 0,
    channel: 'email',
    status: 'active',
    email: 'd.nguyen@scalecorp.io',
    phone: '+1 (555) 477-6610',
    company: 'ScaleCorp',
    leadScore: 79,
    leadStatus: 'Qualified',
  },
  {
    id: 7,
    name: 'Amara Osei',
    initials: 'AO',
    avatarColor: '#10b981',
    lastMessage: 'What CRM integrations do you support?',
    time: '2h ago',
    unread: 0,
    channel: 'chat',
    status: 'resolved',
    email: 'amara.osei@afrifund.co',
    phone: '+233 24 567 8901',
    company: 'AfriFund Capital',
    leadScore: 58,
    leadStatus: 'Warm',
  },
  {
    id: 8,
    name: 'Tom Brennan',
    initials: 'TB',
    avatarColor: '#f97316',
    lastMessage: 'Please send pricing sheet to my email.',
    time: '3h ago',
    unread: 0,
    channel: 'phone',
    status: 'resolved',
    email: 'tbrennan@irelandtech.ie',
    phone: '+353 1 900 4422',
    company: 'Ireland Tech Solutions',
    leadScore: 61,
    leadStatus: 'Warm',
  },
];

const demoMessages: Message[] = [
  {
    id: 1,
    sender: 'user',
    text: 'Hi there! I am looking for a company that can help us build a custom web platform for our SaaS product.',
    time: '10:02 AM',
  },
  {
    id: 2,
    sender: 'ai',
    text: 'Hello Sarah! Welcome to NexaCorp — I am your AI assistant. That sounds like an exciting project! To make sure I connect you with the right team, could you tell me a bit more about your platform? What core features are you looking to build?',
    time: '10:02 AM',
  },
  {
    id: 3,
    sender: 'user',
    text: 'We need a multi-tenant SaaS dashboard with role-based access control, payment integration, and real-time analytics.',
    time: '10:04 AM',
  },
  {
    id: 4,
    sender: 'ai',
    text: 'Excellent — multi-tenant architecture with RBAC and real-time analytics is well within our team\'s expertise. We have delivered similar platforms for companies like yours. Just a couple of qualifying questions: What is your expected monthly active user count at launch, and do you have a preferred tech stack in mind?',
    time: '10:04 AM',
  },
  {
    id: 5,
    sender: 'user',
    text: 'We expect around 500 users initially, scaling to 5,000 within a year. We are open to recommendations on the stack.',
    time: '10:06 AM',
  },
  {
    id: 6,
    sender: 'ai',
    text: 'Perfect. For a project of this scale, we typically recommend Next.js with a Node.js/PostgreSQL backend — highly performant and cost-effective. What is your approximate budget range and target launch date? This helps me route you to the right project lead.',
    time: '10:07 AM',
  },
  {
    id: 7,
    sender: 'user',
    text: 'Budget is around $80–120k. We would love to launch within 6 months.',
    time: '10:09 AM',
  },
  {
    id: 8,
    sender: 'ai',
    text: 'That timeline and budget are very achievable for your requirements. I have flagged your inquiry as high priority and will schedule a discovery call with our Lead Solutions Architect. Could I get your preferred availability this week or next?',
    time: '10:09 AM',
  },
  {
    id: 9,
    sender: 'user',
    text: 'Do you offer custom web development packages?',
    time: '10:11 AM',
  },
];

// ─── Icon Components ───────────────────────────────────────────────────────────

const ChatIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

const PhoneIcon = ({ size = 12 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.77 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const EmailIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const SendIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

const AttachIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
  </svg>
);

const EmojiIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M8 13s1.5 2 4 2 4-2 4-2" />
    <line x1="9" y1="9" x2="9.01" y2="9" />
    <line x1="15" y1="9" x2="15.01" y2="9" />
  </svg>
);

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

// ─── Channel Icon Helper ──────────────────────────────────────────────────────

function ChannelIcon({ channel }: { channel: Conversation['channel'] }) {
  if (channel === 'phone') return <PhoneIcon />;
  if (channel === 'email') return <EmailIcon />;
  return <ChatIcon />;
}

// ─── Status Badge Helper ──────────────────────────────────────────────────────

const statusStyles: Record<string, string> = {
  active: 'text-[#00ff88]',
  resolved: 'text-gray-400',
  escalated: 'text-red-400',
};

const leadStatusColors: Record<string, string> = {
  Hot: 'bg-red-500/20 text-red-400 border border-red-500/30',
  Warm: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
  Cold: 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
  Qualified: 'bg-[#00ff88]/20 text-[#00ff88] border border-[#00ff88]/30',
};

// ─── Main Component ───────────────────────────────────────────────────────────

export default function ChatPage() {
  const [selectedId, setSelectedId] = useState<number>(1);
  const [filter, setFilter] = useState<'all' | 'active' | 'resolved' | 'escalated'>('all');
  const [search, setSearch] = useState('');
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<Message[]>(demoMessages);

  const selected = conversations.find((c) => c.id === selectedId) ?? conversations[0];

  const filtered = conversations.filter((c) => {
    const matchFilter = filter === 'all' || c.status === filter;
    const matchSearch =
      search === '' ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.company.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  function handleSend() {
    const text = inputText.trim();
    if (!text) return;
    const newMsg: Message = {
      id: messages.length + 1,
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, newMsg]);
    setInputText('');

    // Simulate AI reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: prev.length + 1,
          sender: 'ai',
          text: 'Yes, we offer fully customised web development packages tailored to your business needs. I will have a detailed breakdown sent to your email and arrange a call with our solutions team. Is there anything else I can clarify right now?',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }, 900);
  }

  const tabs = ['all', 'active', 'resolved', 'escalated'] as const;

  return (
    <DashboardLayout>
      <div className="flex h-[calc(100vh-64px)] overflow-hidden">

        {/* ── Left Panel: Conversation List (30%) ─────────────────────────── */}
        <div className="w-[30%] min-w-[280px] flex flex-col border-r border-white/10 bg-[#0a0a0f]">

          {/* Header */}
          <div className="px-4 pt-5 pb-3 border-b border-white/10">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-white font-semibold text-base tracking-wide">Live Chat</h2>
              <span className="text-xs bg-[#0066ff]/20 text-[#0066ff] border border-[#0066ff]/30 rounded-full px-2 py-0.5 font-medium">
                {conversations.filter((c) => c.status === 'active').length} Active
              </span>
            </div>

            {/* Search */}
            <div className="relative">
              <div className="absolute inset-y-0 left-3 flex items-center text-gray-500 pointer-events-none">
                <SearchIcon />
              </div>
              <input
                type="text"
                placeholder="Search conversations…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#0066ff]/50 focus:bg-white/8 transition-colors"
              />
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-1 mt-3">
              {tabs.map((t) => (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  className={`flex-1 text-xs py-1.5 rounded-md font-medium capitalize transition-colors ${
                    filter === t
                      ? 'bg-[#0066ff] text-white'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Conversation List */}
          <div className="flex-1 overflow-y-auto">
            {filtered.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setSelectedId(conv.id)}
                className={`w-full text-left px-4 py-3.5 border-b border-white/5 hover:bg-white/5 transition-colors relative ${
                  selectedId === conv.id
                    ? 'bg-[#0066ff]/10 border-l-2 border-l-[#0066ff]'
                    : 'border-l-2 border-l-transparent'
                }`}
              >
                <div className="flex items-start gap-3">
                  {/* Avatar */}
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-white"
                    style={{ backgroundColor: conv.avatarColor }}
                  >
                    {conv.initials}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <span className="text-sm font-medium text-white truncate">{conv.name}</span>
                      <span className="text-[10px] text-gray-500 flex-shrink-0">{conv.time}</span>
                    </div>

                    <p className="text-xs text-gray-400 truncate leading-relaxed">{conv.lastMessage}</p>

                    <div className="flex items-center justify-between mt-1.5">
                      <div className="flex items-center gap-1.5">
                        <span className={`text-[10px] capitalize ${statusStyles[conv.status]}`}>
                          {conv.status}
                        </span>
                        <span className="text-gray-600 text-[10px] flex items-center gap-0.5">
                          <ChannelIcon channel={conv.channel} />
                        </span>
                      </div>
                      {conv.unread > 0 && (
                        <span className="bg-[#0066ff] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center leading-none">
                          {conv.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* ── Right Panel: Active Conversation (70%) ───────────────────────── */}
        <div className="flex-1 flex overflow-hidden">

          {/* Message Area */}
          <div className="flex-1 flex flex-col min-w-0">

            {/* Contact Info Bar */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-white/10 bg-[#0a0a0f] flex-shrink-0">
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                  style={{ backgroundColor: selected.avatarColor }}
                >
                  {selected.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{selected.name}</p>
                  <p className="text-xs text-gray-400">
                    {selected.company} &bull; via {selected.channel}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-0.5">Lead Score</p>
                  <p className="text-sm font-bold text-[#00ff88]">{selected.leadScore}</p>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${leadStatusColors[selected.leadStatus]}`}>
                  {selected.leadStatus}
                </span>
                <span
                  className={`text-xs capitalize px-2.5 py-1 rounded-full font-medium ${
                    selected.status === 'active'
                      ? 'bg-[#00ff88]/15 text-[#00ff88]'
                      : selected.status === 'escalated'
                      ? 'bg-red-500/15 text-red-400'
                      : 'bg-gray-700 text-gray-400'
                  }`}
                >
                  {selected.status}
                </span>
              </div>
            </div>

            {/* Message Thread */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#000000]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-end gap-2 ${msg.sender === 'ai' ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  {/* Avatar dot */}
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 ${
                      msg.sender === 'ai'
                        ? 'bg-[#0066ff] text-white'
                        : 'bg-gray-700 text-gray-300'
                    }`}
                  >
                    {msg.sender === 'ai' ? 'AI' : selected.initials}
                  </div>

                  <div className={`max-w-[62%] ${msg.sender === 'ai' ? 'items-end' : 'items-start'} flex flex-col`}>
                    <div
                      className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                        msg.sender === 'ai'
                          ? 'bg-gradient-to-br from-[#0066ff] to-[#0044cc] text-white rounded-br-sm'
                          : 'bg-[#1a1a2e] text-gray-200 border border-white/8 rounded-bl-sm'
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[10px] text-gray-600 mt-1 px-1">{msg.time}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div className="flex-shrink-0 px-5 py-4 border-t border-white/10 bg-[#0a0a0f]">
              <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 focus-within:border-[#0066ff]/40 transition-colors">
                <button className="text-gray-500 hover:text-gray-300 transition-colors flex-shrink-0">
                  <EmojiIcon />
                </button>
                <input
                  type="text"
                  placeholder="Type a message…"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  className="flex-1 bg-transparent text-sm text-white placeholder-gray-600 focus:outline-none"
                />
                <button className="text-gray-500 hover:text-gray-300 transition-colors flex-shrink-0">
                  <AttachIcon />
                </button>
                <button
                  onClick={handleSend}
                  className="bg-[#0066ff] hover:bg-[#0055dd] text-white p-2 rounded-lg transition-colors flex-shrink-0"
                >
                  <SendIcon />
                </button>
              </div>
            </div>
          </div>

          {/* ── Right Sidebar: Contact Details ───────────────────────────── */}
          <div className="w-64 flex-shrink-0 border-l border-white/10 bg-[#0a0a0f] overflow-y-auto p-4">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
              Contact Details
            </h3>

            {/* Avatar + Name */}
            <div className="flex flex-col items-center mb-5">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold text-white mb-2"
                style={{ backgroundColor: selected.avatarColor }}
              >
                {selected.initials}
              </div>
              <p className="text-white font-semibold text-sm text-center">{selected.name}</p>
              <p className="text-gray-400 text-xs text-center mt-0.5">{selected.company}</p>
              <span className={`mt-2 text-xs font-semibold px-2.5 py-0.5 rounded-full ${leadStatusColors[selected.leadStatus]}`}>
                {selected.leadStatus} Lead
              </span>
            </div>

            {/* Details */}
            <div className="space-y-3">
              {[
                { label: 'Email', value: selected.email },
                { label: 'Phone', value: selected.phone },
                { label: 'Company', value: selected.company },
                { label: 'Channel', value: selected.channel.charAt(0).toUpperCase() + selected.channel.slice(1) },
                { label: 'Lead Score', value: `${selected.leadScore} / 100` },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-0.5">{label}</p>
                  <p className="text-xs text-gray-200 break-all leading-relaxed">{value}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-2">
              <button className="w-full text-xs bg-[#0066ff] hover:bg-[#0055dd] text-white py-2 rounded-lg font-medium transition-colors">
                Book Appointment
              </button>
              <button className="w-full text-xs bg-white/5 hover:bg-white/10 text-gray-300 py-2 rounded-lg font-medium transition-colors border border-white/10">
                Add to CRM
              </button>
              <button className="w-full text-xs bg-red-500/10 hover:bg-red-500/20 text-red-400 py-2 rounded-lg font-medium transition-colors border border-red-500/20">
                Escalate
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
