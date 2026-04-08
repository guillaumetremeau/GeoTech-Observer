from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Pour autoriser ton React (Vite) à appeler l'API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/status")
def get_status():
    return {
        "status": "online",
        "message": "GeoTech-Observer Engine Ready",
        "analyzed_zones": ["Mediterranean", "South China Sea"]
    }

@app.get("/api/infrastructure")
def get_infrastructure():
    # Données réelles simplifiées
    cables = [
        {"id": "sea-me-we-5", "name": "SEA-ME-WE 5", "length": "20000km", "status": "active", "landing_points": ["Marseille", "Djibouti", "Singapore"]},
        {"id": "peace-cable", "name": "PEACE Cable", "length": "15000km", "status": "maintenance", "landing_points": ["Marseille", "Mombasa", "Gwadar"]},
        {"id": "2africa", "name": "2Africa", "length": "45000km", "status": "deploying", "landing_points": ["Marseille", "Cape Town", "Port Said"]}
    ]
    return {
        "category": "Submarine Cables",
        "focus_city": "Marseille (Hub Stratégique)",
        "items": cables
    }

@app.get("/api/geo/points")
async def get_strategic_points():
    # Format GeoJSON standard
    return {
        "type": "FeatureCollection",
        "features": [
            {
                "type": "Feature",
                "properties": {"name": "Détroit de Gibraltar", "importance": "Haute"},
                "geometry": {"type": "Point", "coordinates": [-5.61, 35.94]}
            },
            {
                "type": "Feature",
                "properties": {"name": "Canal de Suez", "importance": "Critique"},
                "geometry": {"type": "Point", "coordinates": [32.34, 30.58]}
            }
        ]
    }