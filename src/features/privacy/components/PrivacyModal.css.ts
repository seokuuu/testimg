import { style } from '@vanilla-extract/css'
import { vars } from '../../../shared/styles/theme.css.js'

export const sections = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['5'],
})

export const heading = style({
  marginBottom: vars.space['1'],
  fontSize: vars.fontSize.md,
  fontWeight: 600,
  color: vars.color.textPrimary,
})

export const body = style({
  fontSize: vars.fontSize.md,
  lineHeight: 1.7,
  color: vars.color.textSecondary,
})
