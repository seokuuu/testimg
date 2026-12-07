import { style } from '@vanilla-extract/css'
import { vars, mq } from '../../../shared/styles/theme.css.js'

export const desktop = style({
  display: 'none',
  '@media': {
    [mq.lg]: { display: 'flex', flexDirection: 'column', gap: vars.space['3'] },
  },
})

export const mobileBar = style({
  position: 'fixed',
  left: 0,
  right: 0,
  bottom: 0,
  zIndex: 40,
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['2'],
  padding: `${vars.space['3']} ${vars.space['4']} calc(${vars.space['3']} + env(safe-area-inset-bottom))`,
  backgroundColor: vars.color.bgPage,
  borderTop: `1px solid ${vars.color.hairline}`,
  transition: `transform ${vars.motion.base} ${vars.motion.ease}`,
  '@media': {
    [mq.lg]: { display: 'none' },
  },
})

export const mobileBarHidden = style({
  transform: 'translateY(100%)',
})

export const status = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['2'],
})

export const progressTrack = style({
  width: '100%',
  height: '4px',
  borderRadius: '2px',
  backgroundColor: vars.color.bgRaised,
  overflow: 'hidden',
})

export const progressFill = style({
  height: '100%',
  backgroundColor: vars.color.accent,
  transformOrigin: 'left center',
  transition: `transform ${vars.motion.base} ${vars.motion.ease}`,
})

export const statusText = style({
  fontSize: vars.fontSize.sm,
  color: vars.color.textMuted,
  textAlign: 'center',
  fontVariantNumeric: 'tabular-nums',
})

export const noticeText = style({
  fontSize: vars.fontSize.md,
  lineHeight: 1.7,
  color: vars.color.textSecondary,
  whiteSpace: 'pre-line',
})
