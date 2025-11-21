# Gestión de Vacunas 🩺💉

Proyecto de ejemplo para integrar **Docker, GraphQL, Axios y MongoDB** en un entorno de backend y frontend.

- Backend: Node.js + Express + Apollo Server (GraphQL) + Mongoose (MongoDB)
- Base de datos: MongoDB en contenedor Docker
- Frontend: React + Vite + Axios
- Orquestación: Docker Compose

## Estructura del proyecto

```bash
vacunas-app/
  backend/
    src/
      index.js        # Servidor Express + Apollo Server
      schema.js       # Definición del esquema y resolvers de GraphQL
      models/
        Vaccine.js    # Modelo Mongoose para vacunas
    Dockerfile        # Imagen del backend para Docker
    .env              # Variables de entorno (NO se sube al repositorio)
  frontend/
    src/
      App.jsx         # Interfaz de React que consume la API GraphQL
    ...
  docker-compose.yml  # Orquesta backend y MongoDB
