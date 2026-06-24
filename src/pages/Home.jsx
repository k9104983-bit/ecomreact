import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <div className="hero">
        <h1>ShopSphere</h1>

        <p>
          Discover premium gadgets, electronics and
          accessories at unbeatable prices.
        </p>

        <div className="hero-buttons">
          <Link to="/products" className="btn">
            Shop Now
          </Link>

          <Link to="/about" className="btn-outline">
            Learn More
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;