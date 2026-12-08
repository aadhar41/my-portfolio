const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export default function Hero({ profile }) {
  const terminalStack = profile.terminalStack?.length
    ? profile.terminalStack
    : [
        { label: 'Backend', value: 'PHP 8 · Laravel · Yii2 · REST APIs' },
        { label: 'MERN', value: 'React · Vite · Node.js · Express' },
        { label: 'Data', value: 'MySQL · MongoDB · Query Tuning' },
        { label: 'Focus', value: 'Payments · Auth · High-Uptime Systems' },
        { label: 'Location', value: profile.location || 'Jaipur, Rajasthan, India' },
      ];

  const metrics = profile.metrics?.length
    ? profile.metrics
    : [
        { value: '10+ yrs', label: 'Backend & Full-Stack Experience' },
        { value: '30%', label: 'Query Performance Gain at SimplifyVMS' },
        { value: '99.5%', label: 'Production System Uptime' },
        { value: '15+', label: 'Web & Mobile APIs Delivered' },
      ];

  return (
    <section id='top' className='hero'>
      <div className='container'>
        <div className='hero-grid'>
          <div>
            {profile.statusText && (
              <span className='status-pill'>
                <span className='status-dot' aria-hidden='true' />
                {profile.statusText}
              </span>
            )}
            <h1>
              {profile.name}
              <span>.</span>
            </h1>
            <p className='muted' style={{ fontWeight: 600, marginBottom: '0.5rem' }}>{profile.role}</p>
            <p className='lead'>{profile.tagline}</p>
            <div className='actions'>
              <a className='btn' href={`${API_BASE}/api/export/pdf`}>
                <svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' aria-hidden='true'>
                  <path d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3' />
                </svg>
                Download PDF résumé
              </a>
              <a className='btn secondary' href={`${API_BASE}/api/export/markdown`}>
                Export .md
              </a>
              {profile.github && (
                <a className='btn secondary' href={profile.github} target='_blank' rel='noreferrer'>
                  <svg width='16' height='16' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
                    <path d='M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z' />
                  </svg>
                  GitHub
                </a>
              )}
              {profile.linkedin && (
                <a className='btn secondary' href={profile.linkedin} target='_blank' rel='noreferrer'>
                  LinkedIn
                </a>
              )}
            </div>
          </div>

          <aside className='terminal-card' aria-label='Core technical stack summary'>
            <div className='terminal-dots' aria-hidden='true'>
              <span /><span /><span />
            </div>
            <p className='terminal-line'>$ whoami --stack</p>
            {terminalStack.map((row) => (
              <p className='terminal-line' key={row.label}>
                <strong>{row.label}:</strong> {row.value}
              </p>
            ))}
          </aside>
        </div>

        <div className='metrics-strip'>
          {metrics.map((m) => (
            <div className='metric-box' key={m.label}>
              <div className='metric-value'>{m.value}</div>
              <div className='metric-label'>{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
