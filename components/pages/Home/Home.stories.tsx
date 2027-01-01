import preview from '@/.storybook/preview'

import { Home } from './Home'

const meta = preview.meta({
  title: 'Pages/Home',
  component: Home,
  parameters: { layout: 'fullscreen' },
})

export const Default = meta.story({})
