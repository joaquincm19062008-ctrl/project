function Menu() {
  const { BrowserRouter, Routes, Route, Link } = window.ReactRouterDOM;

  return (
    <BrowserRouter>
      <div className="container my-4 border rounded shadow bg-white p-0 overflow-hidden">
        <header className="bg-danger text-white text-center py-4">
          <h1 className="fw-bold">SITIO NAVIDEÑO</h1>
          <p className="mb-0">Proyecto en React con Bootstrap y React Router</p>
        </header>

        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
          <div className="container-fluid justify-content-center">
            <div className="navbar-nav gap-2">
              <Link className="nav-link text-white fw-semibold" to="/">
                Inicio
              </Link>
              <Link className="nav-link text-white fw-semibold" to="/carrusel">
                Carrusel
              </Link>
              <Link className="nav-link text-white fw-semibold" to="/grilla">
                Grilla de Imágenes
              </Link>
              <Link className="nav-link text-white fw-semibold" to="/estado">
                Componente Estado
              </Link>
              <Link className="nav-link text-white fw-semibold" to="/libre">
                Carta Papá Noel
              </Link>
            </div>
          </div>
        </nav>

        <div className="row g-0">
          <main className="col-md-9 p-4 border-end">
            <Routes>
              <Route path="/" element={<PaginaInicio />} />
              <Route path="/carrusel" element={<PaginaCarrusel />} />
              <Route path="/grilla" element={<PaginaGrilla />} />
              <Route path="/estado" element={<ContadorRegalos />} />
              <Route path="/libre" element={<PaginaLibre />} />
            </Routes>
          </main>

          <aside className="col-md-3 p-4 bg-light text-center">
            <h5 className="text-secondary mb-3">Redes Sociales</h5>
            <div className="d-grid gap-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-primary"
              >
                Facebook
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-danger"
              >
                Instagram
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-info"
              >
                Twitter / X
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-danger"
              >
                YouTube
              </a>
            </div>
          </aside>
        </div>

        <footer className="bg-dark text-white text-center py-3 border-top">
          <p className="mb-0">
            Desarrollado por: <strong>[Tu Nombre Completo Aquí]</strong> &copy; 2026
          </p>
        </footer>
      </div>
    </BrowserRouter>
  );
}
export default Menu;