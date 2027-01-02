import preview from '@/.storybook/preview'
import { expect, within } from 'storybook/test'

import { Dialog } from './Dialog'
import { dialogContent, keyboardShortcuts } from './Dialog.content'

const { actions, ...labels } = keyboardShortcuts

const meta = preview.meta({
  title: 'Design System/Dialog',
  component: Dialog,
  parameters: { layout: 'centered' },
  args: labels,
  render: (props) => (
    <Dialog {...props}>
      <dl className="mt-5 divide-y divide-border text-sm">
        {actions.map(({ icon: Icon, label, keys }) => (
          <div key={label} className="flex items-center justify-between gap-2 py-3">
            <dt className="flex items-center gap-2">
              <Icon aria-hidden="true" size={16} />
              {label}
            </dt>
            <dd className="flex gap-1">
              {keys.map((key) => (
                <kbd
                  key={key}
                  className="rounded-md border border-b-2 border-border bg-secondary px-2 py-0.5 text-xs font-semibold text-secondary-foreground"
                >
                  {key}
                </kbd>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Dialog>
  ),
})

export const Default = meta.story({})

export const Open = meta.story({
  // Radix portals the dialog outside the Storybook canvas.
  parameters: { a11y: { context: '[role="dialog"]' } },
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    canvas.getByRole('button', { name: args.triggerLabel }).focus()
    await userEvent.keyboard('{Enter}')
    const body = within(canvasElement.ownerDocument.body)
    const dialog = await body.findByRole('dialog', { name: args.title })
    await expect(dialog).toHaveAccessibleDescription(args.description)
    const dismiss = within(dialog).getByRole('button', { name: args.dismissLabel ?? dialogContent.dismiss })
    await expect(dismiss).toHaveFocus()
    await userEvent.tab({ shift: true })
    await expect(within(dialog).getByRole('button', { name: args.closeLabel ?? dialogContent.close })).toHaveFocus()
    await userEvent.tab()
    await expect(dismiss).toHaveFocus()
  },
})
