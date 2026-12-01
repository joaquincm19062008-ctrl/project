function ContadorRegalos() {
  const [regalos, setRegalos] = React.useState(0);

  return (
    <div className="card p-4 text-center shadow border-success">
      <h3 className="card-title text-success">Contador de Regalos Navideños</h3>
      <p className="fs-5">
        Has guardado <strong>{regalos}</strong> regalos en el saco de Papá Noel.
      </p>
      <div className="d-flex justify-content-center gap-2">
        <button
          type="button"
          className="btn btn-success"
          onClick={() => setRegalos(regalos + 1)}
        >
          + Agregar Regalo
        </button>
        <button
          type="button"
          className="btn btn-warning"
          onClick={() => setRegalos(regalos > 0 ? regalos - 1 : 0)}
        >
          - Quitar
        </button>
        <button
          type="button"
          className="btn btn-danger"
          onClick={() => setRegalos(0)}
        >
          Vaciar Saco
        </button>
      </div>
    </div>
  );
}
export default ContadorRegalos;