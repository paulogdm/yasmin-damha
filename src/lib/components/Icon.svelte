<script lang="ts">
  type Name = 'arrow' | 'close' | 'whatsapp' | 'corners' | 'northeast'
  let { name, direction = '' }: { name: Name; direction?: 'up' | 'down' | 'left' | '' } = $props()
</script>

<svg class={'icon ' + direction} aria-hidden="true">
  <use href={'#' + name} />
</svg>
