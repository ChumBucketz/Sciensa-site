import { Link } from 'react-router-dom';
import { ArrowRight, Building2, HeartPulse, Landmark, ShoppingBag, Factory, Truck } from 'lucide-react';

export default function Industries() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="hero-bg relative pt-40 pb-32 overflow-hidden text-white">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="fi tag-pill mb-6">Industries</span>
          <h1 className="fi2 text-5xl md:text-7xl font-display font-bold tracking-tight mb-8 leading-tight">
            AI That Works in the Real World
          </h1>
          <p className="fi3 text-xl md:text-2xl text-card-lavender/90 leading-relaxed mb-4">
            Every industry has its own rules, risks, and rhythms. Sciensa is purpose-built to meet each one.
          </p>
        </div>
      </section>

      {/* Industries Overview Grid */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
             <span className="text-xs font-bold tracking-widest text-text-subtle uppercase mb-4 block">Where We Operate</span>
             <h2 className="text-4xl md:text-5xl font-display font-bold text-text-main mb-6">Transforming Regulated and Complex Industries</h2>
             <p className="text-lg text-text-muted max-w-2xl mx-auto">
               Our platform adapts to the operational realities of each sector — delivering AI that is fast, compliant, and built to scale.
             </p>
           </div>
           
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
             
             {/* Financial Services */}
             <div className="bg-white rounded-[2rem] p-10 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-border-subtle group hover:border-primary/30 transition-all flex flex-col">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform">
                  <Building2 size={32} />
                </div>
                <h3 className="text-3xl font-display font-bold text-text-main mb-2">Financial Services</h3>
                <p className="text-primary font-medium mb-6">Reinventing Financial Intelligence with AI</p>
                <p className="text-text-muted leading-relaxed mb-8 flex-grow">
                  From algorithmic credit decisioning to real-time fraud detection, Sciensa enables FSI teams to deploy and govern AI with the auditability, explainability, and latency that regulators and customers demand.
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  <span className="px-3 py-1 bg-surface border border-border-subtle text-xs font-bold rounded-full text-text-muted">SOC 2</span>
                  <span className="px-3 py-1 bg-surface border border-border-subtle text-xs font-bold rounded-full text-text-muted">GDPR</span>
                  <span className="px-3 py-1 bg-surface border border-border-subtle text-xs font-bold rounded-full text-text-muted">DORA</span>
                </div>
                <Link to="/cases#financial" className="mt-auto inline-flex items-center text-primary font-bold hover:text-primary-dark transition-colors group-hover:translate-x-2">
                  See Financial Services case <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
             </div>
             
             {/* Healthcare */}
             <div className="bg-white rounded-[2rem] p-10 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-border-subtle group hover:border-primary/30 transition-all flex flex-col">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform">
                  <HeartPulse size={32} />
                </div>
                <h3 className="text-3xl font-display font-bold text-text-main mb-2">Healthcare</h3>
                <p className="text-primary font-medium mb-6">Transforming Patient Outcomes with Predictive AI</p>
                <p className="text-text-muted leading-relaxed mb-8 flex-grow">
                   Sciensa helps healthcare organisations deploy clinical AI, predictive diagnostics, and intelligent workflow automation — all within a HIPAA-compliant, privacy-first infrastructure.
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  <span className="px-3 py-1 bg-surface border border-border-subtle text-xs font-bold rounded-full text-text-muted">HIPAA</span>
                  <span className="px-3 py-1 bg-surface border border-border-subtle text-xs font-bold rounded-full text-text-muted">FDA 21 CFR</span>
                </div>
                <Link to="/cases#healthcare" className="mt-auto inline-flex items-center text-primary font-bold hover:text-primary-dark transition-colors group-hover:translate-x-2">
                  See Healthcare case <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
             </div>

             {/* Government */}
             <div className="bg-white rounded-[2rem] p-10 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-border-subtle group hover:border-primary/30 transition-all flex flex-col">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform">
                  <Landmark size={32} />
                </div>
                <h3 className="text-3xl font-display font-bold text-text-main mb-2">Government</h3>
                <p className="text-primary font-medium mb-6">Responsible AI for the Public Sector</p>
                <p className="text-text-muted leading-relaxed mb-8 flex-grow">
                   Sciensa provides government agencies with the AI infrastructure they need — air-gapped deployments, full data sovereignty, explainability, and auditability at every step.
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  <span className="px-3 py-1 bg-surface border border-border-subtle text-xs font-bold rounded-full text-text-muted">FedRAMP</span>
                  <span className="px-3 py-1 bg-surface border border-border-subtle text-xs font-bold rounded-full text-text-muted">NIST AI RMF</span>
                </div>
                <Link to="/contact" className="mt-auto inline-flex items-center text-primary font-bold hover:text-primary-dark transition-colors group-hover:translate-x-2">
                  Talk to a specialist <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
             </div>

             {/* Retail & Commerce */}
             <div className="bg-white rounded-[2rem] p-10 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-border-subtle group hover:border-primary/30 transition-all flex flex-col">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform">
                  <ShoppingBag size={32} />
                </div>
                <h3 className="text-3xl font-display font-bold text-text-main mb-2">Retail & Commerce</h3>
                <p className="text-primary font-medium mb-6">Powering the AI-Native Retail Experience</p>
                <p className="text-text-muted leading-relaxed mb-8 flex-grow">
                   From real-time product recommendations to demand forecasting, Sciensa gives retail teams the AI infrastructure to compete at the speed of commerce.
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  <span className="px-3 py-1 bg-surface border border-border-subtle text-xs font-bold rounded-full text-text-muted">GDPR</span>
                  <span className="px-3 py-1 bg-surface border border-border-subtle text-xs font-bold rounded-full text-text-muted">CCPA</span>
                </div>
                <Link to="/cases#retail" className="mt-auto inline-flex items-center text-primary font-bold hover:text-primary-dark transition-colors group-hover:translate-x-2">
                  See Retail case <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
             </div>

             {/* Manufacturing */}
             <div className="bg-white rounded-[2rem] p-10 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-border-subtle group hover:border-primary/30 transition-all flex flex-col">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform">
                  <Factory size={32} />
                </div>
                <h3 className="text-3xl font-display font-bold text-text-main mb-2">Manufacturing</h3>
                <p className="text-primary font-medium mb-6">Building the Intelligent Factory</p>
                <p className="text-text-muted leading-relaxed mb-8 flex-grow">
                   Predictive maintenance, quality intelligence, and autonomous production optimisation — reducing downtime and waste at scale.
                </p>
                <Link to="/contact" className="mt-auto inline-flex items-center text-primary font-bold hover:text-primary-dark transition-colors group-hover:translate-x-2">
                  Talk to a specialist <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
             </div>

             {/* Logistics */}
             <div className="bg-white rounded-[2rem] p-10 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-border-subtle group hover:border-primary/30 transition-all flex flex-col">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform">
                  <Truck size={32} />
                </div>
                <h3 className="text-3xl font-display font-bold text-text-main mb-2">Logistics</h3>
                <p className="text-primary font-medium mb-6">Unlocking Operational Excellence in Logistics</p>
                <p className="text-text-muted leading-relaxed mb-8 flex-grow">
                   AI-powered route optimisation, intelligent dispatch, and real-time supply chain visibility to reduce cost and improve delivery.
                </p>
                <Link to="/contact" className="mt-auto inline-flex items-center text-primary font-bold hover:text-primary-dark transition-colors group-hover:translate-x-2">
                  Talk to a specialist <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
             </div>

           </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-bg py-24 text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
           <p style={{ fontSize: 13, fontWeight: 800, color: 'rgba(255,255,255,.6)', letterSpacing: '.12em', marginBottom: 16 }}>YOUR INDUSTRY, YOUR AI</p>
           <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Don't See Your Industry? Let's Talk.</h2>
           <p className="text-lg text-white/70 mb-10 leading-relaxed">
             Sciensa adapts to any regulated or complex environment. Tell us about your use case and we'll show you how.
           </p>
           <Link to="/contact" className="btn-solid-white inline-flex items-center justify-center px-8 py-4 rounded-xl">
             Contact our team &rarr;
           </Link>
        </div>
      </section>
    </div>
  );
}
