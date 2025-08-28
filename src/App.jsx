import "./App.css";
import { useState } from "react";
import Saludo from "./Components/Saludo.jsx";
import Boton from "./Components/Boton.jsx";
import Reloj from "./Components/Reloj.jsx";

function App() {
  const mostrarItem = (item) => {
    console.log("Item seleccionado:", item);
  };

  const [edad, setEdad] = useState(0);

  return (
    <>
      <div>
        <Saludo nombre="Ing. Esteban" />
        <p>Tu edad es: {edad}</p>
        <button onClick={() => setEdad(edad + 1)}> Incrementar </button>
        <button onClick={() => setEdad(edad - 1)}> Disminuir </button>
      </div>

      <div>
        <button onClick={() => mostrarItem("Manzana")}>Manzana</button>
        <button onClick={() => mostrarItem("Pera")}>Pera</button>
        <Boton />
      </div>
      <div>
        <Reloj />
      </div>
    </>
  );
}

export default App;
