import { useState } from "react";
import { Modal } from "./Modal";


export const Contador = () => {
  const [counter, setCounter] = useState(0);
  const [state, setState] = useState(false);
  const handleClick = () => {
    const numero = counter + 1;
    setCounter(numero);
  };

  return (
    <div className="bg-amber-600 p-4 rounded-2xl">
      <h1>Contador</h1>
      <button className="contador" onClick={handleClick}>
        {counter}
      </button>
      <button className="contador" onClick={() => setCounter(0)}>
        Reiniciar
      </button>
      <button onClick={() => setState(!state)}>
        {state ? "Ocultar" : "Ver"}
      </button>
      {state && <Modal />}
    </div>
  );
};
