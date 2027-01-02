'use client'

import { FC, ReactNode } from 'react'

import * as RadixDialog from '@radix-ui/react-dialog'
import X from 'lucide-react/icons/x'

import { dialogContent } from './Dialog.content'
import { dialogStyles } from './Dialog.styles'

type DialogProps = {
  triggerLabel: string
  title: string
  description: string
  children?: ReactNode
  closeLabel?: string
  dismissLabel?: string
}

export const Dialog: FC<DialogProps> = ({
  triggerLabel,
  title,
  description,
  children,
  closeLabel = dialogContent.close,
  dismissLabel = dialogContent.dismiss,
}) => (
  <RadixDialog.Root>
    <RadixDialog.Trigger className={dialogStyles.button}>{triggerLabel}</RadixDialog.Trigger>
    <RadixDialog.Portal>
      <RadixDialog.Overlay className={dialogStyles.overlay}>
        <RadixDialog.Content className={dialogStyles.panel}>
          <div className="flex items-start justify-between gap-4">
            <RadixDialog.Title className="text-xl font-semibold">{title}</RadixDialog.Title>
            <RadixDialog.Close className={dialogStyles.dismiss} aria-label={dismissLabel}>
              <X aria-hidden="true" size={20} />
            </RadixDialog.Close>
          </div>
          <RadixDialog.Description className="mt-2 text-sm text-muted-foreground">
            {description}
          </RadixDialog.Description>
          {children}
          <div className="mt-6 flex justify-end">
            <RadixDialog.Close className={dialogStyles.button}>{closeLabel}</RadixDialog.Close>
          </div>
        </RadixDialog.Content>
      </RadixDialog.Overlay>
    </RadixDialog.Portal>
  </RadixDialog.Root>
)
