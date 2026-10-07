import { Link } from "react-router-dom";
import "../styles/home.css";


export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div>
          <span className="hero__badge">New arrivals every week</span>
          <h1>Gadgets and power, delivered fast.</h1>
          <p>
            Headphones, smartwatches, power banks and more, at prices that make sense.
          </p>
          <div className="hero__actions">
            <Link to="/products" className="btn-main">Shop now</Link>
            <a href="#categories" className="btn-outline">Browse categories</a>
          </div>
        </div>

        <div className="hero__visual">
          <img src="https://picsum.photos/seed/gadgets/700/520" alt="Featured gadgets" />
          <div className="hero__float">
            <strong>Up to 40% off</strong>
            on electronics this week
          </div>
        </div>
      </div>
    </section>
  );
}
