'use client'
import { useEffect, useState } from 'react'

export default function Gallery({ items }: { items: string[] }) {
  const [i, setI] = useState(-1)
  useEffect(() => {
    if (i < 0) return
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setI(-1)
      if (e.key === 'ArrowRight') setI(x => (x + 1) % items.length)
      if (e.key === 'ArrowLeft') setI(x => (x - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [i, items.length])
  return (
    <>
      <div className="gallery">
        {items.map((k, n) => (
          <button key={k} onClick={() => setI(n)} className={n === 0 || n === 7 ? 'wide' : ''}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/media/art/${k}.jpg`} alt="" loading="lazy" />
          </button>
        ))}
      </div>
      {i >= 0 && (
        <div className="modal" onClick={() => setI(-1)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="lb" src={`/media/art/${items[i]}.jpg`} alt="" />
          <button className="modal-close" aria-label="Close">×</button>
        </div>
      )}
    </>
  )
}
