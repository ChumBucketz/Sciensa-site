export function DashboardMockup({ variant = 'a' }: { variant?: 'a' | 'b' }) {
  const rows = variant === 'a'
    ? [
        { label: 'GPT-4o · Production', status: 'Active',   color: '#34D399', pct: 82 },
        { label: 'Claude 3.5 · Staging', status: 'Monitored', color: '#FBBF24', pct: 61 },
        { label: 'Llama 3 · Fine-tuned', status: 'Active',   color: '#34D399', pct: 45 },
      ]
    : [
        { label: 'PII Detection',       status: 'Pass',  color: '#34D399', pct: 100 },
        { label: 'Hallucination Score', status: 'Watch', color: '#FBBF24', pct: 73 },
        { label: 'Cost Budget',         status: 'Pass',  color: '#34D399', pct: 48 },
      ];

  return (
    <div className="mockup-card p-0 overflow-hidden w-full max-w-[460px] mx-auto">
      {/* Browser chrome */}
      <div style={{ background: 'rgba(255,255,255,.7)', padding: '10px 14px', borderBottom: '1px solid rgba(167,139,250,.15)', display: 'flex', alignItems: 'center', gap: 6 }}>
        {['#F87171','#FBBF24','#34D399'].map(c => (
          <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }}/>
        ))}
        <div style={{ flex: 1, marginLeft: 8, height: 20, borderRadius: 4, background: 'rgba(167,139,250,.15)' }}/>
      </div>

      {/* Content */}
      <div style={{ padding: '18px 18px 22px' }}>
        {/* Mini header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: '#6D28D9' }}>
            {variant === 'a' ? 'Model Registry' : 'Compliance Dashboard'}
          </p>
          <div style={{ fontSize: 11, fontWeight: 600, color: '#7C3AED', background: '#EDE9FE', borderRadius: 4, padding: '2px 8px' }}>Live</div>
        </div>

        {/* Rows */}
        {rows.map((r, i) => (
          <div key={i} style={{ background: 'rgba(255,255,255,.65)', borderRadius: 8, padding: '10px 12px', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 10, border: '1px solid rgba(167,139,250,.12)' }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: r.color, flexShrink: 0 }}/>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: '#1F2937', marginBottom: 4 }}>{r.label}</p>
              <div style={{ height: 4, background: '#EDE9FE', borderRadius: 99 }}>
                <div style={{ height: '100%', width: `${r.pct}%`, background: `linear-gradient(90deg, #7C3AED, #A78BFA)`, borderRadius: 99 }}/>
              </div>
            </div>
            <span style={{ fontSize: 11, fontWeight: 600, color: r.color === '#34D399' ? '#059669' : '#D97706', flexShrink: 0 }}>{r.status}</span>
          </div>
        ))}

        {/* Bottom row */}
        <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
          {['Deploy', 'Monitor', 'Audit'].map(b => (
            <button key={b} style={{ flex: 1, padding: '7px 0', borderRadius: 6, border: '1px solid rgba(167,139,250,.3)', background: 'rgba(255,255,255,.6)', fontSize: 11, fontWeight: 600, color: '#6D28D9', cursor: 'default' }}>
              {b}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PolicyMockup() {
  const rules = [
    { name: 'No PII in outputs',     scope: 'All models',  on: true  },
    { name: 'Max token budget',       scope: 'GPT-4o',      on: true  },
    { name: 'Hallucination guard',    scope: 'Production',  on: true  },
    { name: 'Content moderation',     scope: 'Public APIs', on: false },
  ];

  return (
    <div className="mockup-card p-0 overflow-hidden w-full max-w-[460px] mx-auto">
      <div style={{ background: 'rgba(255,255,255,.7)', padding: '10px 14px', borderBottom: '1px solid rgba(167,139,250,.15)', display: 'flex', alignItems: 'center', gap: 6 }}>
        {['#F87171','#FBBF24','#34D399'].map(c => <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }}/>)}
        <div style={{ flex: 1, marginLeft: 8, height: 20, borderRadius: 4, background: 'rgba(167,139,250,.15)' }}/>
      </div>

      <div style={{ padding: '18px 18px 22px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: '#6D28D9' }}>Policy Engine</p>
          <span style={{ fontSize: 11, fontWeight: 600, background: '#ECFDF5', color: '#059669', borderRadius: 4, padding: '2px 8px' }}>4 active</span>
        </div>

        {rules.map((r, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px', background: 'rgba(255,255,255,.65)', borderRadius: 8, marginBottom: 8, border: '1px solid rgba(167,139,250,.12)' }}>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: '#1F2937' }}>{r.name}</p>
              <p style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>{r.scope}</p>
            </div>
            {/* Toggle */}
            <div style={{ width: 32, height: 18, borderRadius: 99, background: r.on ? '#7C3AED' : '#E5E7EB', position: 'relative', cursor: 'default', flexShrink: 0, transition: 'background .2s' }}>
              <div style={{ position: 'absolute', top: 3, left: r.on ? 16 : 3, width: 12, height: 12, borderRadius: '50%', background: '#fff', transition: 'left .2s', boxShadow: '0 1px 3px rgba(0,0,0,.15)' }}/>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
