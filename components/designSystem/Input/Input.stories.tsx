import { ComponentProps } from 'react'

import preview from '@/.storybook/preview'
import { Decorator } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'

import { Input } from './Input'
import { inputContent } from './Input.content'

type InputStoryArgs = Pick<
  ComponentProps<typeof Input>,
  'type' | 'autoComplete' | 'placeholder' | 'defaultValue' | 'disabled' | 'aria-invalid'
>

const meta = preview.meta<InputStoryArgs, Decorator<InputStoryArgs>>({
  title: 'Design System/Input',
  component: Input,
  parameters: { layout: 'centered' },
  args: { type: 'email', autoComplete: 'email', placeholder: inputContent.placeholder },
  render: (args, { id }) => (
    <div className="w-96 max-w-[calc(100vw-2rem)] space-y-2 rounded-xl border border-border bg-card p-6 text-sm text-card-foreground shadow-sm">
      <label className="block font-semibold" htmlFor={id}>
        {inputContent.label}
      </label>
      <Input {...args} id={id} aria-describedby={id + '-message'} />
      <p className={args['aria-invalid'] ? 'text-destructive' : 'text-muted-foreground'} id={id + '-message'}>
        {args['aria-invalid'] ? inputContent.error : inputContent.hint}
      </p>
    </div>
  ),
})

export const Default = meta.story({})

export const Invalid = meta.story({
  args: { 'aria-invalid': true, defaultValue: inputContent.incompleteAddress },
  play: async ({ canvas }) => {
    const field = canvas.getByRole('textbox', { name: inputContent.label })
    await expect(field).toBeInvalid()
    await expect(field).toHaveAccessibleDescription(inputContent.error)
  },
})

export const Disabled = meta.story({ args: { disabled: true, defaultValue: inputContent.address } })

export const Dark = meta.story({
  globals: { theme: 'dark' },
  parameters: { docs: { story: { inline: false } } },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.ownerDocument.documentElement).toHaveClass('dark')
  },
})
