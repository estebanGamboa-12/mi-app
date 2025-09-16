import React, { useState, useEffect } from "react";

function Reloj() {
  const [hora, setHora] = useState(new Date());
  const [formato24h, setFormato24h] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setHora(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Hora en formato dinámico
  const opcionesHora = {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !formato24h,
  };
  const horaFormateada = hora.toLocaleTimeString([], opcionesHora);

  // Fecha
  const opcionesFecha = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  const fechaFormateada = hora.toLocaleDateString([], opcionesFecha);

  return (
    <div
      style={{
        background: "#222",
        color: "#fff",
        padding: "30px",
        borderRadius: "16px",
        textAlign: "center",
        boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
      }}
    >
      <h1 style={{ fontSize: "50px", margin: "10px 0" }}>{horaFormateada}</h1>
      <p style={{ fontSize: "20px", marginBottom: "20px", color: "#aaa" }}>
        {fechaFormateada}
      </p>
      <button
        onClick={() => setFormato24h(!formato24h)}
        style={{
          background: "#34c759",
          border: "none",
          padding: "10px 20px",
          borderRadius: "8px",
          cursor: "pointer",
          color: "#fff",
          fontWeight: "bold",
        }}
      >
        Cambiar a {formato24h ? "12h" : "24h"}
      </button>
    </div>
  );
}

export default Reloj;
