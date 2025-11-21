// Modelo de Mongoose para la colección "vaccines"
// Define la estructura de los documentos de vacuna en MongoDB
const { Schema, model } = require("mongoose");

const vaccineSchema = new Schema(
  {
    // Nombre de la vacuna (obligatorio)
    name: {
      type: String,
      required: true,
      trim: true,
    },
    // Fabricante u organización responsable
    manufacturer: {
      type: String,
      required: false,
      trim: true,
    },
    // Número de dosis que requiere esta vacuna
    doses: {
      type: Number,
      required: true,
      min: 1,
    },
    // Indica si requiere dosis de refuerzo
    requiresBooster: {
      type: Boolean,
      default: false,
    },
    // Edad mínima recomendada
    minAge: {
      type: Number,
      required: false,
      min: 0,
    },
  },
  {
    // Agrega automáticamente createdAt y updatedAt
    timestamps: true,
  }
);

// Exportamos el modelo para usarlo en los resolvers de GraphQL
module.exports = model("Vaccine", vaccineSchema);
