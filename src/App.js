import React, { useState, useEffect } from "react";
import InputTarea from "./InputTarea";
import ListaTareas from "./ListaTareas";

function App() {
  const [tareas, setTareas] = useState(() => {
    // 🔹 inicializamos leyendo de localStorage
    const guardadas = localStorage.getItem("tareas");
    return guardadas ? JSON.parse(guardadas) : [];
  });

  // 🔹 Guardar en localStorage cada vez que cambien
  useEffect(() => {
    localStorage.setItem("tareas", JSON.stringify(tareas));
  }, [tareas]);

  const agregarTarea = (texto) => {
    if (texto.trim() === "") return;
    setTareas([...tareas, { id: Date.now(), texto }]);
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter((t) => t.id !== id));
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>✅ Lista de Tareas Persistente</h1>
      <InputTarea onAgregar={agregarTarea} />
      <ListaTareas tareas={tareas} onEliminar={eliminarTarea} />
    </div>
  );
}

export default App;
