import Section from './Section.jsx';

export default function About({ profile }) {
  return (
    <Section id='about' title='About'>
      {profile.about.map((p) => <p key={p}>{p}</p>)}
    </Section>
  );
}
