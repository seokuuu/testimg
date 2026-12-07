import { style } from '@vanilla-extract/css'
import { vars } from './theme.css.js'

export const srOnly = style({
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  borderWidth: 0,
})

export const mono = style({
  fontFamily: vars.font.mono,
  fontVariantNumeric: 'tabular-nums',
})
