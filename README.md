# GeoTech-Observer

Dashboard d'indicateurs géopolitiques corrélant infrastructures tech et flux de données.

Une interface de monitoring fusionnant des données open-source (Telegeography, Banque Mondiale) pour visualiser l'évolution de l'influence technologique des puissances mondiales (USA/Chine) sur les plaques régionales.

## Prérequis

- **Option locale** : [Node.js](https://nodejs.org/) (LTS recommandé), Python 3.12+ et `pip`
- **Option Docker** : [Docker](https://docs.docker.com/get-docker/) et Docker Compose v2

## Lancer le projet

Le front (Vite + React) attend l’API sur **http://localhost:8000**. Le CORS du backend autorise **http://localhost:5173**.

### Avec Docker (recommandé sous WSL)

À la racine du dépôt :

```bash
docker compose up --build
```

- Interface : [http://localhost:5173](http://localhost:5173)
- API : [http://localhost:8000](http://localhost:8000)
- Documentation OpenAPI : [http://localhost:8000/docs](http://localhost:8000/docs)

Les volumes montent le code source pour le rechargement à chaud (backend et frontend). Sous WSL, le backend utilise `WATCHFILES_FORCE_POLLING` pour fiabiliser l’auto-reload.

### En local (sans Docker)

**1. Backend (FastAPI)**

```bash
cd apps-backend
python3 -m venv venv
source venv/bin/activate   # Windows : venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

Lancer ces commandes depuis le dossier **`apps-backend`** (l’application est `main:app`, pas `apps-backend.main:app`).

**2. Frontend (Vite)**

Dans un second terminal :

```bash
cd apps-frontend
npm install
npm run dev
```

Ouvrir [http://localhost:5173](http://localhost:5173).

## Structure du dépôt

| Dossier | Rôle |
|--------|------|
| `apps-backend/` | API FastAPI (`main.py`) |
| `apps-frontend/` | Application React + TypeScript (Vite) |
| `docker-compose.yml` | Orchestration backend + frontend |

## Licence

Voir le fichier [LICENSE](LICENSE) à la racine du dépôt.
