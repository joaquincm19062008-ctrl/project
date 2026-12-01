function Libre() {
  return (
    <div>
      <h2 className="text-danger mb-4">Carta a Papá Noel</h2>
      <div className="card p-4 shadow-sm bg-light">
        <form onSubmit={(e) => e.preventDefault()}>
          <div className="mb-3">
            <label className="form-label fw-bold">Tu Nombre:</label>
            <input
              type="text"
              className="form-control"
              placeholder="Escribe tu nombre aquí..."
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Tus Deseos Navideños:</label>
            <textarea
              className="form-control"
              rows="4"
              placeholder="Querido Papá Noel, este año me he portado muy bien..."
            ></textarea>
          </div>
          <button type="submit" className="btn btn-danger">
            Enviar Carta al Polo Norte
          </button>
        </form>
      </div>
    </div>
  );
}
export default Libre;