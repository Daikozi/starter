import { FC } from 'react'

import { homeContent } from './Home.content'

export const Home: FC = () => (
  <main>
    <div>{homeContent.greeting}</div>
  </main>
)
