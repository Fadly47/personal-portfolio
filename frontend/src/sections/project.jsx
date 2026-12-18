import "../components/Project.css";

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Palembang Good Guide",
      category: "Website Development",
      type: "Tugas akhir Semester 7",
      description: "Pengembangan website untuk komunitas walking tour Palembang yang menyediakan informasi program wisata, rute perjalanan, jadwal, dan pendaftaran peserta.",
      technologies: ["React JS", "Laravel", "MySQL", "Leaflet"],
      image: "/images/projects/palembang-good-guide.jpg",
      website: "https://kelompokfwd9sibm3.vercel.app/",
    },
  ];

  return (
    <section id="project" className="project-section">
      <div className="container">
        <div className="project-header">
          <h2>Project Pribadi</h2>
          <p>Some of my recent work</p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <div className="project-item" key={project.id}>
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>

              <div className="project-content">
                <span className="project-category">{project.category}</span>
                <br />
                <span className="project-category">{project.type}</span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index}>{tech}</span>
                  ))}
                </div>
                <div className="project-actions">
                  <a href={project.website} target="_blank" rel="noopener noreferrer" className="project-github">
                    <i className="bi bi-globe"></i>
                    View
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
