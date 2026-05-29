function Buscador({ busqueda, setBusqueda, onBuscar }) {
  return (
    <div className="buscador">
      <input
        type="text"
        placeholder="Buscar hoteles, restaurantes..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      <button onClick={onBuscar}>Buscar</button>
    </div>
  );
}

export default Buscador;