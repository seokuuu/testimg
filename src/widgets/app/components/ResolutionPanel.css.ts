import { style } from '@vanilla-extract/css'
import { vars, transition } from '../../../shared/styles/theme.css.js'

export const presetTrigger = style({
  width: '100%',
  height: '44px',
  display: 'flex',
  alignItems: 'center',
  gap: vars.space['3'],
  paddingInline: vars.space['3'],
  backgroundColor: vars.color.bgRaised,
  border: `1px solid ${vars.color.hairline}`,
  borderRadius: vars.radius.md,
  textAlign: 'left',
  transition: transition('border-color', 'background-color'),
  selectors: {
    '&:hover': { borderColor: vars.color.hairlineStrong, backgroundColor: vars.color.bgRaisedHover },
  },
})

export const presetValue = style({
  flex: 1,
  fontSize: vars.fontSize.base,
  fontWeight: 500,
  color: vars.color.textPrimary,
  fontVariantNumeric: 'tabular-nums',
})

export const presetRatio = style({
  fontFamily: vars.font.mono,
  fontSize: vars.fontSize.xs,
  color: vars.color.textMuted,
})

export const chevron = style({
  color: vars.color.textMuted,
  flexShrink: 0,
})

export const dimensionGrid = style({
  display: 'grid',
  gridTemplateColumns: '1fr auto 1fr',
  alignItems: 'end',
  gap: vars.space['3'],
})

export const dimensionField = style({
  minWidth: 0,
})

export const times = style({
  height: '40px',
  display: 'flex',
  alignItems: 'center',
  color: vars.color.textMuted,
})
