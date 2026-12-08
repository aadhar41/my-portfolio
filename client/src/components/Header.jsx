import { Link } from 'react-router-dom';

const navItems = [
  ['/#about', 'About'],
  ['/#skills', 'Skills'],
  ['/#experience', 'Experience'],
  ['/#projects', 'Projects'],
  ['/#contact', 'Contact'],
];

export default function Header() {
  return (
    <header className='site-header'>
      <div className='container header-inner'>
        <Link className='brand' to='/'>
          Aadhar Gaur
        </Link>
        <nav aria-label='Primary'>
          <ul className='nav-list'>
            {navItems.map(([href, label]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
            <li>
              <Link to='/admin'>Admin</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
