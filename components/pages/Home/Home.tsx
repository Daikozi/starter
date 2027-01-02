import { FC } from 'react'

import { GreetingCounter } from '@/components/container/GreetingCounter/GreetingCounter'
import { ThemePicker } from '@/components/container/ThemePicker/ThemePicker'
import { Link } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'
import { useLocale, useTranslations } from 'next-intl'

export const Home: FC = () => {
  const locale = useLocale()
  const t = useTranslations('Home')

  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center gap-8 px-4 py-8">
      <h1 className="text-3xl font-semibold tracking-tight">{t('greeting')}</h1>
      <ThemePicker />
      <nav aria-label={t('language')} className="flex items-center gap-4 text-sm">
        {routing.locales.map((language) =>
          language === locale ? (
            <span key={language} aria-current="page" className="font-semibold">
              {t(language)}
            </span>
          ) : (
            <Link
              key={language}
              href="/"
              locale={language}
              lang={language}
              className="inline-flex min-h-11 items-center text-primary underline underline-offset-4"
            >
              {t(language)}
            </Link>
          ),
        )}
      </nav>
      <GreetingCounter />
    </main>
  )
}
