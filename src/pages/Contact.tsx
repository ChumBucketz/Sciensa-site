import { MoveRight } from 'lucide-react';

export default function Contact() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="hero-bg relative pt-40 pb-32 overflow-hidden text-white">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="fi tag-pill mb-6">Get in Touch</span>
          <h1 className="fi2 text-5xl md:text-7xl font-display font-bold tracking-tight mb-8 leading-tight">
            Let's Build Your AI Future Together
          </h1>
          <p className="fi3 text-xl md:text-2xl text-card-lavender/90 leading-relaxed mb-4">
            Our team of AI engineers and enterprise architects is ready to help you design, deploy, and govern AI at scale.
          </p>
        </div>
      </section>

      {/* Contact Split */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
            
            {/* Left Side */}
            <div className="lg:w-5/12">
               <h2 className="text-3xl font-display font-bold text-text-main mb-6">Talk to Our Team</h2>
               <p className="text-lg text-text-muted leading-relaxed mb-12">
                 Whether you're exploring AI transformation for the first time or ready to deploy to production, we'll meet you where you are.
               </p>
               
               <div className="space-y-10 mb-16">
                 <div className="flex gap-4">
                   <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                     <span className="text-xl">🎯</span>
                   </div>
                   <div>
                     <h3 className="font-bold text-text-main mb-2">Request a Demo</h3>
                     <p className="text-text-muted text-sm leading-relaxed">See the Sciensa platform live — personalised to your industry and use case. 30 minutes, no commitment.</p>
                   </div>
                 </div>
                 <div className="flex gap-4">
                   <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                     <span className="text-xl">🗓️</span>
                   </div>
                   <div>
                     <h3 className="font-bold text-text-main mb-2">Book a Discovery Call</h3>
                     <p className="text-text-muted text-sm leading-relaxed">Speak directly with an AI engineer. We'll map your current state and design a path to production.</p>
                   </div>
                 </div>
                 <div className="flex gap-4">
                   <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                     <span className="text-xl">💬</span>
                   </div>
                   <div>
                     <h3 className="font-bold text-text-main mb-2">General Enquiries</h3>
                     <p className="text-text-muted text-sm leading-relaxed">Partnership, press, careers — or just want to learn more about what we're building.</p>
                   </div>
                 </div>
               </div>

               <div>
                 <h3 className="font-bold text-text-main tracking-wider uppercase text-sm mb-6 border-b border-border-subtle pb-4">Our Offices</h3>
                 <div className="space-y-6">
                   <div>
                     <h4 className="font-bold text-text-main">São Paulo, Brazil</h4>
                     <p className="text-sm text-text-muted mb-1">Av. Paulista, 1374 — Bela Vista</p>
                     <a href="mailto:brasil@sciensa.ai" className="text-sm text-primary hover:underline">brasil@sciensa.ai</a>
                   </div>
                   <div>
                     <h4 className="font-bold text-text-main">New York, United States</h4>
                     <p className="text-sm text-text-muted mb-1">350 Fifth Avenue, Suite 7650</p>
                     <a href="mailto:us@sciensa.ai" className="text-sm text-primary hover:underline">us@sciensa.ai</a>
                   </div>
                   <div>
                     <h4 className="font-bold text-text-main">London, United Kingdom</h4>
                     <p className="text-sm text-text-muted mb-1">1 Canada Square, Canary Wharf</p>
                     <a href="mailto:uk@sciensa.ai" className="text-sm text-primary hover:underline">uk@sciensa.ai</a>
                   </div>
                 </div>
               </div>
            </div>

            {/* Right Side - Form */}
            <div className="lg:w-7/12">
               <div className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-border-subtle">
                 <h2 className="text-3xl font-display font-bold text-text-main mb-8">Send Us a Message</h2>
                 
                 <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                       <label className="block text-sm font-bold text-text-main mb-2">First name *</label>
                       <input type="text" placeholder="Ada" className="w-full rounded-xl border-border-subtle bg-surface px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-text-main outline-none border" />
                     </div>
                     <div>
                       <label className="block text-sm font-bold text-text-main mb-2">Last name *</label>
                       <input type="text" placeholder="Lovelace" className="w-full rounded-xl border-border-subtle bg-surface px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-text-main outline-none border" />
                     </div>
                   </div>

                   <div>
                     <label className="block text-sm font-bold text-text-main mb-2">Work email *</label>
                     <input type="email" placeholder="ada@company.com" className="w-full rounded-xl border-border-subtle bg-surface px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-text-main outline-none border" />
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                       <label className="block text-sm font-bold text-text-main mb-2">Company *</label>
                       <input type="text" placeholder="Acme Corp" className="w-full rounded-xl border-border-subtle bg-surface px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-text-main outline-none border" />
                     </div>
                     <div>
                       <label className="block text-sm font-bold text-text-main mb-2">Company size *</label>
                       <select className="w-full rounded-xl border-border-subtle bg-surface px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-text-main outline-none border appearance-none">
                         <option>1 – 50 employees</option>
                         <option>51 – 200 employees</option>
                         <option>201 – 1,000 employees</option>
                         <option>1,001 – 5,000 employees</option>
                         <option>5,000+ employees</option>
                       </select>
                     </div>
                   </div>

                   <div>
                     <label className="block text-sm font-bold text-text-main mb-2">Industry *</label>
                     <select className="w-full rounded-xl border-border-subtle bg-surface px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-text-main outline-none border appearance-none">
                        <option>Financial Services</option>
                        <option>Healthcare</option>
                        <option>Government</option>
                        <option>Retail & Commerce</option>
                        <option>Manufacturing</option>
                        <option>Logistics</option>
                        <option>Technology</option>
                        <option>Other</option>
                     </select>
                   </div>

                   <div>
                     <label className="block text-sm font-bold text-text-main mb-2">What are you looking for? *</label>
                     <select className="w-full rounded-xl border-border-subtle bg-surface px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-text-main outline-none border appearance-none">
                        <option>Request a platform demo</option>
                        <option>Book a discovery call</option>
                        <option>Discuss a pilot project</option>
                        <option>Enterprise partnership</option>
                        <option>Press / media enquiry</option>
                        <option>Careers</option>
                        <option>Something else</option>
                     </select>
                   </div>

                   <div>
                     <label className="block text-sm font-bold text-text-main mb-2">Tell us about your use case</label>
                     <textarea rows={5} placeholder="Describe your current AI challenges, existing stack, or what you'd like to achieve with Sciensa..." className="w-full rounded-xl border-border-subtle bg-surface px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-text-main outline-none border resize-none"></textarea>
                   </div>

                   <div className="flex items-start gap-4">
                     <input type="checkbox" id="consent" className="mt-1 w-5 h-5 rounded border-border-subtle text-primary focus:ring-primary cursor-pointer" />
                     <label htmlFor="consent" className="text-sm text-text-muted leading-relaxed cursor-pointer">
                       I agree to Sciensa's Privacy Policy and consent to being contacted by the Sciensa team.
                     </label>
                   </div>

                   <button type="submit" className="btn-purple w-full py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 border-none">
                     Send message <MoveRight size={20} />
                   </button>
                 </form>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-16 bg-white border-t border-border-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-bold tracking-widest text-text-subtle uppercase mb-8">
            Trusted by AI teams at enterprise organisations worldwide
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            <div className="flex items-center gap-3">
               <span className="text-2xl">🔒</span>
               <span className="font-medium text-text-main text-sm">SOC 2 Type II Certified</span>
            </div>
            <div className="flex items-center gap-3">
               <span className="text-2xl">🛡️</span>
               <span className="font-medium text-text-main text-sm">GDPR Compliant</span>
            </div>
            <div className="flex items-center gap-3">
               <span className="text-2xl">⚡</span>
               <span className="font-medium text-text-main text-sm">24h response guarantee</span>
            </div>
            <div className="flex items-center gap-3">
               <span className="text-2xl">🤝</span>
               <span className="font-medium text-text-main text-sm">No commitment required</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
