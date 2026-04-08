FROM node:22-slim

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5173

# npm install : le volume anonyme /app/node_modules (compose) ne suit pas le host ;
# on réaligne les deps au démarrage sur package.json monté depuis la machine hôte.
# Important : --host est nécessaire pour que Docker puisse router le trafic
CMD ["sh", "-c", "npm install && npm run dev -- --host 0.0.0.0"]