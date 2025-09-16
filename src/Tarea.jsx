import React from "react";

function Tarea({ tarea, onEliminar }) {
  return (
    <li
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#f4f4f4",
        padding: "10px",
        borderRadius: "8px",
        marginBottom: "10px",
      }}
    >
      <span>{tarea.texto}</span>
      <button
        onClick={() => onEliminar(tarea.id)}
        style={{
          border: "none",
          padding: "6px 12px",
          borderRadius: "6px",
          background: "#dc3545",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        ❌
      </button>
    </li>
  );
}

export default Tarea;
