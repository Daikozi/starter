'use client'

import { FC, useState } from 'react'

import { toggleButtonContent } from './ToggleButton.content'

type ToggleButtonProps = {
  label: string
  defaultPressed?: boolean
  disabled?: boolean
}

export const ToggleButton: FC<ToggleButtonProps> = ({ label, defaultPressed = false, disabled }) => {
  const [pressed, setPressed] = useState(defaultPressed)

  return (
    <button
      type="button"
      aria-pressed={pressed}
      disabled={disabled}
      onClick={() => setPressed((value) => !value)}
      className="rounded-full border px-4 py-2 disabled:opacity-50 aria-pressed:bg-primary aria-pressed:text-primary-foreground"
    >
      {label} <span aria-hidden="true">{pressed ? toggleButtonContent.on : toggleButtonContent.off}</span>
    </button>
  )
}
