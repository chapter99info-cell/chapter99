import { useEffect, useRef, useState } from 'react'
import { v7Copy } from '../../content/v7'

function stepOf(el: HTMLDivElement) {
  const card = el.querySelector('.work') as HTMLElement | null
  return (card?.offsetWidth ?? 300) + 14
}

export function WorkStrip() {
  const strip = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)

  const scrollByCard = (dir: number) => {
    const el = strip.current
    if (!el) return
    const step = stepOf(el)
    const max = el.scrollWidth - el.clientWidth
    const next = el.scrollLeft + dir * step
    el.scrollTo({ left: next > max - 4 ? 0 : Math.max(0, next), behavior: 'smooth' })
  }

  useEffect(() => {
    const el = strip.current
    if (!el || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => scrollByCard(1), 3500)
    return () => window.clearInterval(id)
  }, [paused])

  return (
    <section
      className="cover-work"
      aria-label="ผลงานจริง"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <button type="button" className="strip-nav strip-nav--prev" aria-label="เลื่อนไปทางซ้าย" onClick={() => scrollByCard(-1)}>
        ‹
      </button>
      <button type="button" className="strip-nav strip-nav--next" aria-label="เลื่อนไปทางขวา" onClick={() => scrollByCard(1)}>
        ›
      </button>
      <div className="strip" id="work" ref={strip}>
        {v7Copy.works.map((work) => (
          <article className="work" key={work.src}>
            <img className="shot" src={work.src} alt={work.alt} width={680} height={906} loading="lazy" />
            <div className="meta">
              <b>{work.title}</b>
              <span>{work.tag}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
