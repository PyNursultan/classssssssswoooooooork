import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from './App'

test('renders app header', () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  )
  const linkElement = screen.getByText(/mini blog/i)
  expect(linkElement).toBeInTheDocument()
})
