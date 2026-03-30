import { Link } from 'react-router-dom';

export default function Footer() {
  const cols = [
    { title: 'Platform', links: [
      { name: 'Model Registry', href: '/capabilities#registry' },
      { name: 'Policy Engine', href: '/capabilities#policy' },
      { name: 'Observability', href: '/capabilities#observability' },
      { name: 'Deployments', href: '/capabilities#deployments' },
      { name: 'Integrations', href: '/capabilities#integrations' }
    ]},
    { title: 'Industries', links: [
      { name: 'Financial Services', href: '/industries' },
      { name: 'Healthcare', href: '/industries' },
      { name: 'Government', href: '/industries' },
      { name: 'Retail', href: '/industries' },
      { name: 'Manufacturing', href: '/industries' }
    ]},
    { title: 'Company', links: [
      { name: 'About', href: '/' },
      { name: 'Careers', href: '/' },
      { name: 'Cases', href: '/cases' },
      { name: 'Contact', href: '/contact' }
    ]},
    { title: 'Legal', links: [
      { name: 'Privacy Policy', href: '/' },
      { name: 'Terms of Service', href: '/' },
      { name: 'Security Overview', href: '/' }
    ]}
  ];

  return (
    <footer style={{ borderTop: '1px solid var(--color-border-subtle)', padding: '56px 0 32px', background: '#fff' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12 mb-12">
          
          {/* Brand Col */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, textDecoration: 'none' }}>
              <div style={{ width: 30, height: 30, borderRadius: 7, background: 'linear-gradient(135deg,#7C3AED,#A78BFA)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontWeight: 800, fontSize: 13, color: '#fff' }}>S</span>
              </div>
              <span style={{ fontWeight: 700, fontSize: 16, color: '#111827' }}>Sciensa</span>
            </Link>
            <p style={{ fontSize: 13, color: 'var(--color-text-subtle)', lineHeight: 1.7 }}>
              The enterprise AI transformation platform.
            </p>
          </div>

          {/* Links Cols */}
          {cols.map(({ title, links }) => (
            <div key={title}>
              <p style={{ fontSize: 12, fontWeight: 700, color: '#111827', letterSpacing: '.05em', marginBottom: 14 }}>{title.toUpperCase()}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {links.map(l => (
                  <Link 
                     key={l.name} 
                     to={l.href} 
                     style={{ fontSize: 13, color: 'var(--color-text-muted)', textDecoration: 'none', transition: 'color .15s' }}
                     onMouseEnter={e => (e.currentTarget.style.color = '#111827')}
                     onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-text-muted)')}>
                    {l.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div 
           style={{ borderTop: '1px solid var(--color-border-subtle)', paddingTop: 24, display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }} 
           className="sm:flex-row sm:justify-between"
        >
          <p style={{ fontSize: 13, color: 'var(--color-text-subtle)' }}>© 2026 Sciensa, Inc. All rights reserved.</p>
          <p style={{ fontSize: 13, color: 'var(--color-border-subtle)' }}>Built for the AI-native enterprise.</p>
        </div>
      </div>
    </footer>
  );
}
