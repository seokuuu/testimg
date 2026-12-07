import { style } from '@vanilla-extract/css'
import { vars } from '../../../shared/styles/theme.css.js'

export const form = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['5'],
})

export const actions = style({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: vars.space['2'],
  marginTop: vars.space['1'],
})

export const success = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: vars.space['2'],
  padding: `${vars.space['6']} 0 ${vars.space['2']}`,
  textAlign: 'center',
})

export const successTitle = style({
  fontSize: vars.fontSize.lg,
  fontWeight: 600,
  color: vars.color.textPrimary,
})

export const successText = style({
  fontSize: vars.fontSize.md,
  color: vars.color.textSecondary,
  marginBottom: vars.space['4'],
})
