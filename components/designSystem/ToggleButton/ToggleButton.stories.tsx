import preview from '@/.storybook/preview'

import { ToggleButton } from './ToggleButton'

const meta = preview.meta({
  title: 'Design System/ToggleButton',
  component: ToggleButton,
  parameters: { layout: 'centered' },
  args: { label: 'Notifications' },
})

export const Default = meta.story({})
export const Disabled = meta.story({ args: { disabled: true } })
