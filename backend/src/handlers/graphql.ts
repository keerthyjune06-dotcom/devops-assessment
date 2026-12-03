import { ApolloServer } from "@apollo/server";
import {
  startServerAndCreateLambdaHandler,
  handlers,
} from "@as-integrations/aws-lambda";

import { typeDefs } from "../graphql/schema.js";
import { resolvers } from "../graphql/resolvers.js";

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

export const graphqlHandler = startServerAndCreateLambdaHandler(
   server as unknown as Parameters<
    typeof startServerAndCreateLambdaHandler
  >[0],
  handlers.createAPIGatewayProxyEventV2RequestHandler()
);