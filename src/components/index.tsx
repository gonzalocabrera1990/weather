import { Link } from "react-router-dom";

export default function Index() {
  return (
    <main className="hero-container">
      {/* Fondo con brillo sutil */}
      <div className="bg-glow" />

      <section className="hero-content">
        <span className="badge">🌤️ Weather App</span>
        <h1 className="hero-title">
          Obtené el <br />
          <span className="highlight-text">pronóstico meteorológico</span> <br />
          de tu zona
        </h1>
        <p className="hero-description">
          Consulta el clima en tiempo real, humedad y viento con datos precisos para cualquier ciudad del mundo.
        </p>

        <div className="cta-wrapper">
          <Link to="/select-location" className="btn-primary">
            Ir a la app
            <svg
              className="btn-icon"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </Link>
        </div>
      </section>

      {/* Columna Derecha con Tarjeta Contenedora */}
      <section className="hero-media">
        <div className="glass-card">
          <img src={new URL(`../assets/${"weather.svg"}`, import.meta.url).href } alt="Ilustración del clima" className="hero-illustration" />
        </div>
      </section>
    </main>
  );
}