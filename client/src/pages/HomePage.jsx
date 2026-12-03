import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import { profile } from '../data/sampleData.js';

export default function HomePage() {
  return (
    <>
      <Hero profile={profile} />
      <About profile={profile} />
    </>
  );
}
