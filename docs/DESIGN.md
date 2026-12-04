# Design

## Principles
Simple, fast, readable. Content first. One accent colour.

## Visual system
- Colours: CSS variables in index.css; light and dark via prefers-color-scheme.
- Typography: system font stack; h1 uses clamp() for fluid size.
- Spacing: 4rem section padding, 1rem grid gaps, 1000px max width.
- Sections alternate subtle surfaces; cards use accent hover, featured badges and timeline markers.
- Responsive inline SVG waves separate the hero/about and projects/footer transitions; low-opacity dots and a radial glow add depth behind skills and experience.

## Layout
Sticky header with anchor links. One scrolling page. Cards for skills, jobs and projects.

## Breakpoints
Mobile first. Check 360px, 768px and 1280px.

## Accessibility
Skip link, visible focus, one h1, ordered headings, descriptive link text, alt text, checked contrast.
- Maintain WCAG AA contrast in both colour schemes and respect reduced-motion preferences.
