import React from "react";
import Producto from "./Formulario";

function ListaProductos({ productos }) {
  return (
    <ul>
      {productos.map((prod, index) => (
        <Producto key={index} nombre={prod} />
      ))}
    </ul>
  );
}

export default ListaProductos;
