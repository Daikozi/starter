'use client'

import { ComponentProps, FC, useState } from 'react'

import { GreetingCard } from '@/components/presentationals/GreetingCard/GreetingCard'

import { greetingPanelContent } from './GreetingPanel.content'

type GreetingPanelProps = {
  loadGreeting: () => Promise<string>
}

export const GreetingPanel: FC<GreetingPanelProps> = ({ loadGreeting }) => {
  const [status, setStatus] = useState<ComponentProps<typeof GreetingCard>['status']>('idle')
  const [message, setMessage] = useState('')

  const handleLoad = async () => {
    setStatus('loading')
    try {
      setMessage(await loadGreeting())
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section aria-label={greetingPanelContent.label}>
      <GreetingCard status={status} message={message} onLoad={handleLoad} />
    </section>
  )
}
