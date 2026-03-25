export default function Navbar() {
  return (
    <nav className="nav-container">
      <a href="/" className="logo">Raj's Coffee</a>
      <ul className="nav-links">
        <li><a href="/" className="nav-link active">Главная</a></li>
        <li><a href="/collections" className="nav-link">Магазин</a></li>
        <li><a href="/blog" className="nav-link">Журнал</a></li>
        <li><a href="/testimonials" className="nav-link">Отзывы</a></li>
      </ul>
      <div className="cart-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 01-8 0" />
        </svg>
      </div>
    </nav>
  )
}
