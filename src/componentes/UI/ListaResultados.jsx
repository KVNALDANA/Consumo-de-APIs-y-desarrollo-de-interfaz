import CardResultado from "./CardResultado";

function ListaResultados({ resultados }) {
  return (
    <div className="resultados">
      {resultados.map((item, index) => (
        <CardResultado key={index} item={item} />
      ))}
    </div>
  );
}

export default ListaResultados;