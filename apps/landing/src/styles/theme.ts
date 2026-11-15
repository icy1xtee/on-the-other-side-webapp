/** Design tokens of the landing, from the Claude Design mockup. Components never hard-code these. */
export const theme = {
  colors: {
    page: '#05070b',
    text: '#e8eaef',
    textStrong: '#f4f5f8',
    textSoft: '#e3e7ee',
    textBody: '#aeb4bf',
    textLede: '#b9bfca',
    textMuted: '#8e95a2',
    textDim: '#7c8492',
    textFaint: '#6f7786',
    accent: '#a6dbe6',
    accentBright: '#7cc3d6',
    accentLight: '#e6f7fa',
    link: '#9fd6e2',
    linkHover: '#d4f1f7',
    onAccent: '#04121a',
    buttonFill: '#bfe9f2',
    buttonFillHover: '#d9f4f9',
    glass: 'rgba(255,255,255,0.05)',
    glassHover: 'rgba(255,255,255,0.1)',
    glassBorder: 'rgba(255,255,255,0.14)',
    glassBorderHover: 'rgba(255,255,255,0.26)',
    hairline: 'rgba(255,255,255,0.08)',
    hairlineSoft: 'rgba(255,255,255,0.05)',
    chip: 'rgba(56,130,150,0.18)',
    chipHover: 'rgba(56,130,150,0.32)',
    chipBorder: 'rgba(110,190,210,0.34)',
    selection: 'rgba(124,195,214,0.35)',
  },
  gradients: {
    orb: 'radial-gradient(circle at 32% 30%, #a9e3ee 0%, #4f9fb8 40%, #1c4e66 100%)',
    card: 'linear-gradient(180deg, rgba(14,18,27,0.92), rgba(8,11,17,0.95))',
    primaryButton: 'linear-gradient(180deg,#c6edf4 0%,#8fd0e0 100%)',
    shine: 'linear-gradient(90deg,#e6f7fa 0%,#7cc3d6 25%,#3f8fae 50%,#7cc3d6 75%,#e6f7fa 100%)',
    progress: 'linear-gradient(90deg,#1c4e66,#7cc3d6 60%,#d4f1f7)',
  },
  fonts: {
    sans: "'Geist', system-ui, sans-serif",
    mono: "'Geist Mono', ui-monospace, monospace",
  },
  layout: {
    maxWidth: '1280px',
    gutter: 'clamp(20px, 4vw, 52px)',
    sectionPadding: 'clamp(100px, 14vh, 170px)',
    headerHeight: '68px',
  },
  /** Viewport widths where the layout changes, px. */
  breakpoints: { navLinks: 920, heroCharacter: 780 },
  easing: 'cubic-bezier(.2,.7,.2,1)',
} as const;

export type AppTheme = typeof theme;
