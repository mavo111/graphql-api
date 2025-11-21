// frontend/src/App.jsx
import { useEffect, useState } from "react";
import axios from "axios";

const GRAPHQL_URL = "http://localhost:4000/graphql";

const LIST_VACCINES_QUERY = `
  query {
    vaccines {
      id
      name
      doses
      requiresBooster
      minAge
    }
  }
`;

const CREATE_SAMPLE_MUTATION = `
  mutation {
    createVaccine(
      input: {
        name: "Vacuna Gripe"
        manufacturer: "Genérico"
        doses: 1
        requiresBooster: false
        minAge: 5
      }
    ) {
      id
      name
    }
  }
`;

function App() {
  const [vaccines, setVaccines] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  // Cargar vacunas al iniciar
  useEffect(() => {
    loadVaccines();
  }, []);

  const loadVaccines = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(GRAPHQL_URL, {
        query: LIST_VACCINES_QUERY,
      });

      const data = response.data;
      if (data.errors) {
        console.error(data.errors);
        setError("Error en la respuesta de GraphQL");
        return;
      }

      setVaccines(data.data.vaccines);
    } catch (err) {
      console.error(err);
      setError("No se pudieron cargar las vacunas");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateSample = async () => {
    setSaving(true);
    setError(null);
    try {
      const response = await axios.post(GRAPHQL_URL, {
        query: CREATE_SAMPLE_MUTATION,
      });

      const data = response.data;
      if (data.errors) {
        console.error(data.errors);
        setError("Error al crear la vacuna de ejemplo");
        return;
      }

      // Volvemos a cargar la lista
      await loadVaccines();
    } catch (err) {
      console.error(err);
      setError("No se pudo crear la vacuna de ejemplo");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1>Gestión de Vacunas 🩺💉</h1>
        <p>
          Backend en Docker + GraphQL + MongoDB, frontend en React + Axios.
        </p>

        <div style={styles.actions}>
          <button onClick={loadVaccines} disabled={loading || saving}>
            {loading ? "Cargando..." : "Recargar vacunas"}
          </button>

          <button onClick={handleCreateSample} disabled={saving || loading}>
            {saving ? "Guardando..." : "Crear vacuna de ejemplo"}
          </button>
        </div>

        {error && <p style={styles.error}>{error}</p>}

        <h2>Listado de vacunas</h2>
        {loading && <p>Cargando vacunas...</p>}

        {vaccines.length === 0 && !loading && (
          <p>No hay vacunas registradas todavía.</p>
        )}

        <ul style={styles.list}>
          {vaccines.map((v) => (
            <li key={v.id} style={styles.item}>
              <strong>{v.name}</strong>
              <br />
              Dosis: {v.doses} | Refuerzo: {v.requiresBooster ? "Sí" : "No"} |
              Edad mínima: {v.minAge}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0f172a",
    color: "#f9fafb",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem",
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
  },
  card: {
    maxWidth: "700px",
    width: "100%",
    background: "#020617",
    borderRadius: "1rem",
    padding: "2rem",
    boxShadow: "0 25px 50px -12px rgba(0,0,0,0.7)",
    border: "1px solid #1e293b",
  },
  actions: {
    display: "flex",
    gap: "1rem",
    margin: "1rem 0 2rem",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
  },
  item: {
    padding: "0.75rem 1rem",
    borderRadius: "0.75rem",
    background: "#020617",
    border: "1px solid #1e293b",
  },
  error: {
    color: "#fecaca",
    background: "#7f1d1d",
    padding: "0.5rem 0.75rem",
    borderRadius: "0.5rem",
  },
};

export default App;

