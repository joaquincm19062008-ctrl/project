function Carrusel() {
  return (
    <div>
      <h2 className="text-danger mb-4">Galería Destacada</h2>
      <div
        id="carruselNavidad"
        className="carousel slide shadow rounded overflow-hidden"
        data-bs-ride="carousel"
      >
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#carruselNavidad"
            data-bs-slide-to="0"
            className="active"
          ></button>
          <button
            type="button"
            data-bs-target="#carruselNavidad"
            data-bs-slide-to="1"
          ></button>
          <button
            type="button"
            data-bs-target="#carruselNavidad"
            data-bs-slide-to="2"
          ></button>
        </div>
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyUS0oQeM3Vm7TOi4B10smBElm8Z7C7e0I_pTYMHH8-Q&s"
              className="d-block w-100"
              alt="Luces Navideñas"
            />
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded">
              <h5>Luces Festivas</h5>
              <p>Iluminando la ciudad en la época de paz y armonía.</p>
            </div>
          </div>
          <div className="carousel-item">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqVXZEeAspfbVHg9aG952nt65TOJo5h586shdQtbiuwg&s=10"
              className="d-block w-100"
              alt="Decoración"
            />
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded">
              <h5>Adornos del Árbol</h5>
              <p>Detalles que hacen única cada celebración.</p>
            </div>
          </div>
          <div className="carousel-item">
            <img
              src="https://images.unsplash.com/photo-1513297887119-d46091b24bfa?w=800&h=400&fit=crop"
              className="d-block w-100"
              alt="Magia Invernal"
            />
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded">
              <h5>Magia Invernal</h5>
              <p>Disfrutando el frío con una taza de chocolate caliente.</p>
            </div>
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carruselNavidad"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carruselNavidad"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>
    </div>
  );
}
export default Carrusel;