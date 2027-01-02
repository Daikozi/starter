import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events'
import { addons } from 'storybook/manager-api'

import { prefersDark, storybookTheme } from './palette'

addons.register('starter/theme', (api) => {
  // A fixed example should not change the user's sidebar and toolbar preference.
  const applyTheme = () => api.setOptions({ theme: storybookTheme(api.getUserGlobals().theme) })
  api.on(SET_GLOBALS, applyTheme)
  api.on(GLOBALS_UPDATED, applyTheme)
  prefersDark.addEventListener('change', applyTheme)
})
