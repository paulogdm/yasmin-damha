<script lang="ts">
  import Icon from './Icon.svelte'

  let {
    direction,
    label,
    onclick,
  }: { direction: 'previous' | 'next'; label: string; onclick: () => void } = $props()
</script>

<button class={'circle ' + direction} aria-label={label} {onclick}>
  <Icon name="arrow" />
</button>
