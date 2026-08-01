const features = [
  {
    icon: '/images/icon-online.svg',
    title: 'Online Banking',
    text: 'Our modern web and mobile applications allow you to keep track of your finances wherever you are in the world.',
  },
  {
    icon: '/images/icon-budgeting.svg',
    title: 'Simple Budgeting',
    text: "See exactly where your money goes each month. Receive notifications when you're close to hitting your limits.",
  },
  {
    icon: '/images/icon-onboarding.svg',
    title: 'Fast Onboarding',
    text: "We don't do branches. Open your account in minutes online and start taking control of your finances right away.",
  },
  {
    icon: '/images/icon-api.svg',
    title: 'Open API',
    text: 'Manage your savings, investments, pension, and much more from one account. Tracking your money has never been easier.',
  },
]

function Features() {
  return (
    <section className="features" id="about">
      <div className="container">
        <div className="features__intro">
          <h2>Why choose Easybank?</h2>
          <p>
            We leverage Open Banking to turn your bank account into your financial hub.
            Control your finances like never before.
          </p>
        </div>

        <div className="features__grid">
          {features.map((f) => (
            <article key={f.title} className="feature-card">
              <img src={f.icon} alt="" className="feature-card__icon" />
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
