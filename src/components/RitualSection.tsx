import { useEffect, useRef } from 'react'
import { ritual } from '../data/content'

export default function RitualSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.15 }
    )

    const reveals = containerRef.current?.querySelectorAll('.reveal')
    reveals?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section className="ritual-section" id="about" ref={containerRef}>
      <div className="ritual-left">
        <span className="ritual-label reveal">{ritual.label}</span>
        <h2 className="ritual-headline reveal">{ritual.headline}</h2>
        <p className="ritual-text reveal">{ritual.text}</p>
        <a className="ritual-cta reveal" href="#">
          {ritual.cta}
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>
      </div>
      <div className="ritual-right">
        <video className="ritual-video" autoPlay loop muted playsInline src={ritual.video} />
      </div>
    </section>
  )
}
