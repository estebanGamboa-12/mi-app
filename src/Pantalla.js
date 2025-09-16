import React from "react";

function Pantalla({ expresion, resultado }) {
  return (
    <div className="pantalla">
      <div className="expresion">{expresion || "\u00A0"}</div>
      <div className="resultado">{resultado !== "" ? resultado : "0"}</div>
    </div>
  );
}

export default Pantalla;
