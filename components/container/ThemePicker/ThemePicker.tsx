'use client'

import { FC, useId, useSyncExternalStore } from 'react'

import { useTranslations } from 'next-intl'
import { useTheme } from 'next-themes'

import { themes } from './ThemePicker.content'

// next-themes handles subscriptions. Keep the selection unset during server rendering and hydration.
const subscribe = () => () => undefined

export const ThemePicker: FC = () => {
  const t = useTranslations('ThemePicker')
  const name = useId()
  const { theme, setTheme } = useTheme()
  const selection = useSyncExternalStore(
    subscribe,
    () => theme,
    () => undefined,
  )

  return (
    <fieldset disabled={!selection}>
      <legend className="mb-2 text-sm font-semibold">{t('label')}</legend>
      <div className="flex flex-wrap gap-1 rounded-xl border border-border bg-card p-1 text-card-foreground">
        {themes.map((value) => (
          <label
            key={value}
            className="flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium hover:bg-secondary has-checked:bg-accent has-checked:text-accent-foreground has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"
          >
            <input
              type="radio"
              name={name}
              value={value}
              checked={selection === value}
              onChange={() => setTheme(value)}
              className="size-4 accent-primary"
            />
            {t(value)}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
