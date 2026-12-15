import { goto } from '$app/navigation'

export function motion(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
}

export function modified(event: MouseEvent) {
  return event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
}

// Follow a project link while remembering where it was opened from.
export function follow(
  event: MouseEvent & { currentTarget: HTMLAnchorElement },
  source: NonNullable<App.PageState['source']>,
) {
  if (modified(event)) return
  event.preventDefault()
  void goto(event.currentTarget.pathname, { state: { source } })
}

export function swipe(change: (direction: number) => void) {
  let start: { x: number; y: number } | null = null
  return {
    ontouchstart(event: TouchEvent) {
      const touch = event.touches[0]
      start = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null
    },
    ontouchend(event: TouchEvent) {
      if (!start) return
      const touch = event.changedTouches[0]
      const dx = touch.clientX - start.x,
        dy = touch.clientY - start.y
      start = null
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) change(dx < 0 ? 1 : -1)
    },
  }
}
