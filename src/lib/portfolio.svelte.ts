import { createContext } from 'svelte'
import type { Category } from './projects.ts'

// Keeps the visitor's selection across route changes without sharing state between prerendered pages.
export class PortfolioState {
  slide = $state(0)
  filter = $state<Category | 'todos'>('todos')
  expanded = $state(false)
}

export const [usePortfolio, providePortfolio] = createContext<PortfolioState>()
