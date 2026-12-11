import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import App from './App'

beforeEach(() => localStorage.clear())
afterEach(() => cleanup())

describe('portfolio interactions', () => {
  it('shows the original Shiva statue photograph in the hero', () => {
    render(<App />)
    expect(screen.getByRole('img', { name: /Samyam standing beside a large Shiva statue/i })).toHaveAttribute('src', '/images/samyam-shiva-photo.webp')
  })

  it('opens the command palette with Ctrl+K and filters destinations', () => {
    render(<App />)
    fireEvent.keyDown(window, { key: 'k', ctrlKey: true })
    expect(screen.getByRole('dialog', { name: /quick navigation/i })).toBeInTheDocument()
    fireEvent.change(screen.getByRole('textbox', { name: 'Search portfolio sections' }), { target: { value: 'contact' } })
    expect(screen.getByRole('button', { name: /get in touch/i })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /technical toolbox/i })).not.toBeInTheDocument()
  })

  it('closes the command palette with Escape', async () => {
    render(<App />)
    fireEvent.keyDown(window, { key: 'k', metaKey: true })
    fireEvent.keyDown(window, { key: 'Escape' })
    await waitFor(() => expect(screen.queryByRole('dialog', { name: /quick navigation/i })).not.toBeInTheDocument())
  })

  it('filters projects and opens a detailed case study', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Data & AI' }))
    expect(screen.getByRole('heading', { name: 'Req2Model' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'HungrySathi' })).not.toBeInTheDocument()
    fireEvent.click(screen.getAllByRole('button', { name: /Explore project/i })[0])
    expect(screen.getByRole('dialog', { name: 'Req2Model' })).toBeInTheDocument()
  })

  it('switches themes and persists the selected preference', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Switch to light theme' }))
    expect(document.querySelector('.site-shell')).toHaveClass('light-mode')
    expect(localStorage.getItem('samyam-portfolio-theme')).toBe('light')
  })

  it('keeps direct email and phone links available', () => {
    render(<App />)
    expect(screen.getByRole('link', { name: /samyamkhadka707@gmail.com/i })).toHaveAttribute('href', 'mailto:samyamkhadka707@gmail.com')
    expect(screen.getByRole('link', { name: /9745401848/i })).toHaveAttribute('href', 'tel:+9779745401848')
  })
})
