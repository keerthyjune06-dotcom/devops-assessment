
import { gql } from "graphql-tag";

export const typeDefs = gql`
  type Task {
    id: ID!
    title: String!
    description: String
    completed: Boolean!
  }

  type Query {
    tasks: [Task!]!
    task(id: ID!): Task
  }

  type Mutation {
    createTask(title: String!, description: String): Task!
    updateTask(id: ID!, completed: Boolean!): Task
    deleteTask(id: ID!): Boolean!
  }
`;
