import { ExperienceGlowBg } from './SectionDecorations.jsx';

const fmt = (d) => new Date(d).toLocaleDateString('en', { month: 'short', year: 'numeric' });

export default function Experience({ items }) {
  return (
    <div className='experience-decoration'>
      <ExperienceGlowBg />
      <div className='timeline experience-timeline'>
        {items.map((job) => (
          <article className='card timeline-item' key={job._id ?? `${job.company}-${job.startDate}`}>
            <div className='card-header'>
              <h3>{job.role} · {job.company}</h3>
              <span className='muted'>
                {fmt(job.startDate)} – {job.endDate ? fmt(job.endDate) : 'Present'}
              </span>
            </div>
            {job.location && <p className='muted' style={{ marginTop: 0 }}>{job.location}</p>}
            <p>{job.summary}</p>
            <ul>
              {job.achievements?.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
