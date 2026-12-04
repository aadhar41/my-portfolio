import { profile } from '../data/sampleData.js';

const links = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['contact', 'Contact'],
];

export default function Header() {
  return (
    <header className='site-header'>
      <div className='header-inner'>
        <a className='brand' href='#top'>{profile.name}</a>
        <nav aria-label='Primary'>
          <ul>
            {links.map(([id, label]) => (
              <li key={id}><a href={`#${id}`}>{label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
