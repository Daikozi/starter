import { tz } from '@date-fns/tz'
import { format, isValid } from 'date-fns'
import { enUS } from 'date-fns/locale/en-US'
import { fr } from 'date-fns/locale/fr'
import { Locale } from 'next-intl'

const locales = { fr, en: enUS }

type DateOptions = {
  locale: Locale
  timeZone: string
}

const formatInstant = (value: Date | number, { locale, timeZone }: DateOptions, pattern: string): string | null => {
  const date = tz(timeZone)(value)
  return isValid(date) ? format(date, pattern, { locale: locales[locale] }) : null
}

export const formatDate = (value: Date | number, options: DateOptions): string | null =>
  formatInstant(value, options, 'PPP')

export const formatDateTime = (value: Date | number, options: DateOptions): string | null =>
  formatInstant(value, options, 'PPPp')
