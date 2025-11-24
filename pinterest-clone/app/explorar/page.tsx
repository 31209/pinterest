"use client";

import { useState } from "react";

export default function Explorar() {
  const categorias = [
    "Belleza",
    "Moda",
    "Decoración",
    "Comida",
    "Ideas para el hogar",
    "Uñas",
    "Peinados",
    "Fitness",
    "Tecnología",
    "Arte",
  ];

  const [favoritos, setFavoritos] = useState<string[]>([]);

  const toggleFavorito = (categoria: string) => {
    if (favoritos.includes(categoria)) {
      setFavoritos(favoritos.filter(f => f !== categoria));
    } else {
      setFavoritos([...favoritos, categoria]);
    }
  };

  return (
    <div style={{ padding: "120px 40px" }}>
      <h1 style={{ fontSize: "32px", fontWeight: "bold" }}>Explorar</h1>

      <div
        style={{
          marginTop: "30px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {categorias.map((cat) => (
          <div
            key={cat}
            style={{
              background: "#f3f3f3",
              borderRadius: "20px",
              height: "180px",
              padding: "15px",
              position: "relative",
              fontSize: "18px",
              fontWeight: "600",
              display: "flex",
              alignItems: "flex-end",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            {cat}

            <span
              onClick={() => toggleFavorito(cat)}
              style={{
                position: "absolute",
                top: "10px",
                right: "12px",
                fontSize: "24px",
                cursor: "pointer",
                userSelect: "none",
              }}
            >
              {favoritos.includes(cat) ? "❤️" : "🤍"}
            </span>
          </div>
        ))}
      </div>

      {favoritos.length > 0 && (
        <>
          <h2 style={{ marginTop: "50px" }}>❤️ Mis favoritos</h2>
          <ul>
            {favoritos.map((fav) => (
              <li key={fav}>{fav}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
