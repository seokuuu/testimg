import { style } from '@vanilla-extract/css'
import { vars } from '../styles/theme.css.js'

export const panel = style({
  backgroundColor: vars.color.bgCard,
  border: `1px solid ${vars.color.hairline}`,
  borderRadius: vars.radius.lg,
  overflow: 'hidden',
})

export const panelRow = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['3'],
  padding: vars.space['5'],
  selectors: {
    '& + &': { borderTop: `1px solid ${vars.color.hairline}` },
  },
})

export const rowHeader = style({
  display: 'flex',
  alignItems: 'baseline',
  justifyContent: 'space-between',
  gap: vars.space['3'],
})

export const rowTitle = style({
  fontSize: vars.fontSize.md,
  fontWeight: 500,
  color: vars.color.textPrimary,
})

export const rowMeta = style({
  fontFamily: vars.font.mono,
  fontSize: vars.fontSize.xs,
  color: vars.color.textMuted,
  fontVariantNumeric: 'tabular-nums',
})
