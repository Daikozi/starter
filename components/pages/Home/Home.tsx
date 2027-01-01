import { FC } from 'react'

import { homeContent } from './Home.content'

export const Home: FC = () => (
  <main>
    <h1>{homeContent.greeting}</h1>
  </main>
)
