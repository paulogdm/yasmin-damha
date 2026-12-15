<script lang="ts">
  import type { Project } from '../projects.ts'
  import Gallery from './Gallery.svelte'
  import Icon from './Icon.svelte'

  let { project }: { project: Project } = $props()
  let selected = $state<number | null>(null)
</script>

<div id="project-images">
  {#each project.frames as { wide, src, alt }, i (src)}
    {@const [width, height] = (wide || '4/5').split('/').map(Number)}
    <button
      class={wide ? 'picture wide' : 'picture'}
      aria-haspopup="dialog"
      aria-label={'Ampliar imagem ' + (i + 1) + ' — ' + alt}
      style:--ratio={wide}
      onclick={() => (selected = i)}
    >
      <img {src} {alt} decoding="async" loading={i < 2 ? 'eager' : 'lazy'} {width} {height} />
      <Icon name="corners" />
    </button>
  {/each}
  {#if selected !== null}
    <Gallery {project} initial={selected} onclose={() => (selected = null)} />
  {/if}
</div>
