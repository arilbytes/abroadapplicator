import { useEffect, useState } from 'react'
import './AnnouncementSlider.css'
import { POSTERS } from '../../../data/posters'

const INTERVAL = 4000 // ms between slides

// Landscape poster slider. It moves to the left on its own and loops without a jump.
// It stays still while the mouse is over it, and for people who prefer reduced motion.
export default function AnnouncementSlider() {
  const n = POSTERS.length
  const [i, setI] = useState(0)          // current position; position n is a clone of poster 0
  const [anim, setAnim] = useState(true) // false only for the invisible jump back to the start
  const [hover, setHover] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => { setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches) }, [])
  useEffect(() => {
    if (n < 2 || hover || reduced) return
    const id = setInterval(() => setI(x => x + 1), INTERVAL)
    return () => clearInterval(id)
  }, [n, hover, reduced])
  // after sliding onto the clone, jump back to the real first poster without animation
  const onEnd = e => { if (e.target === e.currentTarget && i >= n) { setAnim(false); setI(0) } }
  useEffect(() => {
    if (anim) return
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setAnim(true)))
    return () => cancelAnimationFrame(id)
  }, [anim])

  if (!n) return null
  const slides = n > 1 ? [...POSTERS, POSTERS[0]] : POSTERS

  return (
    <section className="ann-slider" aria-roledescription="carousel" aria-label="Company announcements"
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="ann-track" style={{ transform: `translateX(-${i * 100}%)`, transition: anim ? 'transform .7s ease' : 'none' }} onTransitionEnd={onEnd}>
        {slides.map((p, k) => (
          <div className="ann-slide" key={k} role="group" aria-roledescription="slide" aria-hidden={k === n}>
            <img src={p.src} alt={k === n ? '' : p.alt} draggable={false} />
          </div>
        ))}
      </div>
    </section>
  )
}