import React from "react";

function ThemeToggle({ temaOscuro, setTemaOscuro }) {
  return (
    <div className="theme-toggle">
      <button onClick={() => setTemaOscuro(!temaOscuro)}>
        {temaOscuro ? "☀️ Claro" : "🌙 Oscuro"}
      </button>
    </div>
  );
}

export default ThemeToggle;
