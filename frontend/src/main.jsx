import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

function Grafico({ titulo, por, tipo }) {
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setError("");
    fetch(`/api/esperas?por=${por}&tipo=${tipo}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(setDatos)
      .catch(() => setError("No se pudo consultar la API. ¿Está encendido el backend?"));
  }, [por, tipo]);

  if (error) return <p>{error}</p>;
  if (!datos) return <p>Cargando…</p>;

  return (
    <section style={{ marginBottom: 32 }}>
      <h2>{titulo}</h2>
      <p>Brecha entre medianas: <strong>{datos.brecha} min</strong></p>
      {datos.filas.map((f) => (
        <div key={f.grupo} style={{ marginBottom: 8 }}>
          <div>{f.grupo}: {f.mediana} min (promedio {f.promedio}, n = {f.atenciones})</div>
          {/* escala fija de 0 a 60 minutos para comparar entre gráficos */}
          <div style={{ width: `${Math.min(f.mediana / 60, 1) * 100}%`, height: 14, background: "#2563eb" }} />
        </div>
      ))}
    </section>
  );
}

function App() {
  const [tipo, setTipo] = useState("Todos");
  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: 16, fontFamily: "sans-serif" }}>
      <h1>¿Hay brechas de espera que merezcan intervención?</h1>
      <p>
        Por previsión no: la diferencia es de 2 minutos. Entre especialidades hay 11 minutos, pero
        al mirar solo controles todas quedan entre 50 y 53. Conviene revisar la espera de los controles.
      </p>
      <label>
        Tipo de atención:{" "}
        <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
          <option>Todos</option><option>Control</option><option>Urgencia</option>
        </select>
      </label>
      <Grafico titulo="Por previsión" por="prevision" tipo={tipo} />
      <Grafico titulo="Por especialidad" por="especialidad" tipo={tipo} />
      <Grafico titulo="Control vs. urgencia" por="tipo" tipo="Todos" />
      <p><small>Datos sintéticos. Solo atenciones atendidas; se excluyen esperas de 999 min.</small></p>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
