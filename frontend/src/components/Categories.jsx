import { Link } from "react-router-dom";
import { categories } from "./dummyData";
import "../styles/home.css";

export default function Categories() {
  return (
    <section className="container section" id="categories">
      <h2>Shop by category</h2>
      <div className="categories">
        {categories.map((c) => (
          <Link key={c.id} to={c.link} className="category">
            <span className="category__icon">{c.icon}</span>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
            <div className="category__tags">
              {c.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
