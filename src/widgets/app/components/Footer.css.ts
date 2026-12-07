import { style } from '@vanilla-extract/css'
import { vars, mq, transition } from '../../../shared/styles/theme.css.js'

export const footer = style({
  width: '100%',
  borderTop: `1px solid ${vars.color.hairline}`,
})

export const inner = style({
  maxWidth: '1056px',
  marginInline: 'auto',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: vars.space['3'],
  padding: `${vars.space['6']} ${vars.space['4']}`,
  '@media': {
    [mq.sm]: { flexDirection: 'row', justifyContent: 'space-between' },
    [mq.lg]: { paddingInline: vars.space['6'] },
  },
})

export const copyright = style({
  fontSize: vars.fontSize.xs,
  color: vars.color.textMuted,
})

export const links = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'center',
  columnGap: vars.space['4'],
  rowGap: vars.space['2'],
})

export const link = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: vars.space['2'],
  fontSize: vars.fontSize.xs,
  color: vars.color.textMuted,
  transition: transition('color'),
  selectors: {
    '&:hover': { color: vars.color.textPrimary },
  },
})

export const repoList = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['2'],
})

export const repoLink = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space['3'],
  padding: `${vars.space['3']} ${vars.space['4']}`,
  backgroundColor: vars.color.bgRaised,
  border: `1px solid ${vars.color.hairline}`,
  borderRadius: vars.radius.md,
  transition: transition('background-color'),
  selectors: {
    '&:hover': { backgroundColor: vars.color.bgRaisedHover },
  },
})

export const repoIcon = style({
  color: vars.color.textSecondary,
  flexShrink: 0,
})

export const repoName = style({
  fontSize: vars.fontSize.md,
  fontWeight: 500,
  color: vars.color.textPrimary,
})

export const repoDesc = style({
  fontSize: vars.fontSize.xs,
  color: vars.color.textMuted,
})
