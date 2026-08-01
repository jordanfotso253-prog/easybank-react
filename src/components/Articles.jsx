const articles = [
  {
    img: '/images/image-currency.jpg',
    author: 'Claire Robinson',
    title: 'Receive money in any currency with no fees',
    excerpt: 'The world is getting smaller and we’re becoming more mobile. So why should you be forced to only receive money in a single …',
  },
  {
    img: '/images/image-restaurant.jpg',
    author: 'Wilson Hutton',
    title: 'Treat yourself without worrying about money',
    excerpt: 'Our simple budgeting feature allows you to separate out your spending and set realistic limits each month. That means you …',
  },
  {
    img: '/images/image-plane.jpg',
    author: 'Wilson Hutton',
    title: 'Take your Easybank card wherever you go',
    excerpt: "We want you to enjoy your travels. This is why we don't charge any fees on purchases while you're abroad. We'll even show you …",
  },
  {
    img: '/images/image-confetti.jpg',
    author: 'Claire Robinson',
    title: 'Our invite-only Beta accounts are now live!',
    excerpt: "After a lot of hard work by the whole team, we're excited to launch our closed beta. It's easy to request an invite through the site …",
  },
]

function Articles() {
  return (
    <section className="articles" id="blog">
      <div className="container">
        <h2>Latest Articles</h2>
        <div className="articles__grid">
          {articles.map((a) => (
            <article key={a.title} className="article-card">
              <a href="#article" className="article-card__link">
                <div className="article-card__img-wrap">
                  <img src={a.img} alt="" className="article-card__img" />
                </div>
                <div className="article-card__body">
                  <p className="article-card__author">By {a.author}</p>
                  <h3 className="article-card__title">{a.title}</h3>
                  <p className="article-card__excerpt">{a.excerpt}</p>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Articles
