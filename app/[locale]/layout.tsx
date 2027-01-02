import { FC } from 'react'

import '@/app/globals.css'
import { routing } from '@/i18n/routing'
import { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getLocale, getMessages, getTranslations } from 'next-intl/server'
import { ThemeProvider } from 'next-themes'

export const generateStaticParams = (): { locale: string }[] => routing.locales.map((locale) => ({ locale }))

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations('Home')
  return { title: t('greeting'), description: t('description') }
}

const RootLayout: FC<LayoutProps<'/[locale]'>> = async ({ children }) => {
  const locale = await getLocale()
  const { GreetingCounter, ThemePicker } = await getMessages()

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className="bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="system">
          <NextIntlClientProvider messages={{ GreetingCounter, ThemePicker }}>{children}</NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

export default RootLayout
