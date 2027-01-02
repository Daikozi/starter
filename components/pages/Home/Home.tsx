import { FC } from 'react'

import { ThemePicker } from '@/components/container/ThemePicker/ThemePicker'

import { homeContent } from './Home.content'

export const Home: FC = () => (
  <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center gap-8 px-4 py-8">
    <h1 className="text-3xl font-semibold tracking-tight">{homeContent.greeting}</h1>
    <ThemePicker />
  </main>
)
