import { ApolloServer } from "apollo-server";
import { connectToMongo } from "./db/db"
import { typeDefs } from "./graphql/schema";
import { resolvers } from "./graphql/resolvers";
import { getUserFromToken } from "./auth";

const start = async () => {
    await connectToMongo();

    const server = new ApolloServer({
        typeDefs,
        resolvers,
        context: async ({req}) => {
            const token = req.headers.authorization || "";
            const user = token ? await getUserFromToken(token) : null;
            return { user }
        }
    });

    await server.listen({port: 4000});
    console.log("gql corriendo en puerto 4000");
};

start().catch(err=>console.log("Error of top run: ", err));