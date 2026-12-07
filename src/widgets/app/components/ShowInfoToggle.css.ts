import { style } from '@vanilla-extract/css'
import { vars, transition } from '../../../shared/styles/theme.css.js'

export const row = style({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: vars.space['4'],
  padding: `${vars.space['4']} ${vars.space['5']}`,
  borderTop: `1px solid ${vars.color.hairline}`,
  cursor: 'pointer',
  userSelect: 'none',
})

export const text = style({
  fontSize: vars.fontSize.md,
  color: vars.color.textSecondary,
})

export const checkbox = style({
  position: 'absolute',
  width: '1px',
  height: '1px',
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
})

export const track = style({
  position: 'relative',
  flexShrink: 0,
  width: '36px',
  height: '20px',
  borderRadius: '10px',
  backgroundColor: vars.color.bgRaised,
  border: `1px solid ${vars.color.hairlineStrong}`,
  transition: transition('background-color', 'border-color'),
  selectors: {
    [`${checkbox}:checked + &`]: {
      backgroundColor: vars.color.accent,
      borderColor: vars.color.accent,
    },
    [`${checkbox}:focus-visible + &`]: {
      outline: `2px solid ${vars.color.accentFocus}`,
      outlineOffset: '2px',
    },
  },
})

export const thumb = style({
  position: 'absolute',
  top: '1px',
  left: '1px',
  width: '16px',
  height: '16px',
  borderRadius: '8px',
  backgroundColor: vars.color.textSecondary,
  transition: transition('transform', 'background-color'),
  selectors: {
    [`${checkbox}:checked + ${track} &`]: {
      transform: 'translateX(16px)',
      backgroundColor: vars.color.onAccent,
    },
  },
})
