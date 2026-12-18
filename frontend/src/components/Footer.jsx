function Footer() {
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <div className="container">
        <div className="row align-items-center">
          {/* Copyright */}
          <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
            <p className="mb-0">&copy; {new Date().getFullYear()} My Portfolio. All Rights Reserved.</p>
          </div>

          {/* Social Media */}
          <div className="col-md-6 text-center text-md-end">
            <a href="#" className="text-white text-decoration-none mx-2">
              Instagram
            </a>
            <a href="#" className="text-white text-decoration-none mx-2">
              LinkedIn
            </a>
            <a href="#" className="text-white text-decoration-none mx-2">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
