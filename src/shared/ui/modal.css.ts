import { keyframes, style } from '@vanilla-extract/css'
import { vars, mq, transition } from '../styles/theme.css.js'

const fadeIn = keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
})

const rise = keyframes({
  from: { opacity: 0, transform: 'translateY(8px)' },
  to: { opacity: 1, transform: 'translateY(0)' },
})

export const overlay = style({
  position: 'fixed',
  inset: 0,
  zIndex: 50,
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'center',
  padding: vars.space['4'],
  backgroundColor: vars.color.overlay,
  animation: `${fadeIn} ${vars.motion.base} ${vars.motion.ease}`,
  '@media': {
    [mq.sm]: { alignItems: 'center' },
    [mq.reducedMotion]: { animation: 'none' },
  },
})

export const dialog = style({
  width: '100%',
  maxHeight: '80vh',
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: vars.color.bgCard,
  border: `1px solid ${vars.color.hairline}`,
  borderRadius: vars.radius.xl,
  boxShadow: '0 16px 48px rgba(0, 0, 0, 0.4)',
  overflow: 'hidden',
  animation: `${rise} ${vars.motion.slow} ${vars.motion.ease}`,
  '@media': {
    [mq.reducedMotion]: { animation: 'none' },
  },
})

export const header = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: vars.space['3'],
  padding: `${vars.space['4']} ${vars.space['4']} ${vars.space['4']} ${vars.space['6']}`,
  borderBottom: `1px solid ${vars.color.hairline}`,
})

export const title = style({
  fontSize: vars.fontSize.lg,
  fontWeight: 600,
  color: vars.color.textPrimary,
})

export const closeButton = style({
  display: 'grid',
  placeItems: 'center',
  width: '32px',
  height: '32px',
  borderRadius: vars.radius.md,
  color: vars.color.textMuted,
  transition: transition('background-color', 'color'),
  selectors: {
    '&:hover': { backgroundColor: vars.color.bgRaised, color: vars.color.textPrimary },
  },
})

export const body = style({
  flex: 1,
  overflowY: 'auto',
  padding: `${vars.space['5']} ${vars.space['6']}`,
})

export const footer = style({
  display: 'flex',
  gap: vars.space['2'],
  padding: `${vars.space['3']} ${vars.space['6']}`,
  borderTop: `1px solid ${vars.color.hairline}`,
})
