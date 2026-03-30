import { Link } from 'react-router-dom';
import { ArrowRight, Quote } from 'lucide-react';

export default function Cases() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="hero-bg relative pt-40 pb-32 overflow-hidden text-white">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="fi tag-pill mb-6">Customer Cases</span>
          <h1 className="fi2 text-5xl md:text-7xl font-display font-bold tracking-tight mb-8 leading-tight">
            Results That Speak for Themselves
          </h1>
          <p className="fi3 text-xl md:text-2xl text-card-lavender/90 leading-relaxed mb-4">
            Real enterprise deployments. Real exponential impact. Backed by numbers — not claims.
          </p>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="py-24 bg-white border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-display font-bold text-text-main mb-6">Impact Across Our Customer Base</h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto mb-16">
            Aggregated outcomes from Sciensa deployments in production.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 divide-y md:divide-y-0 md:divide-x divide-border-subtle">
            <div className="flex flex-col items-center pt-8 md:pt-0">
              <span className="text-6xl font-display font-bold text-primary mb-2">150+</span>
              <span className="font-semibold text-text-main">AI deployments</span>
              <span className="text-sm text-text-subtle">in production globally</span>
            </div>
            <div className="flex flex-col items-center pt-8 md:pt-0">
              <span className="text-6xl font-display font-bold text-primary mb-2">45%</span>
              <span className="font-semibold text-text-main">Avg efficiency gain</span>
              <span className="text-sm text-text-subtle">across all customers</span>
            </div>
            <div className="flex flex-col items-center pt-8 md:pt-0">
              <span className="text-6xl font-display font-bold text-primary mb-2">$200M+</span>
              <span className="font-semibold text-text-main">Business value created</span>
              <span className="text-sm text-text-subtle">measured across cases</span>
            </div>
          </div>
        </div>
      </section>

      {/* Cases List */}
      <section className="py-24 bg-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          
          {/* Financial Case */}
          <div className="bg-white rounded-[2.5rem] p-8 md:p-14 shadow-xl border border-border-subtle hover:shadow-2xl transition-shadow flex flex-col gap-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary font-bold text-xs uppercase tracking-wider">Financial Services</span>
              <span className="px-4 py-1.5 rounded-full bg-surface border border-border-subtle text-text-muted font-bold text-xs uppercase tracking-wider">ML Platform</span>
            </div>
            <div>
              <p className="font-bold text-text-subtle mb-3 tracking-widest uppercase text-xs">Global Tier-1 Bank</p>
              <h3 className="text-3xl md:text-5xl font-display font-bold text-text-main leading-tight mb-8">
                AI-powered fraud detection platform cut fraudulent transactions by 78% in real time.
              </h3>
              <p className="text-lg text-text-muted leading-relaxed mb-10">
                A major global bank was losing $15M+ annually to sophisticated fraud patterns that rule-based systems could not detect. Sciensa deployed a real-time ML inference pipeline — processing 40,000 transactions per second with 3ms p99 latency — that cut fraud rates by 78% in the first 90 days without increasing false positives.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-10 border-y border-border-subtle">
               <div>
                  <span className="block text-4xl font-display font-bold text-primary mb-2">78%</span>
                  <span className="text-sm font-medium text-text-muted">Fraud reduction</span>
               </div>
               <div>
                  <span className="block text-4xl font-display font-bold text-primary mb-2">$12M</span>
                  <span className="text-sm font-medium text-text-muted">Annual savings</span>
               </div>
               <div>
                  <span className="block text-4xl font-display font-bold text-primary mb-2">3ms</span>
                  <span className="text-sm font-medium text-text-muted">Detection latency</span>
               </div>
               <div>
                  <span className="block text-4xl font-display font-bold text-primary mb-2">40K</span>
                  <span className="text-sm font-medium text-text-muted">Transactions/sec</span>
               </div>
            </div>
            <div className="bg-surface rounded-3xl p-8 md:p-10 relative mt-4">
               <Quote className="absolute top-8 left-8 w-10 h-10 text-primary/10" />
               <p className="text-xl font-medium text-text-main italic relative z-10 pl-12 mb-6">
                 "Sciensa gave us the speed we needed without sacrificing the explainability our regulators require."
               </p>
               <p className="text-sm text-text-subtle pl-12 font-bold uppercase tracking-wider">— Chief Risk Officer</p>
            </div>
            <Link to="/contact" className="inline-flex items-center text-primary font-bold hover:text-primary-dark transition-colors group mt-4">
              Read full case <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Healthcare Case */}
          <div className="bg-white rounded-[2.5rem] p-8 md:p-14 shadow-xl border border-border-subtle hover:shadow-2xl transition-shadow flex flex-col gap-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary font-bold text-xs uppercase tracking-wider">Healthcare</span>
              <span className="px-4 py-1.5 rounded-full bg-surface border border-border-subtle text-text-muted font-bold text-xs uppercase tracking-wider">Predictive AI</span>
            </div>
            <div>
              <p className="font-bold text-text-subtle mb-3 tracking-widest uppercase text-xs">National Healthcare Network</p>
              <h3 className="text-3xl md:text-5xl font-display font-bold text-text-main leading-tight mb-8">
                Predictive readmission system increased care efficiency by 45% across 120,000+ patients.
              </h3>
              <p className="text-lg text-text-muted leading-relaxed mb-10">
                A national healthcare provider needed to reduce costly patient readmissions while improving care quality. Sciensa deployed a HIPAA-compliant predictive AI system that identifies high-risk patients at discharge — enabling care teams to intervene early and reduce 30-day readmission rates by 30%.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-10 border-y border-border-subtle">
               <div>
                  <span className="block text-4xl font-display font-bold text-primary mb-2">45%</span>
                  <span className="text-sm font-medium text-text-muted">Efficiency gain</span>
               </div>
               <div>
                  <span className="block text-4xl font-display font-bold text-primary mb-2">30%</span>
                  <span className="text-sm font-medium text-text-muted">Readmissions down</span>
               </div>
               <div>
                  <span className="block text-4xl font-display font-bold text-primary mb-2">120K+</span>
                  <span className="text-sm font-medium text-text-muted">Patients served</span>
               </div>
               <div>
                  <span className="block text-4xl font-display font-bold text-primary mb-2">$8M</span>
                  <span className="text-sm font-medium text-text-muted">Cost avoidance</span>
               </div>
            </div>
            <div className="bg-surface rounded-3xl p-8 md:p-10 relative mt-4">
               <Quote className="absolute top-8 left-8 w-10 h-10 text-primary/10" />
               <p className="text-xl font-medium text-text-main italic relative z-10 pl-12 mb-6">
                 "We needed AI we could trust with patient data. Sciensa delivered both the performance and the compliance our team required."
               </p>
               <p className="text-sm text-text-subtle pl-12 font-bold uppercase tracking-wider">— Chief Medical Info Officer</p>
            </div>
            <Link to="/contact" className="inline-flex items-center text-primary font-bold hover:text-primary-dark transition-colors group mt-4">
              Read full case <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-bg py-24 text-center text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
           <p style={{ fontSize: 13, fontWeight: 800, color: 'rgba(255,255,255,.6)', letterSpacing: '.12em', marginBottom: 16 }}>YOUR CASE NEXT</p>
           <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Ready to Build Your Own Story?</h2>
           <p className="text-lg text-white/70 mb-10 leading-relaxed">
             Tell us about your use case. Our team will design an AI deployment plan tailored to your industry, stack, and compliance requirements.
           </p>
           <Link to="/contact" className="btn-solid-white inline-flex items-center justify-center px-8 py-4 rounded-xl">
             Start your transformation &rarr;
           </Link>
        </div>
      </section>
    </div>
  );
}
