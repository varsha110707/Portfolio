function About() {
  return (
    <section className="about-section" id="about">
      <h2>About Me</h2>

      <div className="about-content">
        <figure className="profile-figure">
          <img
            src="./profile.jpg.jpeg"
            alt="Varsha - Web Developer"
          />

          <figcaption>
            Varsha - Web Developer
          </figcaption>
        </figure>

        <div className="about-text">
          <p>
            I'm a passionate student learning web development and building
            responsive digital projects.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;