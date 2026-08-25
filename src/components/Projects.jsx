function Projects() {
  const projects = [
    {
      title: "Edu App",
      description: "Real-time student-friendly dashboard",
      image:
        "https://play-lh.googleusercontent.com/zyGNg4utYeHlXQ6t9BpVWbpZyANgTyZbcrsklaaKGohWMdqXJ8tEAxBqRIxKD5yXR3TjwYGfe032yaJxlwP-hVg",
      technologies: ["React", "API"]
    },
    {
      title: "Weather App",
      description: "Real-time weather prediction dashboard",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYGoLpzkYm3Whj2wd9UCIMhApP-uRrWiZ2jZPf3p8NAQ&s=10",
      technologies: ["React", "API"]
    }
  ];

  return (
    <section className="project-section" id="projects">
      <h2>My Projects</h2>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <img
              src={project.image}
              alt={`${project.title} Preview`}
            />

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="project-tags">
              {project.technologies.map((technology) => (
                <span className="tag" key={technology}>
                  {technology}
                </span>
              ))}
            </div>

            <div className="project-links">
              <a href="#" className="button">
                Live Demo
              </a>

              <a href="#" className="button">
                GitHub
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;