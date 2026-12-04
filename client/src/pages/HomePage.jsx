import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import Section from '../components/Section.jsx';
import Skills from '../components/Skills.jsx';
import Experience from '../components/Experience.jsx';
import Projects from '../components/Projects.jsx';
import Contact from '../components/Contact.jsx';
import { profile, skills, experience, projects } from '../data/sampleData.js';

export default function HomePage() {
  return (
    <>
      <Hero profile={profile} />
      <About profile={profile} />
      <Section id='skills' title='Skills'><Skills skills={skills} /></Section>
      <Section id='experience' title='Experience'><Experience items={experience} /></Section>
      <Section id='projects' title='Projects'><Projects items={projects} /></Section>
      <Contact profile={profile} />
    </>
  );
}
