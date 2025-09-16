import React, { useState } from "react";
import Formulario from "./Formulario";
import MensajeError from "./MensajeError";

function App() {
  const [errores, setErrores] = useState([]);

  const validarCampos = (nombre, email) => {
    const nuevosErrores = [];

    if (!nombre.trim()) nuevosErrores.push("El nombre es obligatorio");
    if (!email.trim()) nuevosErrores.push("El email es obligatorio");

    setErrores(nuevosErrores);

    return nuevosErrores.length === 0; // true si todo está bien
  };

  const manejarSubmit = (nombre, email) => {
    if (validarCampos(nombre, email)) {
      alert(`Formulario enviado:\nNombre: ${nombre}\nEmail: ${email}`);
    }
  };

  return (
    <div>
      <h1>Formulario con Validación en Tiempo Real</h1>
      <Formulario onSubmit={manejarSubmit} onValidar={validarCampos} />
      <MensajeError errores={errores} />
    </div>
  );
}

export default App;
