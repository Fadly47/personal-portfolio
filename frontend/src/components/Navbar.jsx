function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg fixed-top custom-navbar pt-3">
      <div className="container">
        <div className="navbar-pill w-100 d-flex flex-wrap align-items-center justify-content-between">
          <a className="navbar-brand d-flex align-items-center gap-2" href="#home">
            <span className="brand-icon">
              <i className="bi bi-person-fill"></i>
            </span>
            Fadly Adriano
          </a>

          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="#home">
                  Beranda
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#pendidikan">
                  Pendidikan
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#pelatihan">
                  Pelatihan
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#projects">
                  Portfolio
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
