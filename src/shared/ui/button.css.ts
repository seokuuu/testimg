import { recipe, type RecipeVariants } from '@vanilla-extract/recipes'
import { vars, transition } from '../styles/theme.css.js'

export const button = recipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: vars.space['2'],
    borderRadius: vars.radius.md,
    border: '1px solid transparent',
    fontWeight: 500,
    lineHeight: 1,
    whiteSpace: 'nowrap',
    transition: transition('background-color', 'border-color', 'color', 'transform'),
    selectors: {
      '&:active:not(:disabled)': { transform: 'scale(0.98)' },
    },
  },
  variants: {
    tone: {
      primary: {
        backgroundColor: vars.color.accent,
        color: vars.color.onAccent,
        selectors: {
          '&:hover:not(:disabled)': { backgroundColor: vars.color.accentHover },
          '&:disabled': {
            backgroundColor: vars.color.bgRaised,
            borderColor: vars.color.hairline,
            color: vars.color.textMuted,
          },
        },
      },
      secondary: {
        backgroundColor: vars.color.bgRaised,
        borderColor: vars.color.hairline,
        color: vars.color.textPrimary,
        selectors: {
          '&:hover:not(:disabled)': { backgroundColor: vars.color.bgRaisedHover },
          '&:disabled': { color: vars.color.textMuted },
        },
      },
      ghost: {
        color: vars.color.textSecondary,
        selectors: {
          '&:hover:not(:disabled)': { color: vars.color.textPrimary },
        },
      },
    },
    size: {
      sm: { height: '32px', paddingInline: vars.space['3'], fontSize: vars.fontSize.sm },
      md: { height: '40px', paddingInline: vars.space['4'], fontSize: vars.fontSize.md },
      lg: { height: '48px', paddingInline: vars.space['5'], fontSize: vars.fontSize.lg, borderRadius: '10px' },
    },
    block: {
      true: { width: '100%' },
    },
  },
  defaultVariants: {
    tone: 'secondary',
    size: 'md',
  },
})

export type ButtonVariants = RecipeVariants<typeof button>
