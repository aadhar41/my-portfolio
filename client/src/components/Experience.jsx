const fmt = (d) => new Date(d).toLocaleDateString('en', { month: 'short', year: 'numeric' });

export default function Experience({ items }) {
  return (
    <div className='stack'>
      {items.map((job) => (
        <article className='card' key={job._id ?? `${job.company}-${job.startDate}`}>
          <h3>{job.role} · {job.company}</h3>
          <p className='muted'>
            {fmt(job.startDate)} – {job.endDate ? fmt(job.endDate) : 'Present'}
            {job.location ? ` · ${job.location}` : ''}
          </p>
          <p>{job.summary}</p>
          <ul>
            {job.achievements?.map((a) => <li key={a}>{a}</li>)}
          </ul>
        </article>
      ))}
    </div>
  );
}
