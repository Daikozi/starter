import { messages } from '@/i18n/messages'
import { routing } from '@/i18n/routing'
import { Decorator } from '@storybook/nextjs-vite'
import { NextIntlClientProvider, hasLocale } from 'next-intl'

export const withLocale: Decorator = (Story, { globals }) => {
  const locale = hasLocale(routing.locales, globals.locale) ? globals.locale : routing.defaultLocale
  return (
    <NextIntlClientProvider locale={locale} messages={messages[locale]} timeZone="UTC">
      <div lang={locale}>
        <Story />
      </div>
    </NextIntlClientProvider>
  )
}
