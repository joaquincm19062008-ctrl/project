import Cartas from "./Cartas";

function Inicio() {
  return (
    <div>
      <h2 className="text-danger mb-4">¡Bienvenidos a la Magia de la Navidad!</h2>
      <p className="lead">Descubre la alegría de compartir en esta época festiva.</p>

      <div className="row g-4 mt-2">
        <div className="col-md-6">
          <Cartas
            titulo="Tradiciones Navideñas"
            descripcion="Conoce más sobre la historia del árbol de Navidad, los villancicos y las costumbres familiares."
            imagen="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe1BRUxE0mUuSVHYO6P1XCts5VvfD4eC9EaWgj5xk32w&s=10"
          />
        </div>
        <div className="col-md-6">
          <Cartas
            titulo="Recetas de Nochebuena"
            descripcion="Explora platos deliciosos y postres típicos para sorprender a tus seres queridos."
            imagen="https://i.blogs.es/d63a54/navidad-familia-luces/1366_2000.jpg"
          />
        </div>
      </div>
    </div>
  );
}
export default Inicio;