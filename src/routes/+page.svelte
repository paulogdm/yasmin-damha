<script lang="ts">
  import { onMount } from 'svelte'
  import { goto } from '$app/navigation'
  import Hero from '#lib/components/Hero.svelte'
  import Portfolio from '#lib/components/Portfolio.svelte'
  import Studio from '#lib/components/Studio.svelte'
  import { projectFor } from '#lib/projects.ts'

  onMount(() => {
    // Honor links from the original static version (#projeto/<slug>).
    const slug = window.location.hash.match(/^#projeto\/(.+)$/)?.[1]
    if (slug && projectFor(slug)) void goto('/projeto/' + slug, { replace: true })
  })
</script>

<svelte:head>
  <title>Yasmin Damha | Arquitetura e Interiores em São Carlos</title>
  <meta
    name="description"
    content="Conheça os projetos residenciais, comerciais e de interiores de Yasmin Damha, arquiteta em São Carlos, SP."
  />
</svelte:head>

<div id="home">
  <Hero />
  <Portfolio />
  <Studio />
</div>
