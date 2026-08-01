function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="/" className="footer__logo" aria-label="Easybank home">
            <img src="/images/logo-white.svg" alt="Easybank" />
          </a>
          <ul className="footer__social">
            <li>
              <a href="#facebook" aria-label="Facebook">
                <img src="/images/icon-facebook.svg" alt="" />
              </a>
            </li>
            <li>
              <a href="#youtube" aria-label="YouTube">
                <img src="/images/icon-youtube.svg" alt="" />
              </a>
            </li>
            <li>
              <a href="#twitter" aria-label="Twitter">
                <img src="/images/icon-twitter.svg" alt="" />
              </a>
            </li>
            <li>
              <a href="#pinterest" aria-label="Pinterest">
                <img src="/images/icon-pinterest.svg" alt="" />
              </a>
            </li>
            <li>
              <a href="#instagram" aria-label="Instagram">
                <img src="/images/icon-instagram.svg" alt="" />
              </a>
            </li>
          </ul>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          <ul>
            <li><a href="#about">About Us</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#blog">Blog</a></li>
          </ul>
          <ul>
            <li><a href="#careers">Careers</a></li>
            <li><a href="#support">Support</a></li>
            <li><a href="#privacy">Privacy Policy</a></li>
          </ul>
        </nav>

        <div className="footer__cta">
          <a href="#request" className="btn btn--primary">Request Invite</a>
          <p className="footer__copy">© Easybank. All Rights Reserved</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
