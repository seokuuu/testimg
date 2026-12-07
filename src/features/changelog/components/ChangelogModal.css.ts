import { style } from '@vanilla-extract/css'
import { vars } from '../../../shared/styles/theme.css.js'

export const releases = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['6'],
})

export const version = style({
  marginBottom: vars.space['2'],
  fontFamily: vars.font.mono,
  fontSize: vars.fontSize.xs,
  color: vars.color.textMuted,
})

export const items = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['2'],
})

export const item = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: vars.space['3'],
  fontSize: vars.fontSize.md,
  lineHeight: 1.6,
  color: vars.color.textSecondary,
})

export const dot = style({
  flexShrink: 0,
  width: '4px',
  height: '4px',
  marginTop: '10px',
  borderRadius: '2px',
  backgroundColor: vars.color.textMuted,
})
