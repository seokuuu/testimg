import { style } from '@vanilla-extract/css'
import { vars, mq, transition } from '../styles/theme.css.js'

export const input = style({
  width: '100%',
  height: '40px',
  paddingInline: vars.space['3'],
  backgroundColor: vars.color.bgRaised,
  border: `1px solid ${vars.color.hairline}`,
  borderRadius: vars.radius.md,
  color: vars.color.textPrimary,
  // 16px 미만이면 iOS Safari가 포커스 시 화면을 확대한다
  fontSize: vars.fontSize.lg,
  fontVariantNumeric: 'tabular-nums',
  transition: transition('border-color', 'background-color'),
  selectors: {
    '&::placeholder': { color: vars.color.textMuted },
    '&:hover': { borderColor: vars.color.hairlineStrong },
    '&:focus': { outline: 'none', borderColor: vars.color.accentFocus },
  },
  '@media': {
    [mq.lg]: { fontSize: vars.fontSize.md },
  },
})

export const textarea = style([input, {
  height: 'auto',
  minHeight: '96px',
  paddingBlock: vars.space['2'],
  lineHeight: 1.6,
}])

export const select = style([input, {
  appearance: 'none',
  paddingRight: vars.space['8'],
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2385858b' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: `right ${vars.space['3']} center`,
}])

export const label = style({
  display: 'block',
  fontSize: vars.fontSize.sm,
  color: vars.color.textSecondary,
  marginBottom: vars.space['2'],
})

export const labelHint = style({
  color: vars.color.textMuted,
  marginLeft: vars.space['1'],
})

export const caption = style({
  fontSize: vars.fontSize.sm,
  lineHeight: 1.5,
  color: vars.color.textMuted,
})

export const errorText = style({
  fontSize: vars.fontSize.sm,
  lineHeight: 1.5,
  color: vars.color.negative,
})
