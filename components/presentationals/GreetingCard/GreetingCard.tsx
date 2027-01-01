import { FC } from 'react'

import { greetingCardContent } from './GreetingCard.content'
import { greetingCardStyles } from './GreetingCard.styles'

type GreetingCardProps = {
  /** Current state of the request. */
  status: 'idle' | 'loading' | 'success' | 'error'
  /** Text returned by the greeting service. */
  message: string
  /** Request a greeting or retry after a network error. */
  onLoad: () => void
}

export const GreetingCard: FC<GreetingCardProps> = ({ status, message, onLoad: handleLoad }) => {
  const loading = status === 'loading'
  const label = status === 'success' ? message : greetingCardContent[status]

  return (
    <article className={greetingCardStyles.card}>
      <svg viewBox="0 0 320 128" aria-hidden="true" className={greetingCardStyles.illustration}>
        <circle cx="221" cy="61" r="36" fill="#fb8658" />
        <path d="M0 66 64 42 150 87 259 54 320 72V128H0Z" fill="#e5aa80" />
        <path d="M0 96 87 57 159 99 241 81 320 45V128H0Z" fill="#50928b" />
        <path d="M0 63Q132 146 320 83V128H0Z" fill="#174c50" />
        <path d="M112 30q6-1 9 5 4-6 10-5m9-10q4 0 7 4 3-4 7-4" fill="none" stroke="#174c50" strokeWidth="2" />
      </svg>
      <div className={greetingCardStyles.body}>
        <p role="status" className={greetingCardStyles.status}>
          {label}
        </p>
        <button type="button" disabled={loading} onClick={handleLoad} className={greetingCardStyles.button}>
          {status === 'error' ? greetingCardContent.retry : greetingCardContent.load}
        </button>
      </div>
    </article>
  )
}
