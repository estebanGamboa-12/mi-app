import React from "react";
import Boton from "./Reloj";

function Teclado({ agregarInput, calcular, limpiar, borrar, toggleSign, porcentaje }) {
  return (
    <div className="teclado">
      {/* fila 1 utilidades */}
      <button className="key util" onClick={limpiar}>AC</button>
      <button className="key util" onClick={toggleSign}>±</button>
      <button className="key util" onClick={porcentaje}>%</button>
      <Boton valor="÷" onClick={agregarInput} clase="op" />

      {/* 7 8 9 × */}
      <Boton valor="7" onClick={agregarInput} />
      <Boton valor="8" onClick={agregarInput} />
      <Boton valor="9" onClick={agregarInput} />
      <Boton valor="×" onClick={agregarInput} clase="op" />

      {/* 4 5 6 − */}
      <Boton valor="4" onClick={agregarInput} />
      <Boton valor="5" onClick={agregarInput} />
      <Boton valor="6" onClick={agregarInput} />
      <Boton valor="-" onClick={agregarInput} clase="op" />

      {/* 1 2 3 + */}
      <Boton valor="1" onClick={agregarInput} />
      <Boton valor="2" onClick={agregarInput} />
      <Boton valor="3" onClick={agregarInput} />
      <Boton valor="+" onClick={agregarInput} clase="op" />

      {/* 0 . ⌫ = */}
      <button className="key zero" onClick={() => agregarInput("0")}>0</button>
      <Boton valor="." onClick={agregarInput} />
      <button className="key util" onClick={borrar}>⌫</button>
      <button className="key eq" onClick={calcular}>=</button>
    </div>
  );
}

export default Teclado;
