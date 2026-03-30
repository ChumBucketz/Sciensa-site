import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    // Verificar estado inicial ao trocar de rota
    handleScroll();
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location]);

  // Fechar menu mobile ao trocar de rota
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Platform', href: '/capabilities' },
    { label: 'Industries', href: '/industries' },
    { label: 'Cases', href: '/cases' },
  ];

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${scrolled ? 'nav-wrap' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between" style={{ height: 64 }}>
        
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg,#7C3AED,#A78BFA)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontWeight: 800, fontSize: 14, color: '#fff' }}>S</span>
          </div>
          <span style={{ fontWeight: 700, fontSize: 17, color: scrolled ? '#111827' : '#fff', letterSpacing: '-0.01em' }}>Sciensa</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link 
               key={link.label} 
               to={link.href} 
               style={{ textDecoration: 'none', fontSize: 14, fontWeight: 500, color: scrolled ? '#4B5563' : 'rgba(255,255,255,.75)', transition: 'color .15s' }}
               onMouseEnter={e => (e.currentTarget.style.color = scrolled ? '#111827' : '#fff')}
               onMouseLeave={e => (e.currentTarget.style.color = scrolled ? '#4B5563' : 'rgba(255,255,255,.75)')}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-3">
          <Link to="/contact" className="btn-outline" style={{ fontSize: 14, padding: '8px 18px', borderRadius: 8, textDecoration: 'none', display: 'inline-block' }}>
            Log in
          </Link>
          <Link to="/contact" className="btn-purple" style={{ fontSize: 14, padding: '8px 18px', borderRadius: 8, border: 'none', textDecoration: 'none', display: 'inline-block' }}>
            Get started &rarr;
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden"
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: scrolled ? '#111827' : '#fff', padding: 4 }}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <><line x1="3" y1="3" x2="19" y2="19"/><line x1="19" y1="3" x2="3" y2="19"/></> : <><line x1="3" y1="6" x2="19" y2="6"/><line x1="3" y1="11" x2="19" y2="11"/><line x1="3" y1="16" x2="19" y2="16"/></>}
          </svg>
        </button>
      </div>

      {/* Mobile menu dropdown */}
      {open && (
        <div className="md:hidden px-6 py-4 flex flex-col gap-3" style={{ background: '#fff', borderTop: '1px solid var(--color-border-subtle)' }}>
          {navLinks.map((link) => (
            <Link key={link.label} to={link.href} style={{ textDecoration: 'none', fontSize: 14, fontWeight: 500, color: '#4B5563', padding: '6px 0' }}>
              {link.label}
            </Link>
          ))}
          <div className="flex flex-col gap-2 mt-2">
            <Link to="/contact" className="btn-outline text-center" style={{ fontSize: 14, padding: '10px', borderRadius: 8, textDecoration: 'none' }}>Log in</Link>
            <Link to="/contact" className="btn-purple text-center" style={{ fontSize: 14, padding: '10px', borderRadius: 8, textDecoration: 'none' }}>Get started</Link>
          </div>
        </div>
      )}
    </header>
  );
}
