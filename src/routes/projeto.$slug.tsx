import { createFileRoute, Link, notFound, useLocation, useRouter } from '@tanstack/react-router'
import { useState, type CSSProperties } from 'react'
import { categories, projects, projectFor, type Project } from '../projects'
import { Icon } from '../components/Icon'
import { Gallery } from '../components/Gallery'

export const Route = createFileRoute('/projeto/$slug')({
  loader: ({ params }) => {
    const project = projectFor(params.slug)
    if (!project) throw notFound()
    return { name: project.name, description: project.description }
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: (loaderData?.name ?? 'Projeto não encontrado') + ' | Yasmin Damha' },
      { name: 'description', content: loaderData?.description },
    ],
  }),
  component: ProjectPage,
})

function ProjectPage() {
  const { slug } = Route.useParams()
  const project = projectFor(slug)
  if (!project) throw notFound()
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return (
    <article id="project">
      <div className="project-body">
        <div className="project-info">
          <BackLink />
          <div>
            <p className="kicker" id="category">
              {categories[project.type]}
            </p>
            <h1 className="display" id="project-title">
              {project.name}
            </h1>
            <p id="description">{project.description}</p>
            <Link to="/" hash="contato" className="text-link">
              Falar com o escritório <Icon name="northeast" />
            </Link>
          </div>
        </div>
        <Photos key={slug} project={project} />
      </div>
      <Link className="next-project" to="/projeto/$slug" params={{ slug: next.slug }}>
        <div>
          <p className="kicker">Próximo projeto</p>
          <h2 className="display">{next.name}</h2>
        </div>
        <Icon name="arrow" />
      </Link>
    </article>
  )
}

function BackLink() {
  const router = useRouter()
  const source = useLocation({ select: (location) => location.state.source })
  const fromHero = source === 'hero'
  return (
    <Link
      className="back"
      to="/"
      hash={fromHero ? 'inicio' : 'projetos'}
      onClick={(event) => {
        if (
          source &&
          router.history.canGoBack() &&
          !event.metaKey &&
          !event.ctrlKey &&
          !event.shiftKey &&
          !event.altKey
        ) {
          event.preventDefault()
          router.history.back()
        }
      }}
    >
      <Icon name="arrow" direction="left" />
      <span>{fromHero ? 'Voltar ao início' : 'Voltar aos projetos'}</span>
    </Link>
  )
}

function Photos({ project }: { project: Project }) {
  const [selected, select] = useState<number | null>(null)
  return (
    <div id="project-images">
      {project.frames.map(({ wide, src, alt }, i) => {
        const [width, height] = (wide || '4/5').split('/').map(Number)
        return (
          <button
            key={src}
            className={wide ? 'picture wide' : 'picture'}
            aria-haspopup="dialog"
            aria-label={'Ampliar imagem ' + (i + 1) + ' — ' + alt}
            style={{ '--ratio': wide } as CSSProperties}
            onClick={() => select(i)}
          >
            <img
              src={src}
              alt={alt}
              decoding="async"
              loading={i < 2 ? 'eager' : 'lazy'}
              width={width}
              height={height}
            />
            <Icon name="corners" />
          </button>
        )
      })}
      {selected !== null && (
        <Gallery project={project} initial={selected} onClose={() => select(null)} />
      )}
    </div>
  )
}
