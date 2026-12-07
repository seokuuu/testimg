import { style } from '@vanilla-extract/css'
import { vars, mq } from '../../../shared/styles/theme.css.js'

export const header = style({
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: vars.space['4'],
  marginBottom: vars.space['8'],
  '@media': {
    [mq.lg]: { marginBottom: vars.space['10'] },
  },
})

export const brand = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['2'],
})

export const wordmark = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space['2'],
  fontSize: '22px',
  fontWeight: 700,
  lineHeight: 1,
  letterSpacing: '-0.01em',
  // cv08: 세리프가 있는 대문자 I. 'TestImg'가 'Testlmg'로 읽히지 않게 한다
  fontFeatureSettings: "'cv08'",
  color: vars.color.textPrimary,
})

export const wordmarkAccent = style({
  color: vars.color.accent,
})

export const subtitle = style({
  fontSize: vars.fontSize.base,
  lineHeight: 1.6,
  color: vars.color.textSecondary,
  textWrap: 'balance',
})
