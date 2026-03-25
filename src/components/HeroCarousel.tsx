import { useState, useCallback, useEffect } from 'react'
import { slides } from '../data/content'

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0)

  const goTo = useCallback((i: number) => {
    setCurrent((i + slides.length) % slides.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => goTo(current + 1), 8000)
    return () => clearInterval(timer)
  }, [current, goTo])

  return (
    <section className="hero-carousel" id="hero-carousel">
      {slides.map((slide, i) => (
        <div key={i} className={`carousel-slide ${i === current ? 'active' : ''}`}>
          <video
            className="carousel-video"
            autoPlay
            loop
            muted
            playsInline
            src={slide.video}
          />
          <div className="carousel-content-split">
            <div className="hero-top-left">
              <p className="carousel-label">{slide.label}</p>
              <h1 className="carousel-headline">{slide.headline}</h1>
              <p className="carousel-tagline">{slide.tagline}</p>
            </div>
            <div className="hero-bottom-right">
              <p className="carousel-description">{slide.description}</p>
              <div className="carousel-price">
                <span className="price-amount">{slide.price}</span>
                <span className="price-unit">{slide.unit}</span>
              </div>
              <button className="carousel-cta">
                {slide.cta}
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button className="carousel-nav prev" onClick={() => goTo(current - 1)} aria-label="Назад">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M12 4L6 10L12 16" />
        </svg>
      </button>
      <button className="carousel-nav next" onClick={() => goTo(current + 1)} aria-label="Вперёд">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M8 4L14 10L8 16" />
        </svg>
      </button>

      {/* Pagination Dots */}
      <div className="carousel-pagination">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`pagination-dot ${i === current ? 'active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Перейти к слайду ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <p>Листайте вниз</p>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 4V16M10 16L6 12M10 16L14 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    </section>
  )
}
