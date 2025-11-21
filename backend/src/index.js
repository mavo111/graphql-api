// configuracion del servidor Express con Apollo Server (GraphQL) y Mongoose (MongoDB)
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { ApolloServer } = require("apollo-server-express");
require("dotenv").config();

const { typeDefs, resolvers } = require("./schema");

const PORT = process.env.PORT || 4000;
const MONGO_URI =
  process.env.MONGO_URI || "mongodb://localhost:27017/vacunasdb";

async function startServer() {
  console.log(" Iniciando servidor de Vacunas...");

  const app = express();

  // Habilitar CORS y JSON
  app.use(cors());
  app.use(express.json());

  // 1. Conectar a MongoDB
  try {
    await mongoose.connect(MONGO_URI);
    console.log(" Conectado a MongoDB:", MONGO_URI);
  } catch (error) {
    console.error(" Error al conectar a MongoDB:", error);
    // si no hay BD, no seguimos
    return;
  }

  // 2. Configurar Apollo Server (GraphQL)
  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await server.start();
  server.applyMiddleware({ app, path: "/graphql" });

  // Ruta simple para probar
  app.get("/", (req, res) => {
    res.send("API de Vacunas funcionando ");
  });

  // 3. Iniciar servidor HTTP
  app.listen(PORT, () => {
    console.log(
      ` Servidor HTTP escuchando en http://localhost:${PORT}${server.graphqlPath}`
    );
  });
}

// Ejecutar
startServer().catch((err) => {
  console.error(" Error al iniciar el servidor:", err);
});
