import { style } from '@vanilla-extract/css'
import { vars } from '../../../shared/styles/theme.css.js'

export const card = style({
  backgroundColor: vars.color.bgCard,
  border: `1px solid ${vars.color.hairline}`,
  borderRadius: vars.radius.lg,
  overflow: 'hidden',
})

export const head = style({
  display: 'flex',
  alignItems: 'baseline',
  justifyContent: 'space-between',
  gap: vars.space['3'],
  padding: `${vars.space['4']} ${vars.space['5']}`,
  borderBottom: `1px solid ${vars.color.hairline}`,
})

export const meta = style({
  fontFamily: vars.font.mono,
  fontSize: vars.fontSize.xs,
  color: vars.color.textSecondary,
  fontVariantNumeric: 'tabular-nums',
  textAlign: 'right',
})

export const well = style({
  aspectRatio: '16 / 10',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: vars.space['4'],
  backgroundColor: vars.color.bgDeep,
})

export const canvas = style({
  minWidth: 0,
  maxWidth: '100%',
  maxHeight: '100%',
  borderRadius: '2px',
  // 어두운 팔레트도 배경과 구분되도록 얇은 외곽선만 둔다
  boxShadow: `0 0 0 1px ${vars.color.hairline}`,
})
