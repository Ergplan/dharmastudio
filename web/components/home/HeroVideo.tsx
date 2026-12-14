'use client'
import { useEffect, useRef, useState } from 'react'

/**
 * Background film for the opening screen. Autoplays on phones too: React does not put `muted`
 * into the server HTML, which makes iOS refuse autoplay, so it is set on the element before play().
 * Portrait screens get a 9:16 cut.
 */
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  const [portrait, setPortrait] = useState<boolean | null>(null)

  useEffect(() => {
    const mq = window.matchMedia('(max-aspect-ratio: 1/1)')
    const set = () => setPortrait(mq.matches)
    set()
    mq.addEventListener('change', set)
    return () => mq.removeEventListener('change', set)
  }, [])

  useEffect(() => {
    const v = ref.current
    if (!v || portrait === null) return
    v.muted = true
    v.defaultMuted = true
    v.setAttribute('muted', '')
    v.setAttribute('playsinline', '')
    const tryPlay = () => { v.play().catch(() => {}) }
    tryPlay()
    v.addEventListener('canplay', tryPlay, { once: true })
    // Low-power modes can block autoplay until the first touch or scroll.
    const kick = () => { tryPlay(); remove() }
    const remove = () => ['touchstart', 'scroll', 'click'].forEach(e => window.removeEventListener(e, kick))
    ;['touchstart', 'scroll', 'click'].forEach(e => window.addEventListener(e, kick, { passive: true, once: true }))
    return remove
  }, [portrait])

  if (portrait === null) {
    return <div className="hero-bg" style={{ background: 'url(/media/clips/B1.jpg) center/cover' }} />
  }
  return (
    <video
      key={portrait ? 'v' : 'h'}
      ref={ref}
      className="hero-bg"
      src={portrait ? '/media/hero_loop_v.mp4' : '/media/hero_loop.mp4'}
      poster={portrait ? '/media/hero_v.jpg' : '/media/clips/B1.jpg'}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
    />
  )
}
