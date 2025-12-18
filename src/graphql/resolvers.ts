import { IResolvers } from "@graphql-tools/utils";
import { signToken } from "../auth";
import { createUser, validateUser } from "../collections/trainerCollection";
import { capturarPokemon, crearPokemon, getPokemonFromIDs, getPokemonOwnedFromIDs, getPokemonPorID, getPokemons, liberarPokemon } from "../collections/pokemonCollection";

export const resolvers:IResolvers = {

    Query: {
        pokemons: async (_, { page, size }) => {
            return await getPokemons(page, size);
        },
        pokemon: async (_, { id }) => {
            const pokemon = await getPokemonPorID(id);
            if(!pokemon) return null;
            return pokemon;
        },
        me: async (_, __, { user }) =>{
            if(!user) throw new Error("No estas logeado");
            return {
                _id: user._id.toString(),
                ...user
            }
        }
    },

    OwnedPokemon:{
        pokemon: async (parent) => {
            return await getPokemonOwnedFromIDs(parent.pokemon);
        }
    },

    Trainer:{
        pokemons: async (parent) => {
            return await getPokemonFromIDs(parent.pokemons);
        }
    },

    Mutation: {
        startJourney: async (_, { name, password }) => {
            const idUsuarioCreado = await createUser(name, password);
            if(!idUsuarioCreado) throw new Error("Ese nombre ya existe");
            return signToken(idUsuarioCreado);
        },
        login: async (_, { name, password }) => {
            const idUsuarioLogeado = await validateUser(name, password);
            if(!idUsuarioLogeado) throw new Error("Ese nombre con esa contraseña no existe");
            return signToken(idUsuarioLogeado.toString());
        },
        createPokemon: async (_, { name, description, height, weight, types}, { user }) => {
            if(!user) throw new Error("No estas logeado para crear un pokemon");
            return await crearPokemon(name, description, height, weight, types);
        },
        catchPokemon: async (_, { pokemonId, nickname}, { user }) => {
            if(!user) throw new Error("No estas logeado para capturar un pokemon");
            return await capturarPokemon(pokemonId, nickname, user._id);
        },
        freePokemon: async (_, { ownedPokemonId }, { user }) => {
            if(!user) throw new Error("No estas logeado para liberar un pokemon");
            return await liberarPokemon(ownedPokemonId, user._id);
        }
    }
}