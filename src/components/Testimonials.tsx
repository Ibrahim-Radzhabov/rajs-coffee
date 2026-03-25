import { testimonials } from '../data/content'

export default function Testimonials() {
  return (
    <section className="testimonials-section">
      <h2 className="section-title">Что говорят наши клиенты</h2>
      <div className="testimonials-slider">
        {testimonials.map((t, i) => (
          <div key={i} className="testimonial-card">
            <div className="tc-header">
              <div>
                <span className="tc-name">{t.name}</span>
                <div className="tc-rating">{'★'.repeat(t.rating)}</div>
              </div>
              {t.verified && (
                <span className="tc-verified">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Проверенный покупатель
                </span>
              )}
            </div>
            <p className="tc-content">{t.text}</p>
            <span className="tc-date">{t.date}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
