import { createGlobalTheme } from '@vanilla-extract/css'

export const vars = createGlobalTheme(':root', {
  color: {
    bgDeep: '#0f0f10',
    bgPage: '#141415',
    bgCard: '#19191b',
    bgRaised: '#232325',
    bgRaisedHover: '#2b2b2e',
    hairline: 'rgba(237, 237, 237, 0.08)',
    hairlineStrong: 'rgba(237, 237, 237, 0.14)',
    textPrimary: '#ededed',
    textSecondary: '#a1a1a6',
    textMuted: '#85858b',
    accent: '#c8f135',
    accentHover: '#d5f760',
    accentFocus: 'rgba(200, 241, 53, 0.55)',
    onAccent: '#151a05',
    negative: '#e5484d',
    overlay: 'rgba(8, 8, 9, 0.72)',
  },
  font: {
    sans: "'Pretendard', system-ui, -apple-system, 'Segoe UI', sans-serif",
    mono: "ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace",
  },
  fontSize: {
    xs: '12px',
    sm: '13px',
    md: '14px',
    base: '15px',
    lg: '16px',
    xl: '18px',
  },
  space: {
    '1': '4px',
    '2': '8px',
    '3': '12px',
    '4': '16px',
    '5': '20px',
    '6': '24px',
    '8': '32px',
    '10': '40px',
    '12': '48px',
    '16': '64px',
  },
  radius: {
    xs: '4px',
    sm: '6px',
    md: '8px',
    lg: '12px',
    xl: '16px',
  },
  motion: {
    ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
    fast: '140ms',
    base: '200ms',
    slow: '320ms',
  },
})

export const mq = {
  sm: 'screen and (min-width: 640px)',
  lg: 'screen and (min-width: 1024px)',
  reducedMotion: '(prefers-reduced-motion: reduce)',
}

export const transition = (...props: string[]) =>
  props.map(p => `${p} ${vars.motion.fast} ${vars.motion.ease}`).join(', ')
