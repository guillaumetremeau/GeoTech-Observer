import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'

// --- Interfaces pour le typage TypeScript ---
interface GeoStatus {
  status: string;
  message: string;
  analyzed_zones: string[];
}

interface Cable {
  id: string;
  name: string;
  length: string;
  status: 'active' | 'maintenance' | 'deploying';
  landing_points: string[];
}

interface InfraData {
  category: string;
  focus_city: string;
  items: Cable[];
}

const statusBadgeClass: Record<Cable['status'], string> = {
  active: 'geo-badge geo-badge--active',
  maintenance: 'geo-badge geo-badge--maintenance',
  deploying: 'geo-badge geo-badge--deploying',
}

const statusLabel: Record<Cable['status'], string> = {
  active: 'Active',
  maintenance: 'Maintenance',
  deploying: 'Deploying',
}

function App() {
  const [status, setStatus] = useState<GeoStatus | null>(null);
  const [infra, setInfra] = useState<InfraData | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    axios.get('http://localhost:8000/api/status')
      .then(res => setStatus(res.data))
      .catch(() => setError(true));

    axios.get('http://localhost:8000/api/infrastructure')
      .then(res => setInfra(res.data))
      .catch(err => console.error("Erreur Infra:", err));
  }, []);

  return (
    <div className="geo-app">
      <div className="geo-app__inner">
        <header className="geo-header">
          <h1 className="geo-header__title">
            <span className="geo-header__title-icon" aria-hidden>🌍</span>
            GeoTech-Observer
          </h1>
          <p className="geo-header__subtitle">
            Analyse des infrastructures critiques &amp; Souveraineté
          </p>
        </header>

        <div className="geo-status" role="status">
          <span
            className={
              error
                ? 'geo-status__pill geo-status__pill--err'
                : 'geo-status__pill geo-status__pill--ok'
            }
          >
            <span className="geo-status__dot" aria-hidden />
            Engine {error ? 'Offline' : 'Online'}
          </span>
          {status && (
            <span className="geo-status__message">{status.message}</span>
          )}
        </div>

        <section className="geo-section" aria-labelledby="infra-heading">
          <h2 id="infra-heading" className="geo-section__title">
            {infra?.category ?? 'Infrastructures'}
            {infra?.focus_city != null && (
              <>
                {' '}
                — <span className="geo-section__title-accent">{infra.focus_city}</span>
              </>
            )}
          </h2>

          <div className="geo-grid">
            {infra?.items.map(cable => (
              <article key={cable.id} className="geo-card">
                <div className="geo-card__head">
                  <h3 className="geo-card__name">{cable.name}</h3>
                  <span className={statusBadgeClass[cable.status]}>
                    {cable.status !== 'maintenance' && (
                      <span className="geo-badge__dot" aria-hidden />
                    )}
                    {statusLabel[cable.status]}
                  </span>
                </div>
                <p className="geo-card__meta">Longueur : {cable.length}</p>
                <div>
                  <p className="geo-card__tags-label">Points d&apos;atterrissement</p>
                  <div className="geo-chips">
                    {cable.landing_points.map(point => (
                      <span key={point} className="geo-chip">
                        {point}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {error && (
          <p className="geo-error-banner" role="alert">
            Erreur critique : le moteur Python ne répond pas. Vérifiez que l&apos;API est
            lancée sur le port 8000.
          </p>
        )}
      </div>
    </div>
  )
}

export default App
