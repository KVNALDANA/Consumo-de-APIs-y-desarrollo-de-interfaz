import "./App.css";
import { useState } from "react";
import { buscarTripadvisor } from "./services/serpapi";

import Header from "./componentes/UI/Header";
import Buscador from "./componentes/UI/Buscador";
import ListaResultados from "./componentes/UI/ListaResultados";

function App() {
  const [busqueda, setBusqueda] = useState("");
  const [resultados, setResultados] = useState([]);

  const manejarBusqueda = async () => {
    if (!busqueda.trim()) return;

    const data = await buscarTripadvisor(busqueda);
    setResultados(data || []);
  };

  return (
    <div className="app">
      
      <Header />

      <Buscador
        busqueda={busqueda}
        setBusqueda={setBusqueda}
        onBuscar={manejarBusqueda}
      />

      <ListaResultados resultados={resultados} />

    </div>
  );
}

export default App;