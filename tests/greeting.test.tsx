import { useState } from 'react'

import { fireEvent, render, screen } from '@testing-library/react'

import { Greeting, greeting, greetingNetworkError, greetingSuccess, greetingUrl } from './mocks/handlers'
import { server } from './mocks/server'

const GreetingExample = () => {
  const [message, setMessage] = useState('')

  const handleClick = async () => {
    setMessage('Loading…')
    try {
      const response = await fetch(greetingUrl)
      if (!response.ok) throw new Error('Request failed')
      const data = (await response.json()) as Greeting
      setMessage(data.message)
    } catch {
      setMessage('Greeting unavailable')
    }
  }

  return (
    <div>
      <button type="button" onClick={handleClick}>
        Load greeting
      </button>
      <p role="status">{message}</p>
    </div>
  )
}

it('shows a loading message until the greeting arrives', async () => {
  server.use(greetingSuccess(50))
  render(<GreetingExample />)
  fireEvent.click(screen.getByRole('button', { name: 'Load greeting' }))
  expect(screen.getByRole('status')).toHaveTextContent('Loading…')
  expect(await screen.findByText(greeting.message)).toBeVisible()
})

it('shows a fallback when the network fails', async () => {
  server.use(greetingNetworkError)
  render(<GreetingExample />)
  fireEvent.click(screen.getByRole('button', { name: 'Load greeting' }))
  expect(await screen.findByText('Greeting unavailable')).toBeVisible()
})
