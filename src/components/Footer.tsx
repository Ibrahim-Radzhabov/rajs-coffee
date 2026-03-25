import { footerData } from '../data/content'

export default function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <div className="footer-col">
          <h4>Услуги</h4>
          {footerData.services.map((s) => (
            <a key={s} href="#">{s}</a>
          ))}
        </div>
        <div className="footer-col">
          <h4>Связаться</h4>
          {footerData.getInTouch.map((s) => (
            <a key={s} href="#">{s}</a>
          ))}
        </div>
        <div className="footer-col">
          <h4>Мы в соцсетях</h4>
          {footerData.connect.map((s) => (
            <a key={s} href="#">{s}</a>
          ))}
        </div>
        <div className="footer-col">
          <h4>Оплата</h4>
          <div className="payment-icons">
            {footerData.payments.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="footer-brand-title">RAJ'S COFFEE</div>
      <div className="footer-bottom">
        <button className="chat-btn">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 13a3 3 0 01-3 3H7l-4 4V5a3 3 0 013-3h9a3 3 0 013 3v8z" />
          </svg>
          Написать нам
        </button>
      </div>
    </footer>
  )
}
