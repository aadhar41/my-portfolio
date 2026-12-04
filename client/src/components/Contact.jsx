import Section from './Section.jsx';

export default function Contact({ profile }) {
  return (
    <Section id='contact' title='Contact'>
      <p>Open to conversations about senior backend and full-stack roles.</p>
      <div className='actions'>
        <a className='btn' href={`mailto:${profile.email}`}>Email me</a>
        <a className='btn secondary' href={profile.linkedin} target='_blank' rel='noreferrer'>LinkedIn profile</a>
      </div>
    </Section>
  );
}
