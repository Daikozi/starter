'use client'

import { FC, useState } from 'react'

import { useTranslations } from 'next-intl'

export const GreetingCounter: FC = () => {
  const t = useTranslations('GreetingCounter')
  const [count, setCount] = useState(0)

  return (
    <div className="flex flex-wrap items-center gap-4">
      <button
        type="button"
        className="min-h-11 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        onClick={() => setCount((previous) => previous + 1)}
      >
        {t('action')}
      </button>
      <output className="text-sm text-muted-foreground">{t('count', { count })}</output>
    </div>
  )
}
