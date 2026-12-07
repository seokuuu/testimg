import { style } from '@vanilla-extract/css'
import { vars, mq } from '../../shared/styles/theme.css.js'

export const shell = style({
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
})

export const main = style({
  flex: 1,
  width: '100%',
  maxWidth: '1056px',
  marginInline: 'auto',
  // 모바일 하단 고정 버튼 높이만큼 여백 확보
  padding: `${vars.space['8']} ${vars.space['4']} 112px`,
  '@media': {
    [mq.lg]: { padding: `${vars.space['12']} ${vars.space['6']} ${vars.space['16']}` },
  },
})

export const columns = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['6'],
  '@media': {
    [mq.lg]: { flexDirection: 'row', alignItems: 'flex-start', gap: vars.space['8'] },
  },
})

export const settingsColumn = style({
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['4'],
  '@media': {
    [mq.lg]: { flex: 1, minWidth: 0 },
  },
})

export const outputColumn = style({
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['3'],
  '@media': {
    [mq.lg]: { width: '400px', flexShrink: 0, position: 'sticky', top: vars.space['6'] },
  },
})

const adBase = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: vars.color.bgCard,
  border: `1px dashed ${vars.color.hairlineStrong}`,
  borderRadius: vars.radius.lg,
  fontSize: vars.fontSize.xs,
  color: vars.color.textMuted,
})

export const adTopWrap = style({
  width: '100%',
  display: 'flex',
  justifyContent: 'center',
  padding: `${vars.space['3']} ${vars.space['4']}`,
  borderBottom: `1px solid ${vars.color.hairline}`,
})

export const adTop = style([adBase, { width: '100%', maxWidth: '1008px', height: '90px' }])

export const adSide = style([adBase, {
  display: 'none',
  width: '100%',
  height: '250px',
  '@media': { [mq.lg]: { display: 'flex' } },
}])

export const adMobile = style([adBase, {
  marginTop: vars.space['6'],
  height: '100px',
  '@media': { [mq.lg]: { display: 'none' } },
}])
