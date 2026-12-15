<script lang="ts">
  import { follow, swipe } from '../navigation.ts'
  import { usePortfolio } from '../portfolio.svelte.ts'
  import { categories, featured, number } from '../projects.ts'
  import Arrow from './Arrow.svelte'
  import Gallery from './Gallery.svelte'
  import Icon from './Icon.svelte'

  const portfolio = usePortfolio()
  let open = $state(false)
  let previous = $state<number>()
  let hero: HTMLElement
  const project = $derived(featured[portfolio.slide])
  const [first, ...rest] = $derived(project.name.split(' '))

  function change(delta: number) {
    previous = portfolio.slide
    portfolio.slide = (portfolio.slide + delta + featured.length) % featured.length
  }
  const handlers = swipe(change)

  function keydown(event: KeyboardEvent) {
    if (
      open ||
      window.scrollY > hero.offsetHeight / 2 ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      hero.closest('[inert]')
    )
      return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      change(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }
</script>

<svelte:document onkeydown={keydown} />

<section
  id="inicio"
  class="hero"
  bind:this={hero}
  aria-roledescription="carrossel"
  aria-label="Projetos em destaque"
>
  <div class="hero-media" {...handlers}>
    {#each featured as { slug, frames }, i (slug)}
      <div
        data-project={slug}
        class={'frame ' + (portfolio.slide === i ? 'current' : previous === i ? 'outgoing' : '')}
        aria-hidden={portfolio.slide !== i}
      >
        <img
          fetchpriority={portfolio.slide === i ? 'high' : 'low'}
          src={frames[0].src}
          alt={frames[0].alt}
          width="1200"
          height="1500"
        />
      </div>
    {/each}
    <button
      class="expand"
      aria-label="Ampliar imagem do projeto"
      aria-haspopup="dialog"
      onclick={() => (open = true)}
    >
      <Icon name="corners" />
    </button>
  </div>
  <div class="hero-caption">
    <div class="intro">
      {#key project.slug}
        <div
          class={previous === undefined ? 'intro-copy' : 'intro-copy changing'}
          aria-live="polite"
          aria-atomic="true"
        >
          <p class="kicker">{categories[project.type]}</p>
          <h1 class="display">
            {first} <span>{rest.join(' ')}</span>
          </h1>
        </div>
      {/key}
      <a
        class="text-link"
        id="see-project"
        href={'/projeto/' + project.slug}
        onclick={(event) => follow(event, 'hero')}
      >
        Ver projeto <Icon name="northeast" />
      </a>
    </div>
    <div class="hero-controls">
      <div class="hero-arrows">
        <Arrow direction="previous" label="Projeto anterior" onclick={() => change(-1)} />
        <Arrow direction="next" label="Próximo projeto" onclick={() => change(1)} />
      </div>
      <div class="position" aria-hidden="true">
        <span id="hero-number">{number(portfolio.slide + 1)}</span>
        <span class="rail">
          <span
            style:width={100 / featured.length + '%'}
            style:transform={'translateX(' + portfolio.slide * 100 + '%)'}
          ></span>
        </span>
        <span id="hero-total">{number(featured.length)}</span>
      </div>
    </div>
  </div>
  {#if open}
    <Gallery {project} initial={0} onclose={() => (open = false)} />
  {/if}
</section>
