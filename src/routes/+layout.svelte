<script lang="ts">
  import '#lib/styles.css'
  import { afterNavigate } from '$app/navigation'
  import { page } from '$app/state'
  import Icon from '#lib/components/Icon.svelte'
  import Symbols from '#lib/components/Symbols.svelte'
  import { PortfolioState, providePortfolio } from '#lib/portfolio.svelte.ts'
  import type { LayoutProps } from './$types'

  let { children }: LayoutProps = $props()

  const sections = {
    inicio: 'Início',
    projetos: 'Projetos',
    escritorio: 'Escritório',
    contato: 'Contato',
  }

  const portfolio = providePortfolio(new PortfolioState())
  let open = $state(false)
  let sticky = $state(false)
  let section = $state('inicio')
  let header: HTMLElement
  let toggle: HTMLButtonElement
  const home = $derived(page.url.pathname === '/')
  const solid = $derived(!home || sticky)

  function update() {
    const hero = document.getElementById('inicio')
    if (!hero) return
    sticky = window.scrollY > hero.offsetHeight * 0.67
    const threshold = header.offsetHeight + window.innerHeight * 0.25
    const visible = Object.keys(sections).filter(
      (id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= threshold,
    )
    section = visible.at(-1) ?? 'inicio'
  }

  function resize() {
    if (window.innerWidth > 760) open = false
    update()
  }

  afterNavigate(update)

  // While the mobile menu is open, trap focus between its links and the toggle.
  $effect(() => {
    if (!open) return
    const first = header.querySelector<HTMLAnchorElement>('nav a')
    document.documentElement.classList.add('menu-open')
    first?.focus({ preventScroll: true })
    function handle(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        open = false
        toggle.focus()
      }
      if (event.key !== 'Tab') return
      if (!event.shiftKey && document.activeElement === toggle) {
        event.preventDefault()
        first?.focus()
      }
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        toggle.focus()
      }
    }
    document.addEventListener('keydown', handle)
    return () => {
      document.documentElement.classList.remove('menu-open')
      document.removeEventListener('keydown', handle)
    }
  })
</script>

<svelte:window onscroll={update} onresize={resize} />

<Symbols />
<a class="skip-link" href="#principal">Pular para o conteúdo</a>
<header
  id="header"
  bind:this={header}
  class={[
    'header',
    {
      solid,
      enter: home && sticky,
      'overlay-light': home && portfolio.slide > 0,
    },
  ]}
>
  <a
    class="brand"
    href="/#inicio"
    aria-label="Yasmin Damha, página inicial"
    onclick={() => (open = false)}
  >
    <img
      src="/assets/marca/logotipo.webp"
      width="620"
      height="318"
      alt="Yasmin Damha — Arquitetura e Interiores"
    />
  </a>
  <nav id="navigation" aria-label="Navegação principal">
    {#each Object.entries(sections) as [id, label] (id)}
      {@const contact = id === 'contato'}
      {@const current = (home ? section : 'projetos') === id}
      <a
        href={'/#' + id}
        aria-current={current ? 'location' : undefined}
        data-current={current}
        class={contact ? 'outline contact-link' : undefined}
        onclick={() => (open = false)}
      >
        {label}
        {#if contact}<Icon name="northeast" />{/if}
      </a>
    {/each}
  </nav>
  <button
    bind:this={toggle}
    class="toggle"
    aria-label={open ? 'Fechar menu' : 'Abrir menu'}
    aria-controls="navigation"
    aria-expanded={open}
    onclick={() => (open = !open)}
  >
    <span></span>
    <span></span>
  </button>
</header>
<main id="principal" tabindex="-1" inert={open}>
  {@render children()}
</main>
