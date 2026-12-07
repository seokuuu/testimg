import { recipe } from '@vanilla-extract/recipes'
import { vars, transition } from '../styles/theme.css.js'

export const segmentedTrack = recipe({
  base: {
    display: 'grid',
    gridAutoFlow: 'column',
    gridAutoColumns: '1fr',
    gap: vars.space['1'],
    padding: vars.space['1'],
    backgroundColor: vars.color.bgDeep,
    border: `1px solid ${vars.color.hairline}`,
  },
  variants: {
    size: {
      md: { borderRadius: '10px' },
      lg: { borderRadius: vars.radius.lg },
    },
  },
  defaultVariants: { size: 'md' },
})

export const segment = recipe({
  base: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid transparent',
    color: vars.color.textSecondary,
    fontWeight: 500,
    whiteSpace: 'nowrap',
    transition: transition('background-color', 'border-color', 'color'),
    selectors: {
      '&:hover': { color: vars.color.textPrimary },
    },
  },
  variants: {
    size: {
      // 안쪽 반경 = 바깥 반경 - 패딩(4px)
      md: { height: '32px', borderRadius: vars.radius.sm, fontSize: vars.fontSize.md },
      lg: { height: '40px', borderRadius: vars.radius.md, fontSize: vars.fontSize.base },
    },
    selected: {
      true: {
        backgroundColor: vars.color.bgRaised,
        borderColor: vars.color.hairline,
        color: vars.color.textPrimary,
        boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.06)',
      },
    },
  },
  defaultVariants: { size: 'md', selected: false },
})
