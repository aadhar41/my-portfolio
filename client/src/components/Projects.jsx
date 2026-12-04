const groups = [
  ['professional', 'Professional work'],
  ['independent', 'Independent projects'],
];

function ProjectCard({ p }) {
  const meta = [p.company, p.period].filter(Boolean).join(' · ');
  return (
    <article className={`card${p.featured ? ' featured' : ''}`}>
      {p.imageUrl && <img src={p.imageUrl} alt={`Screenshot of ${p.title}`} loading='lazy' />}
      <div className='card-header'>
        <h4>{p.title}</h4>
        {p.featured && <span className='badge-featured'>Featured</span>}
      </div>
      {meta && <p className='muted' style={{ margin: '0.15rem 0 0.5rem' }}>{meta}</p>}
      <p>{p.summary}</p>
      <ul className='tags' aria-label='Technologies'>
        {p.technologies?.map((t) => <li key={t}>{t}</li>)}
      </ul>
      {(p.liveUrl || p.sourceUrl) && (
        <div className='actions'>
          {p.liveUrl && (
            <a className='card-link' href={p.liveUrl} target='_blank' rel='noreferrer'>
              Live demo
              <svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' aria-hidden='true'>
                <path d='M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3' />
              </svg>
            </a>
          )}
          {p.sourceUrl && (
            <a className='card-link' href={p.sourceUrl} target='_blank' rel='noreferrer'>
              Source code
              <svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' aria-hidden='true'>
                <path d='M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3' />
              </svg>
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export default function Projects({ items }) {
  return (
    <div className='stack'>
      {groups.map(([key, label]) => {
        const list = items.filter((p) => (p.category || 'professional') === key);
        if (!list.length) return null;
        return (
          <div key={key}>
            <h3 style={{ marginBottom: '1rem' }}>{label}</h3>
            <div className='projects-grid'>
              {list.map((p) => <ProjectCard key={p.slug} p={p} />)}
            </div>
          </div>
        );
      })}
    </div>
  );
}
