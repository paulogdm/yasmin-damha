<script lang="ts">
  import { onMount, untrack } from 'svelte'
  import { motion, swipe } from '../navigation.ts'
  import { number, type Project } from '../projects.ts'
  import Arrow from './Arrow.svelte'
  import Icon from './Icon.svelte'

  let { project, initial, onclose }: { project: Project; initial: number; onclose: () => void } =
    $props()

  let index = $state(untrack(() => initial))
  let dialog: HTMLDialogElement
  let film: HTMLDivElement
  const frames = $derived(project.frames)
  const frame = $derived(frames[index])

  function change(delta: number) {
    index = (index + frames.length + delta) % frames.length
  }
  const handlers = swipe(change)

  onMount(() => {
    dialog.showModal()
    return () => dialog.close()
  })

  // Keep the active thumbnail centred in the film strip.
  $effect(() => {
    const active = film.children[index] as HTMLElement
    const left = active.getBoundingClientRect().left - film.getBoundingClientRect().left
    film.scrollBy({
      left: left - (film.clientWidth - active.clientWidth) / 2,
      behavior: index === untrack(() => initial) ? 'instant' : motion(),
    })
  })
</script>

<dialog
  id="viewer"
  bind:this={dialog}
  aria-label="Galeria de imagens"
  onclose={(event) => {
    if (!event.currentTarget.open) onclose()
  }}
  onkeydown={(event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      change(event.key === 'ArrowRight' ? 1 : -1)
    }
  }}
>
  <div class="viewer-top">
    <p id="viewer-title">{project.name}</p>
    <p id="current-photo" aria-live="polite" aria-atomic="true">
      {number(index + 1)} / {number(frames.length)}
    </p>
    <button aria-label="Fechar galeria" class="close" onclick={() => dialog.close()}>
      <Icon name="close" />
    </button>
  </div>
  <div class="viewer-stage" {...handlers}>
    <Arrow direction="previous" label="Imagem anterior" onclick={() => change(-1)} />
    <div id="viewer-photo">
      <img src={frame.src} alt={frame.alt} />
    </div>
    <Arrow direction="next" label="Próxima imagem" onclick={() => change(1)} />
  </div>
  <div bind:this={film} class="film" role="group" aria-label="Miniaturas">
    {#each frames as photo, i (photo.src)}
      <button
        aria-label={'Ver imagem ' + (i + 1) + ' — ' + photo.alt}
        aria-pressed={i === index}
        onclick={() => (index = i)}
      >
        <img src={photo.thumb} alt="" loading="lazy" />
      </button>
    {/each}
  </div>
</dialog>
