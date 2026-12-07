import { style } from '@vanilla-extract/css'
import { vars } from '../../../shared/styles/theme.css.js'

export const inputWrap = style({
  position: 'relative',
})

export const inputWithSuffix = style({
  paddingRight: '52px',
})

export const suffix = style({
  position: 'absolute',
  right: vars.space['3'],
  top: '50%',
  transform: 'translateY(-50%)',
  fontFamily: vars.font.mono,
  fontSize: vars.fontSize.sm,
  color: vars.color.textMuted,
  pointerEvents: 'none',
})
