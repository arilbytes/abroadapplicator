// import { useEffect, useState } from 'react'
// import './AnnouncementSlider.css'
// import { POSTERS } from '../../../data/posters'

// const INTERVAL = 4000 // ms between slides

// // Landscape poster slider. It moves to the left on its own and loops without a jump.
// // It stays still while the mouse is over it, and for people who prefer reduced motion.
// export default function AnnouncementSlider() {
//   const n = POSTERS.length
//   const [i, setI] = useState(0)          // current position; position n is a clone of poster 0
//   const [anim, setAnim] = useState(true) // false only for the invisible jump back to the start
//   const [hover, setHover] = useState(false)
//   const [reduced, setReduced] = useState(false)

//   useEffect(() => { setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches) }, [])
//   useEffect(() => {
//     if (n < 2 || hover || reduced) return
//     const id = setInterval(() => setI(x => x + 1), INTERVAL)
//     return () => clearInterval(id)
//   }, [n, hover, reduced])
//   // after sliding onto the clone, jump back to the real first poster without animation
//   const onEnd = e => { if (e.target === e.currentTarget && i >= n) { setAnim(false); setI(0) } }
//   useEffect(() => {
//     if (anim) return
//     const id = requestAnimationFrame(() => requestAnimationFrame(() => setAnim(true)))
//     return () => cancelAnimationFrame(id)
//   }, [anim])

//   if (!n) return null
//   const slides = n > 1 ? [...POSTERS, POSTERS[0]] : POSTERS

//   return (
//     <section className="ann-slider" aria-roledescription="carousel" aria-label="Company announcements"
//       onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
//       <div className="ann-track" style={{ transform: `translateX(-${i * 100}%)`, transition: anim ? 'transform .7s ease' : 'none' }} onTransitionEnd={onEnd}>
//         {slides.map((p, k) => (
//           <div className="ann-slide" key={k} role="group" aria-roledescription="slide" aria-hidden={k === n}>
//             <img src={p.src} alt={k === n ? '' : p.alt} draggable={false} />
//           </div>
//         ))}
//       </div>
//     </section>
//   )
// }

import { useEffect, useState, useRef } from 'react'
import './AnnouncementSlider.css'
import { POSTERS } from '../../../data/posters'

const INTERVAL = 8000 // ms between slides

export default function AnnouncementSlider() {
  const n = POSTERS.length
  const [i, setI] = useState(0)
  const [anim, setAnim] = useState(true)
  const [hover, setHover] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [progressKey, setProgressKey] = useState(0) // increments on each slide change

  useEffect(() => { setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches) }, [])

  // Auto-advance
  useEffect(() => {
    if (n < 2 || hover || reduced) return
    const id = setInterval(() => {
      setI(x => x + 1)
      setProgressKey(k => k + 1)
    }, INTERVAL)
    return () => clearInterval(id)
  }, [n, hover, reduced])

  // Arrow click handler
  const goNext = () => {
    setI(x => x + 1)
    setProgressKey(k => k + 1)
  }

  // after sliding onto the clone, jump back to the real first poster without animation
  const onEnd = e => {
    if (e.target === e.currentTarget && i >= n) {
      setAnim(false)
      setI(0)
    }
  }
  useEffect(() => {
    if (anim) return
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setAnim(true)))
    return () => cancelAnimationFrame(id)
  }, [anim])

  if (!n) return null
  const slides = n > 1 ? [...POSTERS, POSTERS[0]] : POSTERS

  return (
    <section
      className="ann-slider"
      aria-roledescription="carousel"
      aria-label="Company announcements"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div
        className="ann-track"
        style={{
          transform: `translateX(-${i * 100}%)`,
          transition: anim ? 'transform .7s ease' : 'none',
        }}
        onTransitionEnd={onEnd}
      >
        {slides.map((p, k) => (
          <div
            className="ann-slide"
            key={k}
            role="group"
            aria-roledescription="slide"
            aria-hidden={k === n}
          >
            <img src={p.src} alt={k === n ? '' : p.alt} draggable={false} />
          </div>
        ))}
      </div>

      {/* Right arrow button */}
      <button
        className="ann-arrow"
        onClick={goNext}
        aria-label="Next slide"
        type="button"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {/* Progress bar */}
      {n > 1 && (
        <div className="ann-progress-track">
          <div
            className="ann-progress-fill"
            key={progressKey}
            style={{ animationDuration: reduced ? '0s' : `${INTERVAL}ms` }}
          />
        </div>
      )}
    </section>
  )
}