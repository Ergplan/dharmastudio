'use client'
import { useEffect, useRef, useState } from 'react'

// Only one sound source at a time: anything that starts playing announces itself.
export function claimAudio(id: string) {
  window.dispatchEvent(new CustomEvent('dharma-audio', { detail: id }))
}
export function useAudioClaim(id: string, onLose: () => void) {
  useEffect(() => {
    const h = (e: Event) => { if ((e as CustomEvent<string>).detail !== id) onLose() }
    window.addEventListener('dharma-audio', h)
    return () => window.removeEventListener('dharma-audio', h)
  }, [id, onLose])
}

/** Muted looping clip that only plays while on screen. */
export function InViewVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.muted = true
    v.setAttribute('muted', '')
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause() },
      { threshold: 0.35 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" />
}

/** Full-screen trailer player with sound. */
export function FilmButton({ label = 'Watch the trailer', className = 'btn' }: { label?: string; className?: string }) {
  const [open, setOpen] = useState(false)
  const [portrait, setPortrait] = useState(false)
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    if (!open) return
    setPortrait(window.matchMedia('(max-aspect-ratio: 1/1)').matches)
    claimAudio('film')
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', k)
    ref.current?.play().catch(() => {})
    return () => window.removeEventListener('keydown', k)
  }, [open])
  return (
    <>
      <button className={className} onClick={() => setOpen(true)}>
        <span className="play-tri" aria-hidden /> {label}
      </button>
      {open && (
        <div className="modal" role="dialog" aria-label="The Cycle of Dharma trailer" onClick={() => setOpen(false)}>
          <div className="modal-inner" onClick={e => e.stopPropagation()}>
            <video ref={ref} src={portrait ? '/media/trailer_v.mp4' : '/media/trailer.mp4'} poster={portrait ? '/media/hero_v.jpg' : '/media/poster.jpg'} controls playsInline autoPlay />
          </div>
          <button className="modal-close" onClick={() => setOpen(false)} aria-label="Close">×</button>
        </div>
      )}
    </>
  )
}
