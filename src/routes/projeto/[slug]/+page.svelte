<script lang="ts">
  import { page } from '$app/state'
  import Icon from '#lib/components/Icon.svelte'
  import Photos from '#lib/components/Photos.svelte'
  import { modified } from '#lib/navigation.ts'
  import { categories, projects } from '#lib/projects.ts'
  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const project = $derived(data.project)
  const next = $derived(projects[(projects.indexOf(project) + 1) % projects.length])
  const source = $derived(page.state.source)
  const fromHero = $derived(source === 'hero')

  // Opened from the home page: go back in history so the visitor returns to where they were.
  function back(event: MouseEvent) {
    if (!source || modified(event)) return
    event.preventDefault()
    history.back()
  }
</script>

<svelte:head>
  <title>{project.name} | Yasmin Damha</title>
  <meta name="description" content={project.description} />
</svelte:head>

<article id="project">
  <div class="project-body">
    <div class="project-info">
      <a class="back" href={fromHero ? '/#inicio' : '/#projetos'} onclick={back}>
        <Icon name="arrow" direction="left" />
        <span>{fromHero ? 'Voltar ao início' : 'Voltar aos projetos'}</span>
      </a>
      <div>
        <p class="kicker" id="category">{categories[project.type]}</p>
        <h1 class="display" id="project-title">{project.name}</h1>
        <p id="description">{project.description}</p>
        <a href="/#contato" class="text-link">
          Falar com o escritório <Icon name="northeast" />
        </a>
      </div>
    </div>
    {#key project.slug}
      <Photos {project} />
    {/key}
  </div>
  <a class="next-project" href={'/projeto/' + next.slug}>
    <div>
      <p class="kicker">Próximo projeto</p>
      <h2 class="display">{next.name}</h2>
    </div>
    <Icon name="arrow" />
  </a>
</article>
