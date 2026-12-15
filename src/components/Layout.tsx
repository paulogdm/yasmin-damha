import { Link, useLocation } from '@tanstack/react-router'
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import type { Category } from '../projects'
import { Icon } from './Icon'

const sections = {
  inicio: 'Início',
  projetos: 'Projetos',
  escritorio: 'Escritório',
  contato: 'Contato',
}

function usePortfolioState() {
  const [slide, setSlide] = useState(0)
  const [filter, setFilter] = useState<Category | 'todos'>('todos')
  const [expanded, setExpanded] = useState(false)
  return { slide, setSlide, filter, setFilter, expanded, setExpanded }
}

// Keep the visitor's selection across route changes without sharing state between SSR requests.
const PortfolioContext = createContext<ReturnType<typeof usePortfolioState> | null>(null)
export function usePortfolio() {
  const state = useContext(PortfolioContext)
  if (!state) throw new Error('Portfolio provider is missing')
  return state
}

export function Layout({ children }: { children: ReactNode }) {
  const state = usePortfolioState()
  const path = useLocation({ select: (location) => location.pathname })
  const [open, setOpen] = useState(false)
  const [sticky, setSticky] = useState(false)
  const [section, setSection] = useState('inicio')
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const home = path === '/'
  const solid = !home || sticky

  useEffect(() => {
    function update() {
      const hero = document.getElementById('inicio')
      if (!hero) return
      setSticky(window.scrollY > hero.offsetHeight * 0.67)
      const threshold = (header.current?.offsetHeight ?? 0) + window.innerHeight * 0.25
      const visible = Object.keys(sections).filter(
        (id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= threshold,
      )
      setSection(visible.at(-1) ?? 'inicio')
    }
    function resize() {
      if (window.innerWidth > 760) setOpen(false)
      update()
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', resize)
    }
  }, [path])
  useEffect(() => {
    if (!open) return
    const first = header.current?.querySelector<HTMLAnchorElement>('nav a')
    document.documentElement.classList.add('menu-open')
    first?.focus({ preventScroll: true })
    function handle(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
      if (event.key !== 'Tab') return
      if (!event.shiftKey && document.activeElement === toggle.current) {
        event.preventDefault()
        first?.focus()
      }
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        toggle.current?.focus()
      }
    }
    document.addEventListener('keydown', handle)
    return () => {
      document.documentElement.classList.remove('menu-open')
      document.removeEventListener('keydown', handle)
    }
  }, [open])
  return (
    <PortfolioContext.Provider value={state}>
      <a className="skip-link" href="#principal">
        Pular para o conteúdo
      </a>
      <header
        id="header"
        ref={header}
        className={[
          'header',
          solid ? 'solid' : '',
          home && sticky ? 'enter' : '',
          home && state.slide ? 'overlay-light' : '',
        ].join(' ')}
      >
        <Link
          className="brand"
          to="/"
          hash="inicio"
          aria-label="Yasmin Damha, página inicial"
          onClick={() => setOpen(false)}
        >
          <img
            src="/assets/marca/logotipo.webp"
            width="620"
            height="318"
            alt="Yasmin Damha — Arquitetura e Interiores"
          />
        </Link>
        <nav id="navigation" aria-label="Navegação principal">
          {Object.entries(sections).map(([id, label]) => {
            const contact = id === 'contato'
            const current = (home ? section : 'projetos') === id
            return (
              <Link
                key={id}
                to="/"
                hash={id}
                activeProps={{}}
                aria-current={current ? 'location' : undefined}
                data-current={current}
                className={contact ? 'outline contact-link' : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
                {contact && <Icon name="northeast" />}
              </Link>
            )
          })}
        </nav>
        <button
          ref={toggle}
          className="toggle"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-controls="navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </header>
      <main id="principal" tabIndex={-1} inert={open}>
        {children}
      </main>
    </PortfolioContext.Provider>
  )
}
