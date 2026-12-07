const currentYear = new Date().getFullYear();

export default function Contact({ profile }) {
  return (
    <section id='contact' className='dark-cta-band'>
      <div className='container'>
        <h2>{profile.contactHeading || "Let's build reliable systems together."}</h2>
        <p className='muted' style={{ maxWidth: '36rem' }}>
          {profile.contactSubtext ||
            'Open to conversations about senior backend, Laravel, and full-stack MERN roles.'}
        </p>
        <div className='actions'>
          {profile.email && (
            <a className='btn' href={`mailto:${profile.email}`}>
              <svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' aria-hidden='true'>
                <rect x='2' y='4' width='20' height='16' rx='2' />
                <path d='m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7' />
              </svg>
              Email me
            </a>
          )}
          {profile.linkedin && (
            <a className='btn secondary' href={profile.linkedin} target='_blank' rel='noreferrer' style={{ background: 'transparent', color: '#f3f4f6', borderColor: '#374151' }}>
              LinkedIn profile
            </a>
          )}
          {profile.github && (
            <a className='btn secondary' href={profile.github} target='_blank' rel='noreferrer' style={{ background: 'transparent', color: '#f3f4f6', borderColor: '#374151' }}>
              GitHub
            </a>
          )}
        </div>

        <div className='footer-bottom'>
          <span>© {currentYear} {profile.name}{profile.location ? ` · ${profile.location}` : ''}</span>
          <span>Built with React, Express &amp; MongoDB</span>
        </div>
      </div>
    </section>
  );
}
