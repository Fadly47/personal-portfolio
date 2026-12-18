function Hero() {
  return (
    <section className="container py-5">
      <div className="row align-items-center min-vh-100">
        <div className="col-lg-7">
          <h1 className="display-2 fw-bold">Fadly Adriano</h1>

          <h3 className="text-secondary">Fresh Graduated from Informatics Management</h3>

          <p className="lead mt-3">Saya memiliki ketertarikan dalam pengembangan website dan juga desain grafis.</p>

          <a href="#projects" className="btn btn-primary mt-3">
            Lihat Portfolio
          </a>
          <div className="social-links mt-4">
            <a href="https://instagram.com/username" target="_blank">
              <i className="bi bi-instagram"></i>
            </a>

            <a href="https://linkedin.com/in/username" target="_blank">
              <i className="bi bi-linkedin"></i>
            </a>

            <a href="https://github.com/username" target="_blank">
              <i className="bi bi-github"></i>
            </a>
          </div>
        </div>

        <div className="col-lg-5 text-center">
          <img src="/images/profile.jpg" alt="Profile" className="img-fluid rounded-circle" style={{ maxWidth: "280px" }} />
        </div>
      </div>
    </section>
  );
}

export default Hero;
