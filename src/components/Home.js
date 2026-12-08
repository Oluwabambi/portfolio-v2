import { Link } from "react-router-dom";

const Home = () => {
  return (
    <main className="page home-sect">
      <section className="hero-sect hero-sect--solo">
        <div className="first-sect hero-copy">
          <p className="hero-eyebrow">Fullstack Developer · Lagos</p>
          <h1 className="hero-name">Awe Oluwabambi</h1>
          <h2 className="hero-role">I transform ideas into functional products.</h2>
          <p className="f-text">
            Designing clear interfaces and dependable backends for brands that
            want work that feels intentional — not just functional.
          </p>
          <div className="btns">
            <Link className="home-btn beige-btn" to="/portfolio">
              View my work
            </Link>
            <Link className="home-btn transp-btn" to="/contact">
              Get in touch
            </Link>
          </div>
          <div className="hero-meta">
            <div className="hero-meta-item">
              <strong>5+</strong>
              <span>Years building products</span>
            </div>
            <div className="hero-meta-item">
              <strong>10+</strong>
              <span>Featured projects</span>
            </div>
            <div className="hero-meta-item">
              <strong>Fullstack</strong>
              <span>React · Node · Nest · Next</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
