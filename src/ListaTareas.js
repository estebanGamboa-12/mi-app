import React from "react";
import Tarea from "./Tarea";

function ListaTareas({ tareas, onEliminar }) {
  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {tareas.length === 0 && <p>No hay tareas aún ✍️</p>}
      {tareas.map((t) => (
        <Tarea key={t.id} tarea={t} onEliminar={onEliminar} />
      ))}
    </ul>
  );
}

export default ListaTareas;
