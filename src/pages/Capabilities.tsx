import { Link } from 'react-router-dom';
import { Database, Shield, Globe, Server, ArrowRight } from 'lucide-react';

export default function Capabilities() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="hero-bg relative pt-40 pb-32 overflow-hidden text-white">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="fi tag-pill mb-6">Platform Capabilities</span>
          <h1 className="fi2 text-5xl md:text-7xl font-display font-bold tracking-tight mb-8 leading-tight">
            Everything You Need to Run AI at Enterprise Scale
          </h1>
          <p className="fi3 text-xl md:text-2xl text-card-lavender/90 max-w-3xl mx-auto leading-relaxed mb-4">
            One platform to deploy, govern, observe, and scale every AI system across your organisation.
          </p>
        </div>
      </section>

      {/* Anchor Nav */}
      <div className="sticky top-16 z-40 bg-surface/90 backdrop-blur-md border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 overflow-x-auto hide-scrollbar">
          <ul className="flex items-center md:justify-center gap-8 min-w-max">
            <li><a href="#registry" className="text-sm font-bold text-text-muted hover:text-primary transition-colors">Model Registry</a></li>
            <li><a href="#policy" className="text-sm font-bold text-text-muted hover:text-primary transition-colors">Policy Engine</a></li>
            <li><a href="#observability" className="text-sm font-bold text-text-muted hover:text-primary transition-colors">Observability</a></li>
            <li><a href="#deployments" className="text-sm font-bold text-text-muted hover:text-primary transition-colors">Deployments</a></li>
            <li><a href="#integrations" className="text-sm font-bold text-text-muted hover:text-primary transition-colors">Integrations</a></li>
          </ul>
        </div>
      </div>

      {/* Registry */}
      <section id="registry" className="py-24 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
               <span className="text-sm font-bold tracking-wider text-primary uppercase mb-4 block">Model Management</span>
               <h2 className="text-4xl md:text-5xl font-display font-bold text-text-main mb-4">Model Registry</h2>
               <p className="text-xl text-primary font-medium mb-6">A single source of truth for every AI model in your organisation.</p>
               <p className="text-text-muted text-lg leading-relaxed mb-8">
                 Version, compare, approve, and promote models through your SDLC with complete lineage, metadata, and governance controls. Works with any framework — PyTorch, TensorFlow, HuggingFace, OpenAI, Anthropic, and beyond.
               </p>
               <ul className="space-y-6 mb-8">
                 <li className="flex gap-4">
                   <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">🗂️</div>
                   <div>
                     <span className="font-bold text-text-main block mb-1">Universal Model Versioning</span>
                     <span className="text-text-muted text-sm">Track every version of every model across every environment.</span>
                   </div>
                 </li>
                 <li className="flex gap-4">
                   <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">✅</div>
                   <div>
                     <span className="font-bold text-text-main block mb-1">Approval Workflows</span>
                     <span className="text-text-muted text-sm">Gate production deployments behind human and automated testing gates.</span>
                   </div>
                 </li>
                 <li className="flex gap-4">
                   <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">🔍</div>
                   <div>
                     <span className="font-bold text-text-main block mb-1">Full Model Lineage</span>
                     <span className="text-text-muted text-sm">Trace every model back to its training data and eval results.</span>
                   </div>
                 </li>
               </ul>
               <Link to="/contact" className="inline-flex items-center text-primary font-bold hover:text-primary-dark transition-colors group">
                  Request a demo <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1" />
               </Link>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="bg-white rounded-2xl shadow-xl border border-border-subtle aspect-square md:aspect-[4/3] flex flex-col items-center justify-center text-text-subtle">
                <Database className="w-20 h-20 text-primary opacity-30 mb-4" />
                <span className="font-medium">Model Registry Sandbox</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Policy Engine */}
      <section id="policy" className="py-24 bg-surface border-y border-border-subtle scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row-reverse gap-16 items-center">
            <div className="lg:w-1/2">
               <span className="text-sm font-bold tracking-wider text-primary uppercase mb-4 block">Governance</span>
               <h2 className="text-4xl md:text-5xl font-display font-bold text-text-main mb-4">Policy Engine</h2>
               <p className="text-xl text-primary font-medium mb-6">Define compliance rules in plain language. Enforce them everywhere, automatically.</p>
               <p className="text-text-muted text-lg leading-relaxed mb-8">
                 The Sciensa Policy Engine intercepts every prompt and every response — applying your governance rules in real time with sub-millisecond overhead. No code required.
               </p>
               <ul className="space-y-6 mb-8">
                 <li className="flex gap-4">
                   <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">📝</div>
                   <div>
                     <span className="font-bold text-text-main block mb-1">Plain-Language Policy Rules</span>
                     <span className="text-text-muted text-sm">Write policies in natural language or YAML.</span>
                   </div>
                 </li>
                 <li className="flex gap-4">
                   <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">🛡️</div>
                   <div>
                     <span className="font-bold text-text-main block mb-1">Content Guardrails</span>
                     <span className="text-text-muted text-sm">Block PII leakage, hallucinations, and harmful content instantly.</span>
                   </div>
                 </li>
               </ul>
               <Link to="/contact" className="inline-flex items-center text-primary font-bold hover:text-primary-dark transition-colors group">
                  See the policy engine in action <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1" />
               </Link>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="bg-white rounded-2xl shadow-xl border border-border-subtle aspect-square md:aspect-[4/3] flex flex-col items-center justify-center text-text-subtle">
                <Shield className="w-20 h-20 text-primary opacity-30 mb-4" />
                <span className="font-medium">Policy Setup UI</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Observability */}
      <section id="observability" className="py-24 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
               <span className="text-sm font-bold tracking-wider text-primary uppercase mb-4 block">Monitoring</span>
               <h2 className="text-4xl md:text-5xl font-display font-bold text-text-main mb-4">Observability</h2>
               <p className="text-xl text-primary font-medium mb-6">Complete visibility into every AI system. Real time. No blind spots.</p>
               <p className="text-text-muted text-lg leading-relaxed mb-8">
                 Track cost, latency, safety scores, and business KPIs across every model and every pipeline. Get instant alerts when something drifts.
               </p>
               <ul className="space-y-6 mb-8">
                 <li className="flex gap-4">
                   <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">📊</div>
                   <div>
                     <span className="font-bold text-text-main block mb-1">Unified AI Dashboard</span>
                     <span className="text-text-muted text-sm">One view across every model and environment.</span>
                   </div>
                 </li>
                 <li className="flex gap-4">
                   <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">🔔</div>
                   <div>
                     <span className="font-bold text-text-main block mb-1">Intelligent Alerting</span>
                     <span className="text-text-muted text-sm">Set thresholds and notify via Slack or PagerDuty.</span>
                   </div>
                 </li>
               </ul>
               <Link to="/contact" className="inline-flex items-center text-primary font-bold hover:text-primary-dark transition-colors group">
                  Explore observability <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1" />
               </Link>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="bg-white rounded-2xl shadow-xl border border-border-subtle aspect-square md:aspect-[4/3] flex flex-col items-center justify-center text-text-subtle">
                <Globe className="w-20 h-20 text-primary opacity-30 mb-4" />
                <span className="font-medium">Observability Metrics</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deployments */}
      <section id="deployments" className="py-24 bg-surface border-y border-border-subtle scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row-reverse gap-16 items-center">
            <div className="lg:w-1/2">
               <span className="text-sm font-bold tracking-wider text-primary uppercase mb-4 block">Infrastructure</span>
               <h2 className="text-4xl md:text-5xl font-display font-bold text-text-main mb-4">Deployments</h2>
               <p className="text-xl text-primary font-medium mb-6">Deploy any model, anywhere — in minutes, not months.</p>
               <p className="text-text-muted text-lg leading-relaxed mb-8">
                 One-click deployments to AWS, GCP, Azure, or your own data centre. Kubernetes-native, auto-scaling, zero-downtime rollouts with full canary support.
               </p>
               <ul className="space-y-6 mb-8">
                 <li className="flex gap-4">
                   <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">☁️</div>
                   <div>
                     <span className="font-bold text-text-main block mb-1">Multi-Cloud & On-Prem</span>
                     <span className="text-text-muted text-sm">Deploy identically to any cloud without lock-in.</span>
                   </div>
                 </li>
                 <li className="flex gap-4">
                   <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">📈</div>
                   <div>
                     <span className="font-bold text-text-main block mb-1">Auto-Scaling</span>
                     <span className="text-text-muted text-sm">Scale inference capacity automatically based on demand.</span>
                   </div>
                 </li>
               </ul>
               <Link to="/contact" className="inline-flex items-center text-primary font-bold hover:text-primary-dark transition-colors group">
                  See deployment options <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1" />
               </Link>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="bg-white rounded-2xl shadow-xl border border-border-subtle aspect-square md:aspect-[4/3] flex flex-col items-center justify-center text-text-subtle">
                <Server className="w-20 h-20 text-primary opacity-30 mb-4" />
                <span className="font-medium">Deployment Orchestration</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section id="integrations" className="py-24 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-bold tracking-wider text-primary uppercase mb-4 block">Ecosystem</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-text-main mb-6">Integrations</h2>
            <p className="text-lg text-text-muted max-w-3xl mx-auto">Sciensa plugs into your existing stack in minutes. Native integrations with the tools your teams already use.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
             <div className="p-6 rounded-2xl bg-surface border border-border-subtle">
                <h4 className="font-bold text-text-main mb-4 border-b border-border-subtle pb-3">AI & ML</h4>
                <ul className="space-y-3 text-sm text-text-muted">
                  <li>OpenAI</li><li>Anthropic</li><li>Hugging Face</li><li>LangChain</li><li>Mistral</li>
                </ul>
             </div>
             <div className="p-6 rounded-2xl bg-surface border border-border-subtle">
                <h4 className="font-bold text-text-main mb-4 border-b border-border-subtle pb-3">Cloud</h4>
                <ul className="space-y-3 text-sm text-text-muted">
                  <li>AWS SageMaker</li><li>Google Vertex AI</li><li>Azure ML</li><li>Databricks</li><li>Snowflake</li>
                </ul>
             </div>
             <div className="p-6 rounded-2xl bg-surface border border-border-subtle">
                <h4 className="font-bold text-text-main mb-4 border-b border-border-subtle pb-3">Data</h4>
                <ul className="space-y-3 text-sm text-text-muted">
                  <li>Apache Kafka</li><li>Apache Spark</li><li>dbt</li><li>Airflow</li><li>Fivetran</li>
                </ul>
             </div>
             <div className="p-6 rounded-2xl bg-surface border border-border-subtle">
                <h4 className="font-bold text-text-main mb-4 border-b border-border-subtle pb-3">Observability</h4>
                <ul className="space-y-3 text-sm text-text-muted">
                  <li>Datadog</li><li>Grafana</li><li>Prometheus</li><li>PagerDuty</li><li>Splunk</li>
                </ul>
             </div>
             <div className="p-6 rounded-2xl bg-surface border border-border-subtle">
                <h4 className="font-bold text-text-main mb-4 border-b border-border-subtle pb-3">Developer Tools</h4>
                <ul className="space-y-3 text-sm text-text-muted">
                  <li>GitHub</li><li>GitLab</li><li>Jira</li><li>Terraform</li><li>Docker</li>
                </ul>
             </div>
          </div>
        </div>
      </section>

      {/* Compliance Strip */}
      <section className="section-dark py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Engineered for Regulated Institutions</h2>
            <p className="text-lg text-white/50 max-w-2xl mx-auto mb-10">Every capability in the Sciensa platform is designed with compliance as a first principle — not a layer added later.</p>
            <div className="flex flex-wrap justify-center gap-4 mb-10">
               <span className="channel-chip px-5 py-3 rounded-xl border border-white/20 font-medium">SOC 2 Type II</span>
               <span className="channel-chip px-5 py-3 rounded-xl border border-white/20 font-medium">ISO 27001</span>
               <span className="channel-chip px-5 py-3 rounded-xl border border-white/20 font-medium">GDPR</span>
               <span className="channel-chip px-5 py-3 rounded-xl border border-white/20 font-medium">FedRAMP</span>
            </div>
            <Link to="/security" className="inline-flex items-center text-accent font-bold hover:text-white transition-colors group">
              Read security overview <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-bg py-24 text-center text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
           <p style={{ fontSize: 13, fontWeight: 800, color: 'rgba(255,255,255,.6)', letterSpacing: '.12em', marginBottom: 16 }}>READY TO BUILD</p>
           <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">See Every Capability Live in 30 Minutes.</h2>
           <p className="text-lg text-white/70 mb-10 leading-relaxed">
             Our team will walk you through a personalised demo of the Sciensa platform tailored to your use case and industry.
           </p>
           <Link to="/contact" className="btn-solid-white inline-flex items-center justify-center px-8 py-4 rounded-xl">
             Book a platform demo &rarr;
           </Link>
        </div>
      </section>
    </div>
  );
}
