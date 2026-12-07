import { globalStyle } from '@vanilla-extract/css'
import { vars } from './theme.css.js'

globalStyle('*, *::before, *::after', {
  boxSizing: 'border-box',
  margin: 0,
  padding: 0,
  borderWidth: 0,
  borderStyle: 'solid',
  borderColor: 'currentColor',
})

globalStyle('html', {
  WebkitTextSizeAdjust: '100%',
  fontFamily: vars.font.sans,
  lineHeight: 1.5,
  colorScheme: 'dark',
})

globalStyle('body', {
  minHeight: '100vh',
  backgroundColor: vars.color.bgPage,
  color: vars.color.textPrimary,
  fontSize: vars.fontSize.md,
  WebkitFontSmoothing: 'antialiased',
  MozOsxFontSmoothing: 'grayscale',
  wordBreak: 'keep-all',
  overflowWrap: 'break-word',
})

globalStyle('#app', {
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
})

globalStyle('img, svg, canvas, video', {
  display: 'block',
  verticalAlign: 'middle',
})

globalStyle('button, input, select, textarea', {
  font: 'inherit',
  color: 'inherit',
  letterSpacing: 'inherit',
  backgroundColor: 'transparent',
})

globalStyle('button', {
  cursor: 'pointer',
})

globalStyle('button:disabled', {
  cursor: 'not-allowed',
})

globalStyle('a', {
  color: 'inherit',
  textDecoration: 'inherit',
})

globalStyle('ul, ol', {
  listStyle: 'none',
})

globalStyle('h1, h2, h3, h4, h5, h6', {
  fontSize: 'inherit',
  fontWeight: 'inherit',
})

globalStyle('textarea', {
  resize: 'vertical',
})

globalStyle(':focus-visible', {
  outline: `2px solid ${vars.color.accentFocus}`,
  outlineOffset: '2px',
})

globalStyle('::selection', {
  backgroundColor: vars.color.accent,
  color: vars.color.onAccent,
})
