import React, { useState } from "react";

function InputTarea({ onAgregar }) {
  const [texto, setTexto] = useState("");

  const manejarSubmit = (e) => {
    e.preventDefault();
    if (texto.trim() === "") return;
    onAgregar(texto);
    setTexto("");
  };

  return (
    <form onSubmit={manejarSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Escribe una tarea"
        style={{ padding: "10px", width: "60%", borderRadius: "8px", border: "1px solid #ccc" }}
      />
      <button
        type="submit"
        style={{
          marginLeft: "10px",
          padding: "10px 20px",
          border: "none",
          borderRadius: "8px",
          background: "#007bff",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        Agregar
      </button>
    </form>
  );
}

export default InputTarea;
