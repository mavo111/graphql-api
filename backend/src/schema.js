// backend/src/schema.js
const { gql } = require('apollo-server-express');
const Vaccine = require('./models/Vaccine');

// Definición del esquema GraphQL (tipos, queries y mutaciones)
const typeDefs = gql`
  type Vaccine {
    id: ID!
    name: String!
    manufacturer: String
    doses: Int!
    requiresBooster: Boolean!
    minAge: Int
    createdAt: String
    updatedAt: String
  }

  input VaccineInput {
    name: String!
    manufacturer: String
    doses: Int!
    requiresBooster: Boolean!
    minAge: Int
  }

  type Query {
    vaccines: [Vaccine!]!
    vaccine(id: ID!): Vaccine
  }

  type Mutation {
    createVaccine(input: VaccineInput!): Vaccine!
    deleteVaccine(id: ID!): Vaccine!   
`;

// Implementación de la lógica de cada query y mutación
const resolvers = {
  Query: {
    vaccines: async () => {
      return await Vaccine.find();
    },
    vaccine: async (_, { id }) => {
      return await Vaccine.findById(id);
    },
  },
  Mutation: {
    createVaccine: async (_, { input }) => {
      const vaccine = new Vaccine(input);
      return await vaccine.save();
    },
    deleteVaccine: async (_, { id }) => {
      // elimina y devuelve la vacuna borrada
      const deleted = await Vaccine.findByIdAndDelete(id);
      return deleted;
    },
  },
};

module.exports = { typeDefs, resolvers };
