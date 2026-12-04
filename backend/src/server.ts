
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { typeDefs } from "./graphql/schema.js";
import { resolvers } from "./graphql/resolvers.js";

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const startServer = async () => {
  const port = Number(process.env.PORT ?? 4000);

  const { url } = await startStandaloneServer(server, {
    listen: {
      port,
      host: "0.0.0.0",
    },
  });

  console.log(`GraphQL server ready at ${url}`);
};

startServer().catch((error) => {
  console.error("Failed to start GraphQL server:", error);
  process.exit(1);
});
