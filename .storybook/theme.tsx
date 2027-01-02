import { FC, PropsWithChildren, useLayoutEffect, useRef, useSyncExternalStore } from 'react'

import { DocsContainer, DocsContainerProps } from '@storybook/addon-docs/blocks'
import { Decorator } from '@storybook/nextjs-vite'
import { ThemeProvider, useTheme } from 'next-themes'
import { GLOBALS_UPDATED, UPDATE_GLOBALS } from 'storybook/internal/core-events'
import { addons } from 'storybook/preview-api'

import { prefersDark, storybookTheme } from './palette'

const preference = (value: unknown) => (value === 'dark' || value === 'light' ? value : 'system')

export const themeKey = (id: string): string => `storybook:theme:${id}`

// Storybook renders on the client, so the pre-hydration script should stay inert.
export const withTheme: Decorator = (Story, { id, globals }) => (
  <ThemeProvider
    attribute="class"
    storageKey={themeKey(id)}
    defaultTheme={preference(globals.theme)}
    scriptProps={{ type: 'text/plain' }}
  >
    <Story />
  </ThemeProvider>
)

// Keep the toolbar and the interactive picker in sync without remounting the story.
export const SyncTheme: Decorator = (Story, { globals, storyGlobals }) => {
  const { theme, setTheme } = useTheme()
  const selected = preference(globals.theme)
  const fixed = 'theme' in storyGlobals
  const previous = useRef(selected)
  useLayoutEffect(() => {
    if (previous.current !== selected) {
      previous.current = selected
      setTheme(selected)
    } else if (theme && theme !== selected && !fixed) {
      addons.getChannel().emit(UPDATE_GLOBALS, { globals: { theme } })
    }
  }, [selected, fixed, theme, setTheme])
  return <Story />
}

export const ThemedDocsContainer: FC<PropsWithChildren<DocsContainerProps>> = ({ context, children }) => {
  const theme = useSyncExternalStore(
    (notify) => {
      context.channel.on(GLOBALS_UPDATED, notify)
      prefersDark.addEventListener('change', notify)
      return () => {
        context.channel.off(GLOBALS_UPDATED, notify)
        prefersDark.removeEventListener('change', notify)
      }
    },
    () => {
      const globals = context.getStoryContext(context.storyById()).userGlobals as Record<string, unknown>
      return storybookTheme(globals.theme)
    },
  )
  return (
    <DocsContainer context={context} theme={theme}>
      {children}
    </DocsContainer>
  )
}

export const resetTheme = ({ id }: { id: string }): (() => void) => {
  localStorage.removeItem(themeKey(id))
  return () => {
    localStorage.removeItem(themeKey(id))
    document.documentElement.classList.remove('light', 'dark')
    document.documentElement.style.removeProperty('color-scheme')
  }
}
