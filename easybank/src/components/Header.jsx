function Header({ menuOpen, setMenuOpen }) {
  return (
    <header className="header">
      <div className="container header__inner">
        <a href="/" className="header__logo" aria-label="Easybank home">
          <img src="/images/logo.svg" alt="Easybank" />
        </a>

        <nav className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`} aria-label="Main">
          <ul>
            <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
            <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
            <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
            <li><a href="#blog" onClick={() => setMenuOpen(false)}>Blog</a></li>
            <li><a href="#careers" onClick={() => setMenuOpen(false)}>Careers</a></li>
          </ul>
        </nav>

        <a href="#request" className="btn btn--primary header__cta">Request Invite</a>

        <button
          className="header__toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <img
            src={menuOpen ? '/images/icon-close.svg' : '/images/icon-hamburger.svg'}
            alt=""
          />
        </button>
      </div>

      {menuOpen && <div className="header__overlay" onClick={() => setMenuOpen(false)} />}
    </header>
  )
}

export default Header
