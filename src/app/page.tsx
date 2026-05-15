/* ─────────────────────────────────────────────
   NEXACORP AI Receptionist — Landing Page
   Server Component · Next.js 14 · Tailwind CSS
───────────────────────────────────────────── */

export default function LandingPage() {
  return (
    <>
      {/* ── Keyframe Animations ── */}
      <style>{`
        @keyframes particle-float-1 {
          0%,100% { transform: translate(0,0) scale(1); opacity:0.6; }
          33%      { transform: translate(40px,-60px) scale(1.2); opacity:1; }
          66%      { transform: translate(-30px,-100px) scale(0.8); opacity:0.4; }
        }
        @keyframes particle-float-2 {
          0%,100% { transform: translate(0,0) scale(1); opacity:0.4; }
          50%      { transform: translate(-50px,-80px) scale(1.3); opacity:0.8; }
        }
        @keyframes particle-float-3 {
          0%,100% { transform: translate(0,0); opacity:0.5; }
          40%      { transform: translate(60px,-40px); opacity:0.9; }
          80%      { transform: translate(-20px,-90px); opacity:0.3; }
        }
        @keyframes hero-glow-pulse {
          0%,100% { opacity:0.3; transform: scale(1); }
          50%      { opacity:0.55; transform: scale(1.08); }
        }
        @keyframes waveform-bar {
          0%,100% { height: 8px; }
          50%      { height: var(--bar-h, 40px); }
        }
        @keyframes dash-flow {
          to { stroke-dashoffset: -20; }
        }
        @keyframes badge-pulse {
          0%,100% { box-shadow: 0 0 0 0 rgba(0,255,136,0.4); }
          50%      { box-shadow: 0 0 0 6px rgba(0,255,136,0); }
        }
        @keyframes grid-move {
          0%   { background-position: 0 0; }
          100% { background-position: 40px 40px; }
        }
        @keyframes orbit {
          from { transform: rotate(0deg) translateX(110px) rotate(0deg); }
          to   { transform: rotate(360deg) translateX(110px) rotate(-360deg); }
        }
        @keyframes count-glow {
          0%,100% { text-shadow: 0 0 10px rgba(0,255,136,0.5); }
          50%      { text-shadow: 0 0 20px rgba(0,255,136,0.9), 0 0 40px rgba(0,255,136,0.4); }
        }
        @keyframes navbar-slide {
          from { transform: translateY(-100%); opacity:0; }
          to   { transform: translateY(0); opacity:1; }
        }
        @keyframes hero-content-in {
          from { opacity:0; transform: translateY(32px); }
          to   { opacity:1; transform: translateY(0); }
        }
        @keyframes mockup-float {
          0%,100% { transform: translateY(0px) rotate(0.5deg); }
          50%      { transform: translateY(-14px) rotate(-0.5deg); }
        }
        @keyframes step-ping {
          0%   { transform: scale(1); opacity:0.8; }
          100% { transform: scale(2.2); opacity:0; }
        }
        @keyframes connector-draw {
          from { stroke-dashoffset: 300; }
          to   { stroke-dashoffset: 0; }
        }
        @keyframes text-shimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .particle-1 { animation: particle-float-1 12s ease-in-out infinite; }
        .particle-2 { animation: particle-float-2 9s ease-in-out infinite 2s; }
        .particle-3 { animation: particle-float-3 15s ease-in-out infinite 4s; }
        .particle-4 { animation: particle-float-1 10s ease-in-out infinite 1s; }
        .particle-5 { animation: particle-float-2 13s ease-in-out infinite 3s; }
        .particle-6 { animation: particle-float-3 8s ease-in-out infinite 5s; }
        .hero-glow { animation: hero-glow-pulse 6s ease-in-out infinite; }
        .mockup-float { animation: mockup-float 5s ease-in-out infinite; }
        .navbar-anim { animation: navbar-slide 0.6s cubic-bezier(0.4,0,0.2,1) forwards; }
        .hero-in-1 { animation: hero-content-in 0.8s cubic-bezier(0.4,0,0.2,1) 0.1s both; }
        .hero-in-2 { animation: hero-content-in 0.8s cubic-bezier(0.4,0,0.2,1) 0.25s both; }
        .hero-in-3 { animation: hero-content-in 0.8s cubic-bezier(0.4,0,0.2,1) 0.4s both; }
        .hero-in-4 { animation: hero-content-in 0.8s cubic-bezier(0.4,0,0.2,1) 0.55s both; }
        .hero-in-5 { animation: hero-content-in 0.8s cubic-bezier(0.4,0,0.2,1) 0.7s both; }
        .count-glow { animation: count-glow 3s ease-in-out infinite; }
        .badge-pulse { animation: badge-pulse 2s ease-in-out infinite; }
        .wave-bar { animation: waveform-bar var(--bar-dur, 1.2s) ease-in-out infinite; animation-delay: var(--bar-delay, 0s); }
        .feature-card:hover .feature-icon-wrap { box-shadow: 0 0 24px rgba(0,102,255,0.6), 0 0 48px rgba(0,102,255,0.2); }
        .feature-card:hover { border-color: rgba(0,102,255,0.3); transform: translateY(-4px); }
        .integration-card:hover { border-color: rgba(0,255,136,0.3); transform: translateY(-3px); box-shadow: 0 8px 32px rgba(0,255,136,0.08); }
        .pricing-card:hover { transform: translateY(-6px); }
        .testimonial-card:hover { border-color: rgba(0,102,255,0.25); transform: translateY(-3px); }
        .step-ping { animation: step-ping 1.8s cubic-bezier(0,0,0.2,1) infinite; }
        .shimmer-text {
          background: linear-gradient(90deg, #0066ff 0%, #00ff88 30%, #ffffff 50%, #00ff88 70%, #0066ff 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: text-shimmer 4s linear infinite;
        }
        .grid-animate {
          background-image: linear-gradient(rgba(0,102,255,0.06) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(0,102,255,0.06) 1px, transparent 1px);
          background-size: 60px 60px;
          animation: grid-move 8s linear infinite;
        }
        .cta-input:focus { outline: none; border-color: #0066ff; box-shadow: 0 0 0 3px rgba(0,102,255,0.2); }
        .nav-link { position:relative; }
        .nav-link::after { content:''; position:absolute; bottom:-2px; left:0; width:0; height:1px; background: linear-gradient(90deg,#0066ff,#00ff88); transition:width 0.3s ease; }
        .nav-link:hover::after { width:100%; }
        .btn-green-glow:hover { box-shadow: 0 0 20px rgba(0,255,136,0.5), 0 0 40px rgba(0,255,136,0.2); transform: translateY(-1px); }
        .btn-outline-glow:hover { box-shadow: 0 0 20px rgba(0,102,255,0.3); transform: translateY(-1px); border-color: rgba(0,102,255,0.8); }
        .pill:hover { background: rgba(0,255,136,0.15); border-color: rgba(0,255,136,0.4); }
      `}</style>

      {/* ═══════════════════════════════════════
          1. NAVBAR
      ═══════════════════════════════════════ */}
      <header
        className="navbar-anim fixed top-0 left-0 right-0 z-50"
        style={{
          background: 'rgba(0,0,0,0.7)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <nav className="mx-auto max-w-7xl px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            {/* Hexagon SVG */}
            <div className="relative flex-shrink-0">
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                <polygon
                  points="18,2 34,10 34,26 18,34 2,26 2,10"
                  fill="url(#hex-grad)"
                  stroke="rgba(0,255,136,0.4)"
                  strokeWidth="0.5"
                />
                <defs>
                  <linearGradient id="hex-grad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#0066ff" />
                    <stop offset="1" stopColor="#00ff88" />
                  </linearGradient>
                </defs>
                <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle"
                  fill="white" fontSize="11" fontWeight="700" fontFamily="Space Grotesk, Inter, sans-serif">NX</text>
              </svg>
            </div>
            <span
              className="text-white font-bold tracking-tight"
              style={{ fontFamily: 'Space Grotesk, Inter, sans-serif', fontSize: '18px', letterSpacing: '-0.02em' }}
            >
              NEXACORP
            </span>
          </div>

          {/* Nav Links (desktop) */}
          <ul className="hidden md:flex items-center gap-8">
            {['Features', 'Pricing', 'Integrations', 'About'].map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  className="nav-link text-sm font-medium transition-colors duration-200"
                  style={{ color: '#8888aa' }}
                  onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#ffffff')}
                  onMouseLeave={(e) => ((e.target as HTMLElement).style.color = '#8888aa')}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA Buttons */}
          <div className="flex items-center gap-3">
            <a
              href="/dashboard"
              className="hidden sm:inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200"
              style={{ color: '#8888aa', border: '1px solid rgba(255,255,255,0.1)' }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = '#ffffff';
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.2)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = '#8888aa';
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)';
              }}
            >
              Login
            </a>
            <a
              href="/dashboard"
              className="btn-green-glow inline-flex items-center px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg, #00cc6a 0%, #00ff88 100%)',
                color: '#000000',
              }}
            >
              Get Started Free
            </a>
          </div>
        </nav>
      </header>

      {/* ═══════════════════════════════════════
          2. HERO SECTION
      ═══════════════════════════════════════ */}
      <section
        id="hero"
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16"
        style={{ background: '#000000' }}
      >
        {/* Animated grid background */}
        <div className="grid-animate absolute inset-0 pointer-events-none" style={{ opacity: 0.6 }} />

        {/* Radial glow orbs */}
        <div
          className="hero-glow absolute pointer-events-none"
          style={{
            width: '800px', height: '800px',
            top: '50%', left: '50%',
            transform: 'translate(-50%,-60%)',
            background: 'radial-gradient(circle, rgba(0,102,255,0.12) 0%, transparent 65%)',
            filter: 'blur(40px)',
          }}
        />
        <div
          className="absolute pointer-events-none"
          style={{
            width: '600px', height: '600px',
            bottom: '-100px', right: '-100px',
            background: 'radial-gradient(circle, rgba(0,255,136,0.07) 0%, transparent 60%)',
            filter: 'blur(60px)',
          }}
        />

        {/* Floating particles */}
        {[
          { cls: 'particle-1', top: '15%', left: '8%', size: 5, color: '#0066ff' },
          { cls: 'particle-2', top: '25%', right: '12%', size: 4, color: '#00ff88' },
          { cls: 'particle-3', top: '60%', left: '5%', size: 3, color: '#0066ff' },
          { cls: 'particle-4', top: '70%', right: '8%', size: 6, color: '#00ff88' },
          { cls: 'particle-5', top: '40%', left: '18%', size: 3, color: '#4d94ff' },
          { cls: 'particle-6', top: '35%', right: '20%', size: 4, color: '#00cc6a' },
        ].map((p, i) => (
          <div
            key={i}
            className={`${p.cls} absolute pointer-events-none rounded-full`}
            style={{
              top: p.top,
              left: 'left' in p ? p.left : undefined,
              right: 'right' in p ? p.right : undefined,
              width: p.size,
              height: p.size,
              background: p.color,
              boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
              opacity: 0.7,
            }}
          />
        ))}

        {/* Hero content */}
        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8 text-center">
          {/* Badge */}
          <div className="hero-in-1 flex justify-center mb-8">
            <span
              className="badge-pulse inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase"
              style={{
                background: 'rgba(0,255,136,0.08)',
                border: '1px solid rgba(0,255,136,0.3)',
                color: '#00ff88',
              }}
            >
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#00ff88]" style={{ boxShadow: '0 0 6px #00ff88' }} />
              Now Powered by NEXACORP Intelligence v3.0
            </span>
          </div>

          {/* Main headline */}
          <h1 className="hero-in-2 font-display font-bold text-white mb-4" style={{ letterSpacing: '-0.03em' }}>
            <span
              className="block"
              style={{ fontSize: 'clamp(52px, 7vw, 88px)', lineHeight: 1.05 }}
            >
              Meet NEXACORP
            </span>
            <span
              className="block shimmer-text"
              style={{ fontSize: 'clamp(52px, 7vw, 88px)', lineHeight: 1.05 }}
            >
              Your AI Receptionist
            </span>
          </h1>

          {/* Subheadline */}
          <p
            className="hero-in-3 mx-auto max-w-2xl mt-6 text-lg leading-relaxed"
            style={{ color: '#8888aa', fontSize: 'clamp(16px, 2vw, 20px)' }}
          >
            The intelligent front desk that never sleeps. Handles calls, chats, appointments,
            and leads 24/7 with human-like precision.
          </p>

          {/* CTA Buttons */}
          <div className="hero-in-4 flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <a
              href="/dashboard"
              className="btn-green-glow group inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, #00cc6a 0%, #00ff88 100%)',
                color: '#000000',
                boxShadow: '0 0 20px rgba(0,255,136,0.3)',
              }}
            >
              Start Free Trial
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="#how-it-works"
              className="btn-outline-glow inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base transition-all duration-300"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.15)',
                color: '#ffffff',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polygon points="10,8 16,12 10,16" fill="currentColor" stroke="none" />
              </svg>
              Watch Demo
            </a>
          </div>

          {/* Stats row */}
          <div className="hero-in-5 grid grid-cols-2 sm:grid-cols-4 gap-px mt-16 rounded-2xl overflow-hidden"
            style={{ border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.04)' }}>
            {[
              { value: '10,000+', label: 'Businesses' },
              { value: '99.9%', label: 'Uptime' },
              { value: '< 1s', label: 'Response' },
              { value: '24/7', label: 'Available' },
            ].map((stat, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-center py-5 px-4"
                style={{ background: 'rgba(10,10,15,0.8)' }}
              >
                <span className="count-glow font-display font-bold text-white" style={{ fontSize: 'clamp(22px,3vw,30px)', letterSpacing: '-0.02em' }}>
                  {stat.value}
                </span>
                <span className="text-xs mt-1 font-medium" style={{ color: '#8888aa' }}>{stat.label}</span>
              </div>
            ))}
          </div>

          {/* Dashboard mockup */}
          <div className="mockup-float relative mx-auto mt-20 max-w-4xl">
            {/* Glow beneath mockup */}
            <div
              className="absolute inset-x-16 bottom-0 h-16 pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse, rgba(0,102,255,0.4) 0%, transparent 70%)',
                filter: 'blur(20px)',
              }}
            />
            {/* Mockup shell */}
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{
                background: '#0a0a0f',
                border: '1px solid rgba(255,255,255,0.1)',
                boxShadow: '0 32px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(0,102,255,0.15), inset 0 1px 0 rgba(255,255,255,0.08)',
              }}
            >
              {/* Browser chrome */}
              <div
                className="flex items-center gap-2 px-4 py-3"
                style={{ background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full" style={{ background: '#ff5f57' }} />
                  <div className="w-3 h-3 rounded-full" style={{ background: '#febc2e' }} />
                  <div className="w-3 h-3 rounded-full" style={{ background: '#28c840' }} />
                </div>
                <div
                  className="flex-1 mx-4 h-5 rounded-md text-xs flex items-center justify-center"
                  style={{ background: 'rgba(255,255,255,0.06)', color: '#8888aa' }}
                >
                  app.nexacorp.ai/dashboard
                </div>
              </div>

              {/* Dashboard content */}
              <div className="p-6" style={{ background: '#080810' }}>
                <div className="grid grid-cols-12 gap-4">
                  {/* Sidebar */}
                  <div className="col-span-2 space-y-2">
                    {['Overview', 'Calls', 'Chats', 'Leads', 'Calendar', 'Settings'].map((item, i) => (
                      <div
                        key={item}
                        className="h-7 rounded-lg flex items-center px-2 text-xs"
                        style={{
                          background: i === 0 ? 'rgba(0,102,255,0.2)' : 'transparent',
                          color: i === 0 ? '#4d94ff' : '#8888aa',
                          border: i === 0 ? '1px solid rgba(0,102,255,0.3)' : 'none',
                        }}
                      >
                        {item}
                      </div>
                    ))}
                  </div>

                  {/* Main area */}
                  <div className="col-span-10 space-y-4">
                    {/* Metric cards */}
                    <div className="grid grid-cols-4 gap-3">
                      {[
                        { label: 'Total Calls', value: '1,284', delta: '+12%', color: '#0066ff' },
                        { label: 'Leads Captured', value: '347', delta: '+28%', color: '#00ff88' },
                        { label: 'Appts Booked', value: '89', delta: '+8%', color: '#4d94ff' },
                        { label: 'Avg Handle Time', value: '1m 43s', delta: '-15%', color: '#00cc6a' },
                      ].map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl p-3"
                          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
                        >
                          <div className="text-xs mb-1" style={{ color: '#8888aa' }}>{m.label}</div>
                          <div className="font-bold text-white text-sm">{m.value}</div>
                          <div className="text-xs mt-0.5" style={{ color: m.color }}>{m.delta}</div>
                        </div>
                      ))}
                    </div>

                    {/* Chart + Live feed */}
                    <div className="grid grid-cols-5 gap-3">
                      {/* Bar chart */}
                      <div
                        className="col-span-3 rounded-xl p-4"
                        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
                      >
                        <div className="text-xs font-medium text-white mb-3">Call Volume — Last 7 days</div>
                        <div className="flex items-end gap-2 h-16">
                          {[40, 65, 45, 80, 60, 90, 72].map((h, i) => (
                            <div
                              key={i}
                              className="flex-1 rounded-sm"
                              style={{
                                height: `${h}%`,
                                background: i === 5
                                  ? 'linear-gradient(to top, #0066ff, #00ff88)'
                                  : 'rgba(0,102,255,0.35)',
                              }}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Live activity */}
                      <div
                        className="col-span-2 rounded-xl p-4"
                        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
                      >
                        <div className="flex items-center gap-1.5 mb-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#00ff88]" style={{ boxShadow: '0 0 4px #00ff88' }} />
                          <span className="text-xs font-medium text-white">Live Activity</span>
                        </div>
                        <div className="space-y-2">
                          {[
                            { name: 'Sarah M.', action: 'Call handled', time: 'Just now' },
                            { name: 'James K.', action: 'Lead captured', time: '2m ago' },
                            { name: 'Lisa P.', action: 'Appt booked', time: '5m ago' },
                          ].map((a) => (
                            <div key={a.name} className="flex items-center justify-between">
                              <div>
                                <div className="text-xs font-medium text-white">{a.name}</div>
                                <div className="text-xs" style={{ color: '#8888aa' }}>{a.action}</div>
                              </div>
                              <div className="text-xs" style={{ color: '#8888aa' }}>{a.time}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div
          className="absolute bottom-0 inset-x-0 h-32 pointer-events-none"
          style={{ background: 'linear-gradient(to top, #000000, transparent)' }}
        />
      </section>

      {/* ═══════════════════════════════════════
          3. FEATURES SECTION
      ═══════════════════════════════════════ */}
      <section id="features" className="relative py-28 px-6 lg:px-8" style={{ background: '#000000' }}>
        {/* Subtle separator line */}
        <div
          className="absolute top-0 inset-x-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(0,102,255,0.4), transparent)' }}
        />

        <div className="mx-auto max-w-7xl">
          {/* Section header */}
          <div className="text-center mb-16">
            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ background: 'rgba(0,102,255,0.1)', color: '#4d94ff', border: '1px solid rgba(0,102,255,0.25)' }}
            >
              Core Capabilities
            </span>
            <h2
              className="font-display font-bold text-white"
              style={{ fontSize: 'clamp(32px,4.5vw,52px)', letterSpacing: '-0.02em' }}
            >
              Everything Your Business Needs
            </h2>
            <p className="mt-4 max-w-xl mx-auto text-base" style={{ color: '#8888aa' }}>
              One platform to replace your entire front-office stack. Powered by advanced AI, built for scale.
            </p>
          </div>

          {/* Feature grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'AI Chat & Messaging',
                desc: 'Instantly engage website visitors with intelligent chat. Qualify leads, answer FAQs, and escalate when needed — all automatically.',
                color: '#0066ff',
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                ),
              },
              {
                title: 'Voice Call Handling',
                desc: 'Answer every inbound call with a natural-sounding AI voice. Route intelligently, take messages, and never miss a lead again.',
                color: '#00ff88',
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.62 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.08 6.08l.98-.98a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                ),
              },
              {
                title: 'Smart Scheduling',
                desc: 'Let prospects book appointments directly with real-time calendar availability. Syncs with Google Calendar and Outlook seamlessly.',
                color: '#4d94ff',
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                ),
              },
              {
                title: 'Lead Qualification',
                desc: 'Automatically score and qualify prospects based on custom criteria. Only pass the hottest leads to your sales team.',
                color: '#ff6b35',
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="12" cy="12" r="6" />
                    <circle cx="12" cy="12" r="2" />
                  </svg>
                ),
              },
              {
                title: 'CRM Integration',
                desc: 'Push every interaction, lead detail, and appointment directly into HubSpot, Salesforce, or your custom CRM automatically.',
                color: '#a855f7',
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <ellipse cx="12" cy="5" rx="9" ry="3" />
                    <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
                    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                  </svg>
                ),
              },
              {
                title: 'Analytics & Insights',
                desc: 'Track every metric that matters. Call volume, lead conversion, response times, and ROI — all in one beautiful dashboard.',
                color: '#00cc6a',
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="20" x2="18" y2="10" />
                    <line x1="12" y1="20" x2="12" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="14" />
                  </svg>
                ),
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="feature-card group relative rounded-2xl p-6 cursor-pointer transition-all duration-300"
                style={{
                  background: 'rgba(10,10,15,0.8)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  backdropFilter: 'blur(20px)',
                }}
              >
                {/* Top gradient line */}
                <div
                  className="absolute top-0 inset-x-0 h-px rounded-t-2xl"
                  style={{ background: `linear-gradient(90deg, transparent, ${feature.color}60, transparent)` }}
                />

                {/* Icon */}
                <div
                  className="feature-icon-wrap w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300"
                  style={{
                    background: `${feature.color}15`,
                    border: `1px solid ${feature.color}30`,
                    color: feature.color,
                  }}
                >
                  {feature.icon}
                </div>

                <h3 className="font-display font-semibold text-white text-lg mb-2" style={{ letterSpacing: '-0.01em' }}>
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#8888aa' }}>
                  {feature.desc}
                </p>

                {/* Arrow */}
                <div
                  className="mt-5 flex items-center gap-1 text-xs font-semibold transition-all duration-200 group-hover:gap-2"
                  style={{ color: feature.color }}
                >
                  Learn more
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          4. HOW IT WORKS
      ═══════════════════════════════════════ */}
      <section id="how-it-works" className="relative py-28 px-6 lg:px-8" style={{ background: '#030308' }}>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(0,102,255,0.05) 0%, transparent 70%)',
          }}
        />

        <div className="mx-auto max-w-5xl relative">
          {/* Header */}
          <div className="text-center mb-20">
            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ background: 'rgba(0,255,136,0.08)', color: '#00ff88', border: '1px solid rgba(0,255,136,0.25)' }}
            >
              Simple Process
            </span>
            <h2
              className="font-display font-bold text-white"
              style={{ fontSize: 'clamp(32px,4.5vw,52px)', letterSpacing: '-0.02em' }}
            >
              From Contact to Conversion
            </h2>
            <p className="mt-4 max-w-xl mx-auto" style={{ color: '#8888aa' }}>
              Three effortless steps — NEXACORP handles everything end-to-end.
            </p>
          </div>

          {/* Steps */}
          <div className="relative flex flex-col lg:flex-row items-start lg:items-center gap-12 lg:gap-0">
            {/* Connector SVG (desktop) */}
            <svg
              className="hidden lg:block absolute top-10 left-0 right-0 w-full"
              style={{ height: '4px', overflow: 'visible' }}
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="connector-grad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#0066ff" />
                  <stop offset="100%" stopColor="#00ff88" />
                </linearGradient>
              </defs>
              <line
                x1="16.5%" y1="2" x2="83.5%" y2="2"
                stroke="url(#connector-grad)"
                strokeWidth="2"
                strokeDasharray="6 4"
                style={{ animation: 'dash-flow 1.5s linear infinite' }}
              />
            </svg>

            {[
              {
                step: '01',
                title: 'Customer Reaches Out',
                desc: 'Whether by phone, live chat, or web form — NEXACORP is there instantly, 24/7, with zero wait time.',
                color: '#0066ff',
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.62 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.08 6.08l.98-.98a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                ),
              },
              {
                step: '02',
                title: 'AI Qualifies & Assists',
                desc: 'The AI understands intent, asks smart qualification questions, answers queries, and guides the prospect to the right next step.',
                color: '#4d94ff',
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                  </svg>
                ),
              },
              {
                step: '03',
                title: 'Lead Captured & Scheduled',
                desc: 'Contact details flow into your CRM, appointment is booked in their calendar, and your team gets a hot lead summary.',
                color: '#00ff88',
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ),
              },
            ].map((s, i) => (
              <div key={i} className="flex-1 flex flex-col items-center text-center px-4 lg:px-8">
                {/* Step number circle */}
                <div className="relative mb-6">
                  {/* Ping ring */}
                  <div
                    className="step-ping absolute inset-0 rounded-full"
                    style={{ border: `2px solid ${s.color}`, opacity: 0.5 }}
                  />
                  <div
                    className="relative w-20 h-20 rounded-full flex items-center justify-center"
                    style={{
                      background: `${s.color}15`,
                      border: `2px solid ${s.color}`,
                      boxShadow: `0 0 24px ${s.color}40`,
                      color: s.color,
                    }}
                  >
                    {s.icon}
                  </div>
                  {/* Step number badge */}
                  <div
                    className="absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ background: s.color, color: '#000000' }}
                  >
                    {s.step}
                  </div>
                </div>

                <h3 className="font-display font-semibold text-white text-xl mb-3" style={{ letterSpacing: '-0.01em' }}>
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#8888aa' }}>
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          5. VOICE AI SECTION
      ═══════════════════════════════════════ */}
      <section
        id="voice"
        className="relative py-28 px-6 lg:px-8 overflow-hidden"
        style={{ background: '#000000' }}
      >
        {/* Background glow */}
        <div
          className="absolute pointer-events-none"
          style={{
            width: '600px', height: '600px',
            top: '50%', left: '50%',
            transform: 'translate(-50%,-50%)',
            background: 'radial-gradient(circle, rgba(0,255,136,0.06) 0%, transparent 65%)',
            filter: 'blur(40px)',
          }}
        />

        <div className="mx-auto max-w-4xl relative text-center">
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ background: 'rgba(0,255,136,0.08)', color: '#00ff88', border: '1px solid rgba(0,255,136,0.25)' }}
          >
            Voice Intelligence
          </span>

          <h2
            className="font-display font-bold text-white mb-4"
            style={{ fontSize: 'clamp(32px,4.5vw,52px)', letterSpacing: '-0.02em' }}
          >
            Human-Like Voice AI
          </h2>
          <p className="mx-auto max-w-lg mb-12 text-base" style={{ color: '#8888aa' }}>
            Powered by cutting-edge voice synthesis. Callers will think they&apos;re talking to a real person —
            because it sounds like one.
          </p>

          {/* Waveform animation */}
          <div
            className="mx-auto mb-12 flex items-center justify-center gap-1 rounded-2xl px-8 py-6"
            style={{
              background: 'rgba(10,10,15,0.9)',
              border: '1px solid rgba(0,255,136,0.2)',
              boxShadow: '0 0 40px rgba(0,255,136,0.08)',
              maxWidth: '480px',
              height: '100px',
            }}
          >
            {/* Mic icon */}
            <div className="mr-4" style={{ color: '#00ff88' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" fill="rgba(0,255,136,0.2)" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" y1="19" x2="12" y2="23" />
                <line x1="8" y1="23" x2="16" y2="23" />
              </svg>
            </div>
            {/* Waveform bars */}
            {[
              { h: '20px', dur: '0.8s', delay: '0s' },
              { h: '40px', dur: '1.1s', delay: '0.1s' },
              { h: '55px', dur: '0.9s', delay: '0.2s' },
              { h: '35px', dur: '1.3s', delay: '0.05s' },
              { h: '60px', dur: '0.7s', delay: '0.3s' },
              { h: '45px', dur: '1.0s', delay: '0.15s' },
              { h: '70px', dur: '0.85s', delay: '0.25s' },
              { h: '50px', dur: '1.2s', delay: '0.1s' },
              { h: '38px', dur: '0.95s', delay: '0.35s' },
              { h: '62px', dur: '0.75s', delay: '0.05s' },
              { h: '30px', dur: '1.1s', delay: '0.2s' },
              { h: '48px', dur: '0.9s', delay: '0.4s' },
              { h: '25px', dur: '1.05s', delay: '0.15s' },
              { h: '42px', dur: '0.8s', delay: '0.3s' },
              { h: '18px', dur: '1.15s', delay: '0s' },
            ].map((bar, i) => (
              <div
                key={i}
                className="wave-bar rounded-full"
                style={{
                  width: '4px',
                  minHeight: '8px',
                  background: `linear-gradient(to top, #0066ff, #00ff88)`,
                  '--bar-h': bar.h,
                  '--bar-dur': bar.dur,
                  '--bar-delay': bar.delay,
                  boxShadow: '0 0 6px rgba(0,255,136,0.4)',
                } as React.CSSProperties}
              />
            ))}
          </div>

          {/* Feature pills */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {['Natural Pauses', 'Emotion Detection', 'Interruption Support', 'Multi-accent', 'Low Latency', '40+ Languages'].map((feat) => (
              <span
                key={feat}
                className="pill px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-default"
                style={{
                  background: 'rgba(0,255,136,0.07)',
                  border: '1px solid rgba(0,255,136,0.2)',
                  color: '#00ff88',
                }}
              >
                {feat}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          6. INTEGRATIONS SECTION
      ═══════════════════════════════════════ */}
      <section id="integrations" className="relative py-28 px-6 lg:px-8" style={{ background: '#030308' }}>
        <div
          className="absolute top-0 inset-x-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(0,255,136,0.3), transparent)' }}
        />

        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ background: 'rgba(0,102,255,0.1)', color: '#4d94ff', border: '1px solid rgba(0,102,255,0.25)' }}
            >
              Integrations
            </span>
            <h2
              className="font-display font-bold text-white"
              style={{ fontSize: 'clamp(32px,4.5vw,52px)', letterSpacing: '-0.02em' }}
            >
              Connects With Your Stack
            </h2>
            <p className="mt-4 max-w-md mx-auto" style={{ color: '#8888aa' }}>
              Native integrations with the tools your business already uses. Setup in minutes.
            </p>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-9 gap-4">
            {[
              { name: 'Twilio', color: '#F22F46' },
              { name: 'HubSpot', color: '#FF7A59' },
              { name: 'Salesforce', color: '#00A1E0' },
              { name: 'Google\nCalendar', color: '#4285F4' },
              { name: 'Stripe', color: '#635BFF' },
              { name: 'Slack', color: '#4A154B' },
              { name: 'Gmail', color: '#EA4335' },
              { name: 'Zapier', color: '#FF4A00' },
              { name: 'Discord', color: '#5865F2' },
            ].map((intg) => (
              <div
                key={intg.name}
                className="integration-card flex flex-col items-center justify-center gap-2 rounded-2xl p-4 transition-all duration-300 cursor-pointer"
                style={{
                  background: 'rgba(10,10,15,0.9)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  aspectRatio: '1',
                }}
              >
                {/* Color dot */}
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ background: intg.color, boxShadow: `0 0 8px ${intg.color}80` }}
                />
                <span
                  className="text-xs font-semibold text-center leading-tight whitespace-pre-line"
                  style={{ color: '#ccccdd' }}
                >
                  {intg.name}
                </span>
              </div>
            ))}
          </div>

          {/* "And more" */}
          <p className="text-center mt-8 text-sm" style={{ color: '#8888aa' }}>
            + 150 more via REST API &amp; webhooks
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          7. PRICING SECTION
      ═══════════════════════════════════════ */}
      <section id="pricing" className="relative py-28 px-6 lg:px-8" style={{ background: '#000000' }}>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 50% 40% at 50% 60%, rgba(0,102,255,0.05) 0%, transparent 70%)',
          }}
        />

        <div className="mx-auto max-w-6xl relative">
          <div className="text-center mb-16">
            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ background: 'rgba(0,102,255,0.1)', color: '#4d94ff', border: '1px solid rgba(0,102,255,0.25)' }}
            >
              Transparent Pricing
            </span>
            <h2
              className="font-display font-bold text-white"
              style={{ fontSize: 'clamp(32px,4.5vw,52px)', letterSpacing: '-0.02em' }}
            >
              Simple, Predictable Pricing
            </h2>
            <p className="mt-4 max-w-md mx-auto" style={{ color: '#8888aa' }}>
              No hidden fees. Cancel anytime. Scale up as you grow.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {[
              {
                name: 'STARTER',
                price: '$97',
                period: '/mo',
                desc: 'Perfect for small businesses getting started with AI.',
                popular: false,
                color: '#4d94ff',
                features: [
                  '500 AI minutes/mo',
                  '1 phone number',
                  'Live chat widget',
                  'Basic CRM',
                  'Email support',
                  'Standard analytics',
                ],
              },
              {
                name: 'PROFESSIONAL',
                price: '$297',
                period: '/mo',
                desc: 'For growing teams that need more power and flexibility.',
                popular: true,
                color: '#00ff88',
                features: [
                  '2,000 AI minutes/mo',
                  '3 phone numbers',
                  'Advanced CRM + HubSpot',
                  'Google Calendar sync',
                  'Custom AI personality',
                  'Priority support',
                  'Advanced analytics',
                ],
              },
              {
                name: 'ENTERPRISE',
                price: '$797',
                period: '/mo',
                desc: 'Unlimited capacity with white-glove onboarding and SLA.',
                popular: false,
                color: '#a855f7',
                features: [
                  'Unlimited AI minutes',
                  '10 phone numbers',
                  'White-label option',
                  'Salesforce integration',
                  'Custom voice clone',
                  'Dedicated account manager',
                  'SLA guarantee',
                  'Custom integrations',
                ],
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className="pricing-card relative rounded-2xl transition-all duration-300"
                style={{
                  background: plan.popular ? 'rgba(0,255,136,0.04)' : 'rgba(10,10,15,0.9)',
                  border: plan.popular ? '1px solid rgba(0,255,136,0.35)' : '1px solid rgba(255,255,255,0.08)',
                  boxShadow: plan.popular ? '0 0 40px rgba(0,255,136,0.1), inset 0 1px 0 rgba(0,255,136,0.15)' : 'none',
                  marginTop: plan.popular ? '0' : '0',
                }}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span
                      className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase"
                      style={{
                        background: 'linear-gradient(135deg, #00cc6a, #00ff88)',
                        color: '#000000',
                        boxShadow: '0 4px 16px rgba(0,255,136,0.4)',
                      }}
                    >
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="p-8">
                  {/* Plan name */}
                  <div className="font-display font-bold text-xs tracking-widest uppercase mb-2" style={{ color: plan.color }}>
                    {plan.name}
                  </div>

                  {/* Price */}
                  <div className="flex items-end gap-1 mb-2">
                    <span className="font-display font-bold text-white" style={{ fontSize: '48px', letterSpacing: '-0.03em', lineHeight: 1 }}>
                      {plan.price}
                    </span>
                    <span className="text-sm mb-2" style={{ color: '#8888aa' }}>{plan.period}</span>
                  </div>

                  <p className="text-sm mb-8" style={{ color: '#8888aa' }}>{plan.desc}</p>

                  {/* CTA */}
                  <a
                    href="/dashboard"
                    className="block text-center py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 mb-8"
                    style={
                      plan.popular
                        ? {
                            background: 'linear-gradient(135deg, #00cc6a, #00ff88)',
                            color: '#000000',
                            boxShadow: '0 4px 20px rgba(0,255,136,0.35)',
                          }
                        : {
                            background: 'rgba(255,255,255,0.06)',
                            color: '#ffffff',
                            border: `1px solid ${plan.color}40`,
                          }
                    }
                  >
                    Get Started
                  </a>

                  {/* Features */}
                  <ul className="space-y-3">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <div
                          className="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ background: `${plan.color}20`, border: `1px solid ${plan.color}50` }}
                        >
                          <svg width="8" height="8" viewBox="0 0 12 12" fill="none">
                            <path d="M2 6l3 3 5-5" stroke={plan.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        <span className="text-sm" style={{ color: '#ccccdd' }}>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          8. TESTIMONIALS
      ═══════════════════════════════════════ */}
      <section className="relative py-28 px-6 lg:px-8" style={{ background: '#030308' }}>
        <div
          className="absolute top-0 inset-x-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(0,102,255,0.3), transparent)' }}
        />

        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ background: 'rgba(0,102,255,0.1)', color: '#4d94ff', border: '1px solid rgba(0,102,255,0.25)' }}
            >
              Customer Stories
            </span>
            <h2
              className="font-display font-bold text-white"
              style={{ fontSize: 'clamp(32px,4.5vw,52px)', letterSpacing: '-0.02em' }}
            >
              Loved by 10,000+ Businesses
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                initials: 'MR',
                name: 'Marcus Rodriguez',
                role: 'CEO, Apex Legal',
                color: '#0066ff',
                quote:
                  'NEXACORP transformed our intake process. We went from missing 40% of after-hours calls to capturing every single lead. Revenue up 3x in 90 days.',
                stars: 5,
              },
              {
                initials: 'SK',
                name: 'Sophia Kim',
                role: 'Founder, MedSpark Clinic',
                color: '#00ff88',
                quote:
                  'The voice AI is indistinguishable from a real receptionist. Patients love the instant responses, and our booking rate doubled within the first week.',
                stars: 5,
              },
              {
                initials: 'JT',
                name: 'James Thompson',
                role: 'Director of Sales, TerraRealty',
                color: '#a855f7',
                quote:
                  "We handle 800+ inquiries a month with a team of 3. NEXACORP qualifies every lead so we only spend time on buyers who are ready to close.",
                stars: 5,
              },
            ].map((t) => (
              <div
                key={t.name}
                className="testimonial-card rounded-2xl p-6 transition-all duration-300"
                style={{
                  background: 'rgba(10,10,15,0.9)',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#FFB800">
                      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm leading-relaxed mb-6" style={{ color: '#ccccdd' }}>
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
                    style={{ background: `${t.color}25`, border: `1px solid ${t.color}50`, color: t.color }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{t.name}</div>
                    <div className="text-xs" style={{ color: '#8888aa' }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          9. CTA SECTION
      ═══════════════════════════════════════ */}
      <section className="relative py-28 px-6 lg:px-8 overflow-hidden" style={{ background: '#000000' }}>
        {/* Background radial */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(0,102,255,0.1) 0%, rgba(0,255,136,0.04) 50%, transparent 70%)',
          }}
        />
        {/* Grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(0,102,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,102,255,0.08) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />

        <div className="mx-auto max-w-3xl relative text-center">
          <h2
            className="font-display font-bold mb-6"
            style={{
              fontSize: 'clamp(36px,5vw,60px)',
              letterSpacing: '-0.03em',
              background: 'linear-gradient(135deg, #ffffff 0%, rgba(255,255,255,0.8) 40%, #00ff88 70%, #0066ff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Ready to Transform Your Business?
          </h2>
          <p className="text-base mb-10" style={{ color: '#8888aa' }}>
            Join 10,000+ businesses that trust NEXACORP to run their front desk.
            Start your 14-day free trial — no credit card required.
          </p>

          {/* Email + CTA */}
          <div
            className="flex flex-col sm:flex-row gap-3 p-2 rounded-2xl max-w-lg mx-auto"
            style={{
              background: 'rgba(10,10,15,0.9)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <input
              type="email"
              placeholder="Enter your business email"
              className="cta-input flex-1 bg-transparent px-4 py-3 text-sm text-white rounded-xl transition-all duration-200"
              style={{ border: '1px solid rgba(255,255,255,0.08)', outline: 'none' }}
            />
            <button
              className="btn-green-glow px-6 py-3 rounded-xl font-semibold text-sm whitespace-nowrap transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, #00cc6a, #00ff88)',
                color: '#000000',
              }}
            >
              Get Started Free →
            </button>
          </div>

          <p className="mt-4 text-xs" style={{ color: '#8888aa' }}>
            Free 14-day trial · No credit card · Cancel anytime
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          10. FOOTER
      ═══════════════════════════════════════ */}
      <footer
        className="relative pt-16 pb-8 px-6 lg:px-8"
        style={{
          background: '#030308',
          borderTop: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                  <polygon points="18,2 34,10 34,26 18,34 2,26 2,10" fill="url(#hex-grad-footer)" stroke="rgba(0,255,136,0.4)" strokeWidth="0.5" />
                  <defs>
                    <linearGradient id="hex-grad-footer" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#0066ff" />
                      <stop offset="1" stopColor="#00ff88" />
                    </linearGradient>
                  </defs>
                  <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="11" fontWeight="700" fontFamily="Space Grotesk, Inter, sans-serif">NX</text>
                </svg>
                <span className="font-display font-bold text-white text-lg" style={{ letterSpacing: '-0.02em' }}>NEXACORP</span>
              </div>
              <p className="text-sm leading-relaxed max-w-xs" style={{ color: '#8888aa' }}>
                Innovating the Future of Business Technology. AI-powered receptionists for the modern enterprise.
              </p>
              {/* Social icons */}
              <div className="flex gap-3 mt-6">
                {[
                  { label: 'X / Twitter', path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
                  { label: 'LinkedIn', path: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href="#"
                    aria-label={s.label}
                    className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: '#8888aa' }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.color = '#ffffff';
                      (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,102,255,0.4)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.color = '#8888aa';
                      (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)';
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d={s.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            {[
              {
                title: 'Product',
                links: ['Features', 'Pricing', 'Changelog', 'Roadmap', 'Status'],
              },
              {
                title: 'Company',
                links: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
              },
              {
                title: 'Legal',
                links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR', 'Security'],
              },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-semibold tracking-widest uppercase mb-5" style={{ color: '#ffffff' }}>
                  {col.title}
                </h4>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm transition-colors duration-200"
                        style={{ color: '#8888aa' }}
                        onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#ffffff')}
                        onMouseLeave={(e) => ((e.target as HTMLElement).style.color = '#8888aa')}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div
            className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8"
            style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
          >
            <p className="text-xs" style={{ color: '#8888aa' }}>
              &copy; 2024 NEXACORP. All rights reserved.
            </p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#00ff88]" style={{ boxShadow: '0 0 6px #00ff88' }} />
              <span className="text-xs" style={{ color: '#8888aa' }}>All systems operational</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
