import { themes } from 'storybook/theming'

export const prefersDark = window.matchMedia('(prefers-color-scheme: dark)')

export const storybookTheme = (preference: unknown): typeof themes.light => {
  if (preference === 'dark' || preference === 'light') return themes[preference]
  return prefersDark.matches ? themes.dark : themes.light
}
