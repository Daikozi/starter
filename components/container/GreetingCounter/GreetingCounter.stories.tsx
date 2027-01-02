import preview from '@/.storybook/preview'

import { GreetingCounter } from './GreetingCounter'

const meta = preview.meta({
  title: 'Container/GreetingCounter',
  component: GreetingCounter,
  parameters: { layout: 'centered' },
})

export const Default = meta.story({ globals: { locale: 'en' } })
export const French = meta.story({ globals: { locale: 'fr' } })
