import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import App from './App'

beforeEach(() => localStorage.clear())
afterEach(() => cleanup())

describe('portfolio interactions', () => {
  it('filters the project list by category', async () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Data & AI' }))

    expect(screen.getByRole('heading', { name: 'Req2Model' })).toBeInTheDocument()
    await waitFor(() => expect(screen.queryByRole('heading', { name: 'HungrySathi' })).not.toBeInTheDocument())
  })

  it('opens a project case study and closes it with Escape', async () => {
    render(<App />)
    fireEvent.click(screen.getAllByRole('button', { name: /Explore project/ })[0])

    expect(screen.getByRole('dialog', { name: 'Req2Model' })).toBeInTheDocument()
    fireEvent.keyDown(window, { key: 'Escape' })
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })

  it('switches themes and persists the selected theme across remounts', () => {
    const firstRender = render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Switch to light theme' }))

    expect(document.querySelector('.site-shell')).toHaveClass('light-mode')
    expect(localStorage.getItem('samyam-portfolio-theme')).toBe('light')
    firstRender.unmount()

    render(<App />)
    expect(document.querySelector('.site-shell')).toHaveClass('light-mode')
    expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('returns to dark mode when the theme control is activated again', () => {
    localStorage.setItem('samyam-portfolio-theme', 'light')
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Switch to dark theme' }))

    expect(document.querySelector('.site-shell')).not.toHaveClass('light-mode')
    expect(localStorage.getItem('samyam-portfolio-theme')).toBe('dark')
  })

  it('opens the mobile navigation and closes it after a section is selected', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Open navigation' }))

    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toHaveClass('nav-open')
    expect(screen.getByRole('button', { name: 'Close navigation' })).toHaveAttribute('aria-expanded', 'true')

    fireEvent.click(screen.getByRole('link', { name: 'About' }))
    expect(screen.getByRole('button', { name: 'Open navigation' })).toHaveAttribute('aria-expanded', 'false')
  })
})

  it('shows direct email and phone contact links', () => {
    render(<App />)
    expect(screen.getByRole('link', { name: /samyamkhadka707@gmail.com/i })).toHaveAttribute('href', 'mailto:samyamkhadka707@gmail.com')
    expect(screen.getByRole('link', { name: /9745401848/i })).toHaveAttribute('href', 'tel:+9779745401848')
    expect(screen.getByRole('link', { name: /9823364795/i })).toHaveAttribute('href', 'tel:+9779823364795')
  })
