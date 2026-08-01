function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__bg" aria-hidden="true">
        <picture>
          <source media="(min-width: 768px)" srcSet="/images/bg-intro-desktop.svg" />
          <img src="/images/bg-intro-mobile.svg" alt="" className="hero__bg-img" />
        </picture>
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <h1>Next generation digital banking</h1>
          <p>
            Take your financial life online. Your Easybank account will be a one-stop-shop
            for spending, saving, budgeting, investing, and much more.
          </p>
          <a href="#request" className="btn btn--primary">Request Invite</a>
        </div>

        <div className="hero__phones">
          <img
            src="/images/image-mockups.png"
            alt="Easybank app screens showing account balances"
            className="hero__mockups"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
