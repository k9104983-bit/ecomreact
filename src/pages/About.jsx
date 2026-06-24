function About() {
  return (
    <div className="about-page">
      <h1>About ShopSphere</h1>

      <p>
        ShopSphere is your one-stop destination for premium
        gadgets, electronics, and accessories. We aim to
        provide high-quality products from trusted brands
        at unbeatable prices.
      </p>

      <div className="about-features">
        <div className="feature-card">
          <h3>🚚 Fast Delivery</h3>
          <p>Quick and reliable shipping across the country.</p>
        </div>

        <div className="feature-card">
          <h3>🔒 Secure Payments</h3>
          <p>Safe and trusted payment methods for every order.</p>
        </div>

        <div className="feature-card">
          <h3>⭐ Premium Products</h3>
          <p>Top-quality gadgets from leading brands.</p>
        </div>
      </div>
    </div>
  );
}

export default About;