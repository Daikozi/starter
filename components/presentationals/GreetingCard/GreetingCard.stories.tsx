import preview from '@/.storybook/preview'
import { greeting } from '@/tests/mocks/greeting'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'

import { GreetingCard } from './GreetingCard'

const meta = preview.meta({
  title: 'Presentationals/GreetingCard',
  component: GreetingCard,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Displays a greeting and announces changes to assistive technology. Retry a failed request or edit the message in Controls.',
      },
    },
  },
  args: { status: 'idle', message: greeting.message, onLoad: fn() },
  argTypes: {
    status: { control: 'radio', options: ['idle', 'loading', 'success', 'error'] },
    onLoad: { control: false },
  },
  render: (args) => {
    const [, updateArgs] = useArgs()
    const handleLoad = () => {
      args.onLoad()
      updateArgs({ status: 'success' })
    }

    return <GreetingCard {...args} onLoad={handleLoad} />
  },
})

export const Idle = meta.story({})
export const Loading = meta.story({ args: { status: 'loading' } })
export const Success = meta.story({ args: { status: 'success' } })
export const NetworkError = meta.story({ args: { status: 'error' } })
