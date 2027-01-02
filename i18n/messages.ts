import { greetingCounterContent } from '@/components/container/GreetingCounter/GreetingCounter.content'
import { themePickerContent } from '@/components/container/ThemePicker/ThemePicker.content'
import { homeContent } from '@/components/pages/Home/Home.content'

import { routing } from './routing'

const fr = {
  Home: homeContent.fr,
  GreetingCounter: greetingCounterContent.fr,
  ThemePicker: themePickerContent.fr,
}

export const messages = {
  fr,
  en: {
    Home: { ...fr.Home, ...homeContent.en },
    GreetingCounter: { ...fr.GreetingCounter, ...greetingCounterContent.en },
    ThemePicker: { ...fr.ThemePicker, ...themePickerContent.en },
  },
}

declare module 'next-intl' {
  // eslint-disable-next-line @typescript-eslint/consistent-type-definitions -- Module augmentation requires interface merging.
  interface AppConfig {
    Locale: (typeof routing.locales)[number]
    Messages: typeof fr
  }
}
