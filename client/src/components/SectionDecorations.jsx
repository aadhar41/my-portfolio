export function HeroWaveDivider() {
  return (
    <div className='wave-divider hero-wave-divider'>
      <svg viewBox='0 0 1440 120' preserveAspectRatio='none' aria-hidden='true' focusable='false'>
        <path
          fill='var(--surface)'
          d='M0 58C170 28 330 26 490 48C650 70 790 86 950 66C1120 45 1285 28 1440 50V120H0V58Z'
        />
      </svg>
    </div>
  );
}

export function FooterWaveDivider() {
  return (
    <div className='wave-divider footer-wave-divider'>
      <svg viewBox='0 0 1440 140' preserveAspectRatio='none' aria-hidden='true' focusable='false'>
        <path
          fill='var(--footer-bg)'
          d='M0 72C170 50 320 54 480 76C640 98 790 104 950 82C1120 58 1280 54 1440 76V140H0V72Z'
        />
        <path
          fill='var(--accent)'
          opacity='0.16'
          d='M0 102C170 82 330 84 490 101C660 119 810 122 970 105C1120 88 1300 84 1440 102V140H0V102Z'
        />
      </svg>
    </div>
  );
}

export function SkillsPatternBg() {
  return (
    <svg className='skills-pattern-bg' viewBox='0 0 640 360' preserveAspectRatio='none' aria-hidden='true' focusable='false'>
      <defs>
        <pattern id='skills-dot-pattern' width='28' height='28' patternUnits='userSpaceOnUse'>
          <circle cx='2' cy='2' r='1.25' fill='var(--accent)' />
        </pattern>
      </defs>
      <rect width='100%' height='100%' fill='url(#skills-dot-pattern)' opacity='0.05' />
    </svg>
  );
}

export function ExperienceGlowBg() {
  return (
    <svg className='experience-glow-bg' viewBox='0 0 560 440' aria-hidden='true' focusable='false'>
      <defs>
        <radialGradient id='experience-glow-gradient'>
          <stop offset='0%' stopColor='#EDE9FE' stopOpacity='0.8' />
          <stop offset='58%' stopColor='#E0E7FF' stopOpacity='0.46' />
          <stop offset='100%' stopColor='#E0E7FF' stopOpacity='0' />
        </radialGradient>
      </defs>
      <circle cx='280' cy='220' r='205' fill='url(#experience-glow-gradient)' />
    </svg>
  );
}
