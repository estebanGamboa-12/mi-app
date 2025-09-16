import React, { useState } from "react";

function Formulario({ onSubmit, onValidar }) {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");

  const manejarNombre = (e) => {
    setNombre(e.target.value);
    onValidar(e.target.value, email); // validación en tiempo real
  };

  const manejarEmail = (e) => {
    setEmail(e.target.value);
    onValidar(nombre, e.target.value); // validación en tiempo real
  };

  const manejarSubmit = (e) => {
    e.preventDefault();
    onSubmit(nombre, email);
  };

  return (
    <form onSubmit={manejarSubmit}>
      <div>
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={manejarNombre}
        />
      </div>
      <div>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={manejarEmail}
        />
      </div>
      <button type="submit">Enviar</button>
    </form>
  );
}

export default Formulario;
