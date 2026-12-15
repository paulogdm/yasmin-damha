<script lang="ts">
  import { tick } from 'svelte'
  import { follow, motion } from '../navigation.ts'
  import { usePortfolio } from '../portfolio.svelte.ts'
  import { projects, type Category } from '../projects.ts'
  import Icon from './Icon.svelte'

  const filters: Record<'todos' | Category, string> = {
    todos: 'Todos',
    casas: 'Casas',
    interiores: 'Interiores',
    comerciais: 'Comerciais',
  }
  const keys = Object.keys(filters) as (keyof typeof filters)[]
  const limit = 6

  const portfolio = usePortfolio()
  const matching = $derived(
    projects.filter((p) => portfolio.filter === 'todos' || p.type === portfolio.filter),
  )
  const visible = $derived(
    portfolio.filter === 'todos' && !portfolio.expanded ? matching.slice(0, limit) : matching,
  )

  async function toggle() {
    const collapsing = portfolio.expanded
    portfolio.expanded = !collapsing
    await tick()
    const el = collapsing
      ? document.querySelector<HTMLElement>('.filters button')
      : document.querySelectorAll<HTMLElement>('.project-item')[limit]
    el?.focus({ preventScroll: true })
    if (collapsing) document.getElementById('projetos')?.scrollIntoView({ behavior: motion() })
    else el?.scrollIntoView({ behavior: motion(), block: 'nearest' })
  }
</script>

<section id="projetos" class="portfolio section-pad" aria-labelledby="projects-title">
  <div class="portfolio-top">
    <h2 id="projects-title" class="display">Projetos</h2>
    <div class="filters" role="group" aria-label="Filtrar projetos">
      {#each keys as key (key)}
        <button
          aria-pressed={portfolio.filter === key}
          data-filter={key}
          onclick={() => {
            portfolio.filter = key
            portfolio.expanded = false
          }}
        >
          {filters[key]}
        </button>
      {/each}
    </div>
  </div>
  <p class="sr-only" id="results" role="status">
    Exibindo {visible.length} de {matching.length} projetos.
  </p>
  <div class="projects-list">
    {#each visible as { slug, name, frames } (slug)}
      <a
        class="project-item"
        href={'/projeto/' + slug}
        onclick={(event) => follow(event, 'portfolio')}
      >
        <span class="item-picture">
          <img
            loading="lazy"
            decoding="async"
            width="800"
            height="1000"
            src={frames[0].src}
            alt={frames[0].alt}
          />
        </span>
        <span class="item-meta">
          <strong>{name}</strong>
          <Icon name="northeast" />
        </span>
      </a>
    {/each}
  </div>
  {#if portfolio.filter === 'todos' && matching.length > limit}
    <button class="outline show-more" aria-expanded={portfolio.expanded} onclick={toggle}>
      <span>{portfolio.expanded ? 'Mostrar menos' : 'Ver todos os projetos'}</span>
      <Icon name="arrow" direction="down" />
    </button>
  {/if}
</section>
