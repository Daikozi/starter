import ArrowLeft from 'lucide-react/icons/arrow-left'
import ArrowRight from 'lucide-react/icons/arrow-right'
import X from 'lucide-react/icons/x'

export const dialogContent = { close: 'Got it', dismiss: 'Close dialog' }

export const keyboardShortcuts = {
  triggerLabel: 'Keyboard shortcuts',
  title: 'Keyboard navigation',
  description: 'Use these shortcuts while the dialog is open.',
  actions: [
    { icon: ArrowRight, label: 'Move forward', keys: ['Tab'] },
    { icon: ArrowLeft, label: 'Move back', keys: ['Shift', 'Tab'] },
    { icon: X, label: 'Close dialog', keys: ['Esc'] },
  ],
}
