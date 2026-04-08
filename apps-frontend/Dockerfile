FROM node:22-slim

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5173

# Important : --host est nécessaire pour que Docker puisse router le trafic
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]