import preview from '@/.storybook/preview'
import { greeting } from '@/tests/mocks/greeting'

import { GreetingPanel } from './GreetingPanel'

const meta = preview.meta({
  title: 'Container/GreetingPanel',
  component: GreetingPanel,
  parameters: { layout: 'centered' },
  args: { loadGreeting: () => Promise.resolve(greeting.message) },
})

export const Default = meta.story({})
export const NetworkError = meta.story({
  args: { loadGreeting: () => Promise.reject(new Error('Offline')) },
})
