FROM python:3.12-slim

# Évite la génération de fichiers .pyc et permet l'affichage immédiat des logs
ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1

WORKDIR /app

# Installation des dépendances
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

# On expose le port 8000
EXPOSE 8000

# Commande pour lancer FastAPI avec auto-reload
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]