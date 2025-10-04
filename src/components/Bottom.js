export default function Footer() {
  return (
    <footer className="bg-dark text-white mt-auto">
      <div className="container py-4">
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
            <h5 className="mb-1">Blogicted</h5>
            <p className="mb-0">
              &copy; {new Date().getFullYear()} All rights reserved.
            </p>
          </div>
          <div className="col-md-6">
            <nav className="d-flex justify-content-center justify-content-md-end">
              <a href="/" className="text-white text-decoration-none me-3">
                Home
              </a>
              <a href="/about" className="text-white text-decoration-none me-3">
                About
              </a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
