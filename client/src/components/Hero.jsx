export default function Hero({ profile }) {
  return (
    <section id='top'>
      <div className='container'>
        <p className='muted'>{profile.role}</p>
        <h1>{profile.name}</h1>
        <p className='lead'>{profile.tagline}</p>
        <div className='actions'>
          <a className='btn' href={profile.resumeUrl}>Download résumé</a>
          <a className='btn secondary' href={profile.github} target='_blank' rel='noreferrer'>GitHub profile</a>
          <a className='btn secondary' href={profile.linkedin} target='_blank' rel='noreferrer'>LinkedIn profile</a>
        </div>
      </div>
    </section>
  );
}
