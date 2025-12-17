import { signToken } from "../auth";
import { IResolvers } from "@graphql-tools/utils";
import { buyRopa, createUser, validateUser } from "../collections/userCollection";
import { createRopa, getRopa, getRopaPorID, getRopaFromIDs } from "../collections/clothingCollection";

export const resolvers:IResolvers = {

    Query: {
        clothes: async (_, { page, size }) =>{
            return await getRopa(page, size);
        },
        clothing: async (_, { id }) =>{
            return await getRopaPorID(id);
        },
        me: async (_, __, { user }) =>{
            if(!user) throw new Error("No estas logeado");
            return {
                _id: user._id.toString(),
                ...user
            }
        }
    },

    User:{
        clothes: async (parent) => {
            return await getRopaFromIDs(parent.clothes);
        }
    },

    Mutation: {
        register: async (_, { email, password }) => {
            const idUsuarioCreado = await createUser(email, password);
            return signToken(idUsuarioCreado);
        },
        login: async (_, { email, password }) => {
            const user = await validateUser(email, password);
            if(!user) throw new Error("Bad credentials");
            return signToken(user._id.toString());
        },
        addClothing: async (_, { name, size, color, price }, { user }) => {
            if(!user) throw new Error("No estas logeado para crear ropa");
            return await createRopa(name, size, color, price);
        },
        buyClothing: async (_, { clothingId }, { user }) => {
            if(!user) throw new Error("No estas logeado para comprar ropa");
            return await buyRopa(clothingId, user._id)
        }
    }
}