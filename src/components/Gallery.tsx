import { useEffect, useRef, useState, type TouchEvent } from 'react'
import { number, type Project } from '../projects'
import { Icon } from './Icon'

export function motion(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
}

export function useSwipe(change: (direction: number) => void) {
  const start = useRef<{ x: number; y: number } | null>(null)
  return {
    onTouchStart(event: TouchEvent) {
      const touch = event.touches[0]
      start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null
    },
    onTouchEnd(event: TouchEvent) {
      if (!start.current) return
      const touch = event.changedTouches[0]
      const dx = touch.clientX - start.current.x,
        dy = touch.clientY - start.current.y
      start.current = null
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) change(dx < 0 ? 1 : -1)
    },
  }
}

export function Arrow({
  direction,
  label,
  onClick,
}: {
  direction: 'previous' | 'next'
  label: string
  onClick: () => void
}) {
  return (
    <button className={'circle ' + direction} aria-label={label} onClick={onClick}>
      <Icon name="arrow" />
    </button>
  )
}

export function Gallery({
  project,
  initial,
  onClose,
}: {
  project: Project
  initial: number
  onClose: () => void
}) {
  const [index, setIndex] = useState(initial)
  const dialog = useRef<HTMLDialogElement>(null)
  const film = useRef<HTMLDivElement>(null)
  const { frames } = project
  const frame = frames[index]
  function change(delta: number) {
    setIndex((i) => (i + frames.length + delta) % frames.length)
  }
  const swipe = useSwipe(change)
  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])
  useEffect(() => {
    const strip = film.current!
    const active = strip.children[index]
    const left = active.getBoundingClientRect().left - strip.getBoundingClientRect().left
    strip.scrollBy({
      left: left - (strip.clientWidth - active.clientWidth) / 2,
      behavior: index === initial ? 'instant' : motion(),
    })
  }, [index, initial])
  return (
    <dialog
      id="viewer"
      ref={dialog}
      aria-label="Galeria de imagens"
      onClose={(event) => {
        if (!event.currentTarget.open) onClose()
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault()
          change(event.key === 'ArrowRight' ? 1 : -1)
        }
      }}
    >
      <div className="viewer-top">
        <p id="viewer-title">{project.name}</p>
        <p id="current-photo" aria-live="polite" aria-atomic="true">
          {number(index + 1)} / {number(frames.length)}
        </p>
        <button
          aria-label="Fechar galeria"
          className="close"
          onClick={() => dialog.current?.close()}
        >
          <Icon name="close" />
        </button>
      </div>
      <div className="viewer-stage" {...swipe}>
        <Arrow direction="previous" label="Imagem anterior" onClick={() => change(-1)} />
        <div id="viewer-photo">
          <img src={frame.src} alt={frame.alt} />
        </div>
        <Arrow direction="next" label="Próxima imagem" onClick={() => change(1)} />
      </div>
      <div ref={film} className="film" role="group" aria-label="Miniaturas">
        {frames.map((photo, i) => (
          <button
            key={photo.src}
            aria-label={'Ver imagem ' + (i + 1) + ' — ' + photo.alt}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            <img src={photo.thumb} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </dialog>
  )
}
