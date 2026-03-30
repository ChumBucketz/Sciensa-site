import { Link } from 'react-router-dom';
import { DashboardMockup, PolicyMockup } from '../components/ui/Mockups';

function FeatureRow({ title, body, cta, ctaLink, mockup, reverse = false, tag }: any) {
  return (
    <section style={{ padding: '80px 0', background: '#fff', borderTop: '1px solid var(--color-border-subtle)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16`}>
          {/* Text */}
          <div style={{ flex: '0 0 auto', maxWidth: 480 }}>
            {tag && <span className="tag-pill" style={{ marginBottom: 16, display: 'inline-block' }}>{tag}</span>}
            <h2 style={{ fontWeight: 800, fontSize: 'clamp(28px,3.5vw,42px)', letterSpacing: '-0.022em', color: 'var(--color-text-main)', lineHeight: 1.15, marginBottom: 18 }}>
              {title}
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.75, color: 'var(--color-text-muted)', marginBottom: 32 }}>
              {body}
            </p>
            <Link to={ctaLink} className="btn-purple inline-block" style={{ fontSize: 14, padding: '12px 26px', borderRadius: 8, textDecoration: 'none' }}>
              {cta}
            </Link>
          </div>

          {/* Mockup */}
          <div style={{ flex: 1, width: '100%' }}>
            {mockup}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const logos = ['Goldman Sachs', 'Pfizer', 'Amazon', 'Nestlé', 'Siemens', 'Allianz'];
  
  const stats = [
    { label: 'Inference speed',    val: '3ms',   sub: 'p99 latency' },
    { label: 'Model uptime',       val: '99.98%', sub: 'enterprise SLA' },
    { label: 'Cost reduction',     val: '62%',   sub: 'vs cloud baseline' },
  ];

  const gridCards = [
    {
      title: 'Deploy Once. Scale Everywhere.',
      desc: 'Push any model — open source or proprietary — to any cloud or on-prem environment from a single control plane.',
    },
    {
      title: 'Govern Every Output.',
      desc: 'Define compliance rules once and enforce them automatically across every model, every pipeline, every response.',
    },
    {
      title: 'Monitor in Real Time.',
      desc: 'Live observability into cost, performance, and safety metrics with instant alerts and automated remediation.',
    },
  ];

  const channels = [
    { icon: '⚡', label: 'Real-Time APIs' },
    { icon: '🧠', label: 'LLM Pipelines' },
    { icon: '📊', label: 'Data Streams' },
    { icon: '🔒', label: 'Secure Enclaves' },
    { icon: '☁️', label: 'Multi-Cloud' },
    { icon: '🤖', label: 'Agentic Workflows' },
  ];

  const featuresInfra = [
    'Multi-cloud and on-prem deployment',
    'SOC 2 Type II & ISO 27001 certified',
    'GDPR, HIPAA, and FedRAMP ready',
    'Role-based access with full audit trail',
    'Private model hosting with data isolation',
  ];

  const complianceStats = [
    { val: 'SOC 2',   label: 'Type II Certified' },
    { val: 'ISO',     label: '27001 Certified'   },
    { val: 'GDPR',    label: 'Compliant'         },
    { val: 'HIPAA',   label: 'Ready'             },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* ─── HERO ─── */}
      <section className="hero-bg relative overflow-hidden" style={{ paddingTop: 160, paddingBottom: 110, minHeight: 600 }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(167,139,250,.18), transparent)', pointerEvents: 'none' }}/>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="fi" style={{ marginBottom: 24 }}>
            <span className="tag-pill" style={{ background: 'rgba(167,139,250,.2)', color: '#DDD6FE', border: '1px solid rgba(167,139,250,.3)', fontSize: 13, padding: '6px 16px' }}>
              ✦ The AI Transformation Platform
            </span>
          </div>

          <h1 className="fi2" style={{ fontWeight: 800, fontSize: 'clamp(42px,6.5vw,84px)', lineHeight: 1.06, letterSpacing: '-0.03em', color: '#fff', marginBottom: 24 }}>
            The Enterprise<br/>
            <span style={{ color: 'var(--color-accent)' }}>AI Platform</span>
          </h1>

          <p className="fi3" style={{ fontSize: 18, lineHeight: 1.6, color: 'rgba(255,255,255,.7)', maxWidth: 640, margin: '24px auto 40px', fontWeight: 400 }}>
            Build, deploy, and govern AI systems at enterprise scale. From strategy to production — all in one intelligent platform.
          </p>

          <div className="fi3 flex flex-wrap gap-4 justify-center">
            <Link to="/contact" className="btn-solid-white" style={{ fontSize: 16, padding: '14px 32px', borderRadius: 10, textDecoration: 'none' }}>
              Get started free
            </Link>
            <Link to="/contact" className="btn-ghost-white" style={{ fontSize: 16, padding: '14px 32px', borderRadius: 10, textDecoration: 'none' }}>
              Request a demo &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* ─── LOGO BAR ─── */}
      <section style={{ background: 'var(--color-surface)', borderBottom: '1px solid var(--color-border-subtle)', padding: '36px 0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p style={{ textAlign: 'center', fontSize: 12, fontWeight: 700, color: 'var(--color-text-subtle)', letterSpacing: '.12em', marginBottom: 24 }}>
            SCALING AI TEAMS AT
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8">
            {logos.map(l => (
              <div key={l} className="logo-box" style={{ width: 130, height: 44, background: '#F3F4F6' }}>{l}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PERFORMANCE LAYER ─── */}
      <section style={{ padding: '96px 0 80px', background: '#fff' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 style={{ fontWeight: 800, fontSize: 'clamp(32px,4vw,48px)', letterSpacing: '-0.02em', color: 'var(--color-text-main)', marginBottom: 12 }}>
            Enterprise-Grade AI Performance Layer
          </h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 18, lineHeight: 1.7, maxWidth: 600, marginBottom: 56 }}>
            Infrastructure built for speed, reliability, and compliance — so your team ships faster without compromise.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
            {stats.map(({ label, val, sub }) => (
              <div key={label} className="lift p-8 rounded-[20px]" style={{ border: '1px solid var(--color-border-subtle)', background: 'var(--color-surface)' }}>
                <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-text-subtle)', letterSpacing: '.06em', marginBottom: 16 }}>{label.toUpperCase()}</p>
                <p style={{ fontWeight: 800, fontSize: 52, letterSpacing: '-0.03em', color: 'var(--color-text-main)', lineHeight: 1 }}>{val}</p>
                <p style={{ color: 'var(--color-text-subtle)', fontSize: 14, marginTop: 8, fontWeight: 500 }}>{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURE ROWS ─── */}
      <FeatureRow
        tag="Model Management"
        title="Deploy Once. Govern Everywhere."
        body="Manage every AI model — open source or proprietary — from a single control plane. Set governance policies once and enforce them across every deployment, automatically."
        cta="See how it works &rarr;"
        ctaLink="/capabilities#registry"
        mockup={<DashboardMockup variant="a"/>}
        reverse={false}
      />

      <FeatureRow
        tag="Policy Engine"
        title="Configure Policies. Enforce Instantly."
        body="Define compliance rules, content guardrails, and cost budgets in plain language. Sciensa enforces them in real time — on every prompt, every response, every model."
        cta="Explore the policy engine &rarr;"
        ctaLink="/capabilities#policy"
        mockup={<PolicyMockup/>}
        reverse={true}
      />

      <FeatureRow
        tag="Observability"
        title="Monitor Everything. Control Everything."
        body="Full-stack observability into cost, performance, and safety metrics across every AI system. Instant alerts, automated remediation, and a complete audit trail for compliance."
        cta="View observability features &rarr;"
        ctaLink="/capabilities#observability"
        mockup={<DashboardMockup variant="b"/>}
        reverse={false}
      />

      {/* ─── TRANSFORM GRID ─── */}
      <section style={{ padding: '112px 0', background: '#fff', borderTop: '1px solid var(--color-border-subtle)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 style={{ fontWeight: 800, fontSize: 'clamp(32px,4vw,48px)', letterSpacing: '-0.022em', color: 'var(--color-text-main)', marginBottom: 12, textAlign: 'center' }}>
            What AI Transformation Looks Like
          </h2>
          <p style={{ color: 'var(--color-text-subtle)', fontSize: 18, textAlign: 'center', maxWidth: 540, margin: '0 auto 64px' }}>
            The Sciensa platform handles the complexity — so your team focuses on impact.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {gridCards.map(({ title, desc }, i) => (
              <div key={i} className="lift p-4" style={{ display: 'flex', flexDirection: 'column' }}>
                <div className="grid-card" style={{ height: 200, marginBottom: 24, overflow: 'hidden', position: 'relative' }}>
                  {/* Decorative Elements inside Grid Card */}
                  <div style={{ position: 'absolute', inset: 16 }}>
                    <div style={{ background: 'rgba(255,255,255,.7)', borderRadius: 8, padding: '12px', marginBottom: 10, border: '1px solid rgba(167,139,250,.2)' }}>
                      <div style={{ height: 10, width: '70%', background: 'rgba(124,58,237,.2)', borderRadius: 4, marginBottom: 8 }}/>
                      <div style={{ height: 8, width: '45%', background: 'rgba(124,58,237,.1)', borderRadius: 4 }}/>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,.7)', borderRadius: 8, padding: '12px', marginBottom: 10, border: '1px solid rgba(167,139,250,.2)' }}>
                      <div style={{ height: 10, width: '55%', background: 'rgba(124,58,237,.2)', borderRadius: 4, marginBottom: 8 }}/>
                      <div style={{ height: 8, width: '80%', background: 'rgba(124,58,237,.1)', borderRadius: 4 }}/>
                    </div>
                  </div>
                </div>

                <h3 style={{ fontWeight: 800, fontSize: 18, color: 'var(--color-text-main)', letterSpacing: '-0.01em', marginBottom: 10 }}>{title}</h3>
                <p style={{ fontSize: 15, color: 'var(--color-text-muted)', lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SEE IT WORK ─── */}
      <section style={{ padding: '112px 0', background: '#fff', borderTop: '1px solid var(--color-border-subtle)' }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 style={{ fontWeight: 800, fontSize: 'clamp(32px,4vw,48px)', letterSpacing: '-0.022em', color: 'var(--color-text-main)', marginBottom: 14 }}>
            See It Work
          </h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 18, maxWidth: 600, margin: '0 auto 48px' }}>
            Watch how Sciensa deploys a production AI pipeline in minutes. Compliance-ready from the first inference. Zero compromises.
          </p>

          <div className="lift" style={{ borderRadius: 24, overflow: 'hidden', border: '1px solid #EDE9FE', background: 'linear-gradient(145deg,#F5F3FF,#FDF4FF)', aspectRatio: '16/9', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 32px rgba(124,58,237,.4)', cursor: 'pointer', transition: 'transform .2s' }}
                 onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.08)')}
                 onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}>
              <svg width="28" height="28" viewBox="0 0 22 22" fill="none">
                <path d="M8 6l10 5-10 5V6z" fill="white"/>
              </svg>
            </div>

            <div style={{ position: 'absolute', top: 32, left: 32, right: 32, display: 'flex', gap: 12, opacity: .35 }}>
              {[80, 100, 160, 120].map((w, i) => (
                <div key={i} style={{ height: 8, width: w, background: 'var(--color-primary)', borderRadius: 99 }}/>
              ))}
            </div>
            <div style={{ position: 'absolute', bottom: 32, left: 32, right: 32, height: 48, background: 'rgba(124,58,237,.08)', borderRadius: 12, opacity: .5 }}/>
          </div>
        </div>
      </section>

      {/* ─── CHANNELS ─── */}
      <section className="section-dark" style={{ padding: '112px 0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-start lg:items-center">
            <div style={{ flex: '0 0 auto', maxWidth: 460 }}>
              <h2 style={{ fontWeight: 800, fontSize: 'clamp(36px,4.5vw,56px)', letterSpacing: '-0.025em', color: '#fff', lineHeight: 1.1, marginBottom: 20 }}>
                Every Model.<br/>
                Every Pipeline.<br/>
                <span style={{ color: 'var(--color-accent)' }}>Governed.</span>
              </h2>
              <p style={{ color: 'rgba(255,255,255,.5)', fontSize: 18, lineHeight: 1.75 }}>
                Sciensa wraps every AI touchpoint with real-time enforcement — so compliance is never an afterthought.
              </p>
            </div>

            <div style={{ flex: 1, width: '100%' }}>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {channels.map(({ icon, label }) => (
                  <div key={label} className="channel-chip" style={{ padding: '20px', borderRadius: 16, display: 'flex', alignItems: 'center', gap: 14 }}>
                    <span style={{ fontSize: 24 }}>{icon}</span>
                    <span style={{ fontSize: 15, fontWeight: 600 }}>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── INFRASTRUCTURE ─── */}
      <section style={{ padding: '112px 0', background: '#fff' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div style={{ flex: '0 0 auto', maxWidth: 440 }}>
              <span className="tag-pill" style={{ marginBottom: 16, display: 'inline-block' }}>Infrastructure</span>
              <h2 style={{ fontWeight: 800, fontSize: 'clamp(32px,4vw,46px)', letterSpacing: '-0.022em', color: 'var(--color-text-main)', lineHeight: 1.15, marginBottom: 18 }}>
                Build on Sciensa<br/>AI Infrastructure
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.75, color: 'var(--color-text-muted)', marginBottom: 32 }}>
                Our platform gives enterprise teams complete control over AI deployments — with security, governance, and scale baked in from day one.
              </p>
              <Link to="/capabilities#infra" className="btn-purple inline-block" style={{ fontSize: 15, padding: '12px 28px', borderRadius: 8, textDecoration: 'none' }}>
                View infrastructure docs &rarr;
              </Link>
            </div>

            <div className="infra-card lift" style={{ flex: 1, padding: '48px 40px', width: '100%', minHeight: 360 }}>
              <p style={{ fontSize: 14, fontWeight: 800, color: 'var(--color-primary)', letterSpacing: '.08em', marginBottom: 28 }}>ENTERPRISE CAPABILITIES</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {featuresInfra.map((f, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{ width: 26, height: 26, borderRadius: '50%', background: '#EDE9FE', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <svg width="14" height="14" viewBox="0 0 11 11" fill="none">
                         <path d="M2 5.5l2.5 2.5 4.5-5" stroke="var(--color-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span style={{ fontSize: 16, color: '#374151', fontWeight: 600 }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── REGULATED ─── */}
      <section style={{ padding: '112px 0', background: 'var(--color-surface)', borderTop: '1px solid var(--color-border-subtle)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
            <div style={{ flex: '0 0 auto', maxWidth: 480 }}>
              <h2 style={{ fontWeight: 800, fontSize: 'clamp(32px,4vw,46px)', letterSpacing: '-0.022em', color: 'var(--color-text-main)', lineHeight: 1.15, marginBottom: 18 }}>
                Engineered for Regulated Institutions
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.75, color: 'var(--color-text-muted)', marginBottom: 32 }}>
                Build Sciensa into your stack with confidence — our platform meets the compliance requirements of the world's most scrutinised industries including FSI, Healthcare, and Government.
              </p>
              <Link to="/security" className="btn-outline inline-block" style={{ fontSize: 15, padding: '12px 28px', borderRadius: 8, textDecoration: 'none' }}>
                Read security overview &rarr;
              </Link>
            </div>

            <div style={{ flex: 1, width: '100%' }}>
              <div className="grid grid-cols-2 gap-6">
                {complianceStats.map(({ val, label }) => (
                  <div key={val} className="lift" style={{ background: '#fff', border: '1px solid var(--color-border-subtle)', borderRadius: 16, padding: '32px 24px' }}>
                    <p style={{ fontWeight: 800, fontSize: 32, color: 'var(--color-primary)', letterSpacing: '-0.02em', marginBottom: 6 }}>{val}</p>
                    <p style={{ fontSize: 14, color: 'var(--color-text-subtle)', fontWeight: 600 }}>{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ─── */}
      <section className="cta-bg" style={{ padding: '96px 0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 13, fontWeight: 800, color: 'rgba(255,255,255,.6)', letterSpacing: '.12em', marginBottom: 16 }}>GET STARTED TODAY</p>
              <h2 style={{ fontWeight: 800, fontSize: 'clamp(36px,4.5vw,56px)', color: '#fff', letterSpacing: '-0.025em', lineHeight: 1.1, marginBottom: 20 }}>
                See Sciensa On Your<br/>AI Infrastructure
              </h2>
              <p style={{ fontSize: 18, color: 'rgba(255,255,255,.7)', lineHeight: 1.7, maxWidth: 460, marginBottom: 36 }}>
                Run Sciensa alongside your existing stack in minutes. No rip-and-replace required. Compliance and governance from the first deployment.
              </p>
              <Link to="/contact" className="btn-solid-white inline-block" style={{ fontSize: 16, padding: '14px 32px', borderRadius: 10, textDecoration: 'none' }}>
                Request demo &rarr;
              </Link>
            </div>

            <div style={{ flex: '0 0 auto', width: '100%', maxWidth: 400, background: 'rgba(255,255,255,.1)', borderRadius: 24, border: '1px solid rgba(255,255,255,.15)', padding: '36px', backdropFilter: 'blur(16px)' }}>
              <p style={{ fontSize: 13, fontWeight: 800, color: 'rgba(255,255,255,.6)', letterSpacing: '.1em', marginBottom: 24 }}>QUICK DEPLOYMENT</p>
              {[
                { step: '1', text: 'Connect your AI models' },
                { step: '2', text: 'Define compliance policies' },
                { step: '3', text: 'Deploy to production' },
              ].map(({ step, text }) => (
                <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(255,255,255,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>{step}</span>
                  </div>
                  <span style={{ fontSize: 16, color: 'rgba(255,255,255,.9)', fontWeight: 600 }}>{text}</span>
                </div>
              ))}
              <Link to="/contact" className="btn-ghost-white flex items-center justify-center w-full" style={{ marginTop: 12, padding: '14px', borderRadius: 10, fontSize: 15, fontWeight: 700, textDecoration: 'none' }}>
                Early Beta Demo &rarr;
              </Link>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
