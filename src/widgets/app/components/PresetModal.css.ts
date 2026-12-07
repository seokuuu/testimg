import { style } from '@vanilla-extract/css'
import { vars, transition } from '../../../shared/styles/theme.css.js'

export const searchWrap = style({
  position: 'relative',
  padding: `${vars.space['3']} ${vars.space['4']}`,
  borderBottom: `1px solid ${vars.color.hairline}`,
})

export const searchIcon = style({
  position: 'absolute',
  left: '28px',
  top: '50%',
  transform: 'translateY(-50%)',
  color: vars.color.textMuted,
  pointerEvents: 'none',
})

export const searchInput = style({
  paddingLeft: '36px',
})

export const list = style({
  flex: 1,
  overflowY: 'auto',
  padding: vars.space['2'],
})

export const item = style({
  width: '100%',
  height: '40px',
  display: 'flex',
  alignItems: 'center',
  gap: vars.space['3'],
  paddingInline: vars.space['3'],
  borderRadius: vars.radius.md,
  textAlign: 'left',
  transition: transition('background-color'),
  selectors: {
    '&:hover': { backgroundColor: vars.color.bgRaised },
  },
})

export const itemSelected = style({
  backgroundColor: vars.color.bgRaised,
})

export const itemLabel = style({
  flex: 1,
  fontSize: vars.fontSize.md,
  fontWeight: 500,
  color: vars.color.textPrimary,
  fontVariantNumeric: 'tabular-nums',
})

export const itemRatio = style({
  fontFamily: vars.font.mono,
  fontSize: vars.fontSize.xs,
  color: vars.color.textMuted,
})

export const check = style({
  width: '16px',
  flexShrink: 0,
  color: vars.color.accent,
})

export const empty = style({
  padding: `${vars.space['8']} ${vars.space['4']}`,
  textAlign: 'center',
  fontSize: vars.fontSize.md,
  color: vars.color.textMuted,
})
