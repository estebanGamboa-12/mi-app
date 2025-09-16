import React from "react";
import "./App.css";

function Resultado({ resultado }) {
  return (
    <div className="resultado">
      {resultado !== null && <p>Resultado: {resultado}</p>}
    </div>
  );
}

export default Resultado;
