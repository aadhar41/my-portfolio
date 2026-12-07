import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import { FooterWaveDivider, HeroWaveDivider } from '../components/SectionDecorations.jsx';
import Section from '../components/Section.jsx';
import Skills from '../components/Skills.jsx';
import Experience from '../components/Experience.jsx';
import Projects from '../components/Projects.jsx';
import Contact from '../components/Contact.jsx';
import { usePortfolioData } from '../hooks/usePortfolioData.js';

export default function HomePage() {
  const { profile, skills, experience, projects, loading, source } = usePortfolioData();

  return (
    <>
      {source === 'fallback' && !loading && (
        <div
          role='status'
          style={{
            background: '#fef3c7',
            color: '#92400e',
            fontSize: '0.85rem',
            textAlign: 'center',
            padding: '0.4rem 1rem',
            borderBottom: '1px solid #fde68a',
          }}
        >
          Showing cached portfolio snapshot — start the API server on port 5000 for live MongoDB data.
        </div>
      )}
      <Hero profile={profile} />
      <HeroWaveDivider />
      <About profile={profile} />
      <Section id='skills' title='Skills'><Skills skills={skills} /></Section>
      <Section id='experience' title='Experience'><Experience items={experience} /></Section>
      <Section id='projects' title='Projects'><Projects items={projects} /></Section>
      <FooterWaveDivider />
      <Contact profile={profile} />
    </>
  );
}
