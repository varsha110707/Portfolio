function Hero() {
  return (
    <section className="hero-section" id="hero">
      <h1 className="hero-title">Hey! I am Varsha</h1>

      <p className="tagline">
        I am a student at Ramaiah University, learning full stack web
        development.
      </p>

      <div className="hero-buttons">
        <a href="#projects" className="btn btn-primary">
          View My Work
        </a>

        <a href="#contact" className="btn btn-secondary">
          Contact Me
        </a>
      </div>
    </section>
  );
}

export default Hero;