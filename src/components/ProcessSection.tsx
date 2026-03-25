import { processSections } from '../data/content'

export default function ProcessSection() {
  return (
    <>
      {processSections.map((section, i) => (
        <section key={i} className="premium-video-section">
          <video
            className="premium-video-bg"
            autoPlay
            loop
            muted
            playsInline
            src={section.video}
          />
          <div className="premium-overlay" />
          <div className="premium-content">
            <span className="premium-label">{section.label}</span>
            <h2 className="premium-headline">{section.headline}</h2>
            <p className="premium-text">{section.text}</p>
          </div>
        </section>
      ))}
    </>
  )
}
