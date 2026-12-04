const groups = [
  ['professional', 'Professional work'],
  ['independent', 'Independent projects'],
];

function ProjectCard({ p }) {
  const meta = [p.company, p.period].filter(Boolean).join(' · ');
  return (
    <article className='card'>
      {p.imageUrl && <img src={p.imageUrl} alt={`Screenshot of ${p.title}`} loading='lazy' />}
      <h4>{p.title}</h4>
      {meta && <p className='muted'>{meta}</p>}
      <p>{p.summary}</p>
      <ul className='tags' aria-label='Technologies'>
        {p.technologies?.map((t) => <li key={t}>{t}</li>)}
      </ul>
      <div className='actions'>
        {p.liveUrl && <a href={p.liveUrl} target='_blank' rel='noreferrer'>Live demo of {p.title}</a>}
        {p.sourceUrl && <a href={p.sourceUrl} target='_blank' rel='noreferrer'>Source code for {p.title}</a>}
      </div>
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
            <h3>{label}</h3>
            <div className='grid'>
              {list.map((p) => <ProjectCard key={p.slug} p={p} />)}
            </div>
          </div>
        );
      })}
    </div>
  );
}
