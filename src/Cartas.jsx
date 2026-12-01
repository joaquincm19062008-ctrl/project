function Cartas({ titulo, descripcion, imagen }) {
  return (
    <div className="card h-100 shadow-sm border-danger">
      <img
        src={imagen}
        className="card-img-top"
        alt={titulo}
        style={{ height: '200px', objectFit: 'cover' }}
      />
      <div className="card-body bg-light">
        <h5 className="card-title text-danger fw-bold">{titulo}</h5>
        <p className="card-text">{descripcion}</p>
      </div>
    </div>
  );
}
export default Cartas;