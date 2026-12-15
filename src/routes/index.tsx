import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { categories, featured, number, projectFor, projects, type Category } from '../projects'
import { Arrow, Gallery, motion, useSwipe } from '../components/Gallery'
import { Icon } from '../components/Icon'
import { usePortfolio } from '../components/Layout'
import { Studio } from '../components/Studio'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  const navigate = useNavigate()
  useEffect(() => {
    // Honor links from the original static version.
    const slug = window.location.hash.match(/^#projeto\/(.+)$/)?.[1]
    if (slug && projectFor(slug))
      void navigate({ to: '/projeto/$slug', params: { slug }, replace: true })
  }, [navigate])
  return (
    <div id="home">
      <Hero />
      <Portfolio />
      <Studio />
    </div>
  )
}

function Hero() {
  const { slide, setSlide } = usePortfolio()
  const [open, setOpen] = useState(false)
  const [previous, setPrevious] = useState<number>()
  const project = featured[slide]
  const [first, ...rest] = project.name.split(' ')
  function change(delta: number) {
    setPrevious(slide)
    setSlide((slide + delta + featured.length) % featured.length)
  }
  const swipe = useSwipe(change)
  useEffect(() => {
    function handle(event: KeyboardEvent) {
      const hero = document.getElementById('inicio')
      if (
        open ||
        !hero ||
        window.scrollY > hero.offsetHeight / 2 ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        hero.closest('[inert]')
      )
        return
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        setPrevious(slide)
        setSlide((slide + featured.length + (event.key === 'ArrowLeft' ? -1 : 1)) % featured.length)
      }
    }
    document.addEventListener('keydown', handle)
    return () => document.removeEventListener('keydown', handle)
  }, [open, slide, setSlide])
  return (
    <section
      id="inicio"
      className="hero"
      aria-roledescription="carrossel"
      aria-label="Projetos em destaque"
    >
      <div className="hero-media" {...swipe}>
        {featured.map(({ slug, frames }, i) => (
          <div
            key={slug}
            data-project={slug}
            className={'frame ' + (slide === i ? 'current' : previous === i ? 'outgoing' : '')}
            aria-hidden={slide !== i}
          >
            <img
              fetchPriority={slide === i ? 'high' : 'low'}
              src={frames[0].src}
              alt={frames[0].alt}
              width="1200"
              height="1500"
            />
          </div>
        ))}
        <button
          className="expand"
          aria-label="Ampliar imagem do projeto"
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
        >
          <Icon name="corners" />
        </button>
      </div>
      <div className="hero-caption">
        <div className="intro">
          <div
            key={project.slug}
            className={previous === undefined ? 'intro-copy' : 'intro-copy changing'}
            aria-live="polite"
            aria-atomic="true"
          >
            <p className="kicker">{categories[project.type]}</p>
            <h1 className="display">
              {first} <span>{rest.join(' ')}</span>
            </h1>
          </div>
          <Link
            className="text-link"
            id="see-project"
            to="/projeto/$slug"
            params={{ slug: project.slug }}
            state={{ source: 'hero' }}
          >
            Ver projeto <Icon name="northeast" />
          </Link>
        </div>
        <div className="hero-controls">
          <div className="hero-arrows">
            <Arrow direction="previous" label="Projeto anterior" onClick={() => change(-1)} />
            <Arrow direction="next" label="Próximo projeto" onClick={() => change(1)} />
          </div>
          <div className="position" aria-hidden="true">
            <span id="hero-number">{number(slide + 1)}</span>
            <span className="rail">
              <span
                style={{
                  width: 100 / featured.length + '%',
                  transform: 'translateX(' + slide * 100 + '%)',
                }}
              />
            </span>
            <span id="hero-total">{number(featured.length)}</span>
          </div>
        </div>
      </div>
      {open && <Gallery project={project} initial={0} onClose={() => setOpen(false)} />}
    </section>
  )
}

const filters: Record<'todos' | Category, string> = {
  todos: 'Todos',
  casas: 'Casas',
  interiores: 'Interiores',
  comerciais: 'Comerciais',
}
const limit = 6
function Portfolio() {
  const { filter, setFilter, expanded, setExpanded } = usePortfolio()
  const matching = projects.filter((p) => filter === 'todos' || p.type === filter)
  const visible = filter === 'todos' && !expanded ? matching.slice(0, limit) : matching
  function toggle() {
    setExpanded(!expanded)
    requestAnimationFrame(() => {
      const el = expanded
        ? document.querySelector<HTMLElement>('.filters button')
        : document.querySelectorAll<HTMLElement>('.project-item')[limit]
      el?.focus({ preventScroll: true })
      if (expanded) document.getElementById('projetos')?.scrollIntoView({ behavior: motion() })
      else el?.scrollIntoView({ behavior: motion(), block: 'nearest' })
    })
  }
  return (
    <section id="projetos" className="portfolio section-pad" aria-labelledby="projects-title">
      <div className="portfolio-top">
        <h2 id="projects-title" className="display">
          Projetos
        </h2>
        <div className="filters" role="group" aria-label="Filtrar projetos">
          {(Object.keys(filters) as (keyof typeof filters)[]).map((key) => (
            <button
              key={key}
              aria-pressed={filter === key}
              data-filter={key}
              onClick={() => {
                setFilter(key)
                setExpanded(false)
              }}
            >
              {filters[key]}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" id="results" role="status">
        Exibindo {visible.length} de {matching.length} projetos.
      </p>
      <div className="projects-list">
        {visible.map(({ slug, name, frames }) => (
          <Link
            key={slug}
            className="project-item"
            to="/projeto/$slug"
            params={{ slug }}
            state={{ source: 'portfolio' }}
          >
            <span className="item-picture">
              <img
                loading="lazy"
                decoding="async"
                width="800"
                height="1000"
                src={frames[0].src}
                alt={frames[0].alt}
              />
            </span>
            <span className="item-meta">
              <strong>{name}</strong>
              <Icon name="northeast" />
            </span>
          </Link>
        ))}
      </div>
      {filter === 'todos' && matching.length > limit && (
        <button className="outline show-more" aria-expanded={expanded} onClick={toggle}>
          <span>{expanded ? 'Mostrar menos' : 'Ver todos os projetos'}</span>
          <Icon name="arrow" direction="down" />
        </button>
      )}
    </section>
  )
}
