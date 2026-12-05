import { describe, expect, it } from 'vitest'
import { projects } from './projects'

describe('portfolio project catalogue', () => {
  it('contains the four projects presented in the portfolio', () => {
    expect(projects.map((project) => project.slug)).toEqual([
      'req2model',
      'hungrysathi',
      'cee-orbit',
      'myquiz',
    ])
  })

  it('gives every project a distinct slug and a useful technology stack', () => {
    const slugs = projects.map((project) => project.slug)
    expect(new Set(slugs).size).toBe(projects.length)
    for (const project of projects) {
      expect(project.stack.length).toBeGreaterThanOrEqual(3)
      expect(project.summary.trim().length).toBeGreaterThan(40)
    }
  })
})
