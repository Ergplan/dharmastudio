'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { claimAudio, useAudioClaim } from './media'
import type { Track } from '@/app/home/data'

const fmt = (s: number) => (isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '–:––')

export default function Music({ tracks }: { tracks: Track[] }) {
  const audio = useRef<HTMLAudioElement>(null)
  const [cur, setCur] = useState(tracks[0].id)
  const [playing, setPlaying] = useState(false)
  const [t, setT] = useState(0)
  const [d, setD] = useState(0)
  const track = tracks.find(x => x.id === cur) ?? tracks[0]

  const stop = useCallback(() => { audio.current?.pause() }, [])
  useAudioClaim('music', stop)

  useEffect(() => {
    const a = audio.current
    if (!a) return
    const on = () => setT(a.currentTime), dur = () => setD(a.duration)
    const pl = () => setPlaying(true), pa = () => setPlaying(false)
    a.addEventListener('timeupdate', on); a.addEventListener('loadedmetadata', dur)
    a.addEventListener('play', pl); a.addEventListener('pause', pa)
    return () => {
      a.removeEventListener('timeupdate', on); a.removeEventListener('loadedmetadata', dur)
      a.removeEventListener('play', pl); a.removeEventListener('pause', pa)
    }
  }, [])

  const play = (id: string) => {
    const a = audio.current
    if (!a) return
    if (id !== cur) {
      setCur(id); a.src = tracks.find(x => x.id === id)!.src; a.loop = id === 'ambient'; setT(0)
    } else if (!a.paused) { a.pause(); return }
    claimAudio('music')
    a.play().catch(() => {})
  }

  return (
    <div className="music">
      <audio ref={audio} src={tracks[0].src} preload="metadata" />
      <ul className="tracks">
        {tracks.map((x, i) => (
          <li key={x.id} className={x.id === cur ? 'on' : ''}>
            <button onClick={() => play(x.id)} aria-label={`Play ${x.title}`}>
              <span className="tno">{String(i + 1).padStart(2, '0')}</span>
              <span className={`pp ${x.id === cur && playing ? 'pause' : ''}`} aria-hidden />
              <span className="tt"><b>{x.title}</b><i>{x.sub}</i></span>
            </button>
          </li>
        ))}
      </ul>
      <div className="now">
        <div className="now-title">{track.title}</div>
        <div className="bar" onClick={e => {
          const r = e.currentTarget.getBoundingClientRect(); const a = audio.current
          if (a && a.duration) a.currentTime = ((e.clientX - r.left) / r.width) * a.duration
        }}>
          <div className="fill" style={{ width: d ? `${(t / d) * 100}%` : 0 }} />
        </div>
        <div className="time">{fmt(t)} / {fmt(d)}</div>
        {track.lyrics && (
          <div className="lyrics">
            {track.lyrics.map((l, i) => <p key={i} className="deva" lang="sa">{l}</p>)}
            <p className="note">{track.note}</p>
          </div>
        )}
      </div>
    </div>
  )
}

/** Ambient sound toggle in the nav. */
export function AmbientToggle() {
  const ref = useRef<HTMLAudioElement>(null)
  const [on, setOn] = useState(false)
  const stop = useCallback(() => { ref.current?.pause(); setOn(false) }, [])
  useAudioClaim('ambient', stop)
  return (
    <>
      <audio ref={ref} src="/media/music/ambient.mp3" loop preload="none" />
      <button className={`amb ${on ? 'on' : ''}`} onClick={() => {
        const a = ref.current
        if (!a) return
        if (on) { a.pause(); setOn(false) } else { claimAudio('ambient'); a.volume = 0.6; a.play().catch(() => {}); setOn(true) }
      }} aria-label={on ? 'Turn sound off' : 'Turn sound on'}>
        <span className="eq"><i /><i /><i /></span>{on ? 'Sound on' : 'Sound off'}
      </button>
    </>
  )
}
