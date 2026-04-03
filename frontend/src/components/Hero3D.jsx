const heroImage =
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1600&q=80";

function Hero3D({ onWatch }) {
  return (
    <section className="hero hero--training" id="home">
      <div className="hero__media" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="hero__overlay" />

        <div className="hero__content shell">
          <p className="hero__kicker">BYS Training</p>
          <h1>JUST DO THE WORK</h1>
          <p className="hero__subcopy">Gym wear that goes as hard as you do.</p>

          <div className="hero__cta">
            <a className="button button--light" href="#featured">
              Explore
            </a>
            <button className="button button--light button--play" type="button" onClick={onWatch}>
              Watch <span aria-hidden="true">▶</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero3D;
