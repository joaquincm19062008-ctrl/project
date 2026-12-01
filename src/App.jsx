import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Inicio from './Inicio.jsx';
import Carrusel from './Carrusel.jsx';
import Galeria from './Galeria.jsx';
import ContadorRegalos from './ContadorRegalos.jsx';
import Libre from './libre.jsx';
function App() {
  return (
    <BrowserRouter>
      <div className="container my-4 border rounded shadow bg-white p-0 overflow-hidden">
        
        <header className="bg-danger text-white text-center py-4">
          <h1 className="fw-bold">Navidad Bolivia</h1>
          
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
              <Link className="nav-link text-white fw-semibold" to="/Galeria">
                Imagenes
              </Link>
              <Link className="nav-link text-white fw-semibold" to="/ContadorRegalos">
                Contador regalos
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
              <Route path="/" element={<Inicio />} />
              <Route path="/carrusel" element={<Carrusel />} />
              <Route path="/Galeria" element={<Galeria />} />
              <Route path="/estado" element={<ContadorRegalos />} />
              <Route path="/libre" element={<Libre />} />
            </Routes>
          </main>

          <aside className="col-md-3 p-4 bg-light text-center">
            <h5 className="text-secondary mb-3">Redes Sociales</h5>
            <div className="d-grid gap-2">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-primary"
              >
                Facebook
              </a>
              <a
                href="https://www.instagram.com/joaco/"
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
            Desarrollado por: <strong>joaquin Cortez Mansilla</strong> &copy; 2026
          </p>
        </footer>

      </div>
    </BrowserRouter>
  );
}

export default App;