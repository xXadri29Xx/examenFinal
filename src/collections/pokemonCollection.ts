import { ObjectId } from "mongodb";
import { getDB } from "../db/db";
import { OWNED_POKEMON_COLLECTION, POKEMON_COLLECTION, PokemonType, Trainer, TRAINER_COLLECTION } from "../utils";


export const getPokemonPorID = async (id: string) => {
    const db = getDB();
    return await db.collection(POKEMON_COLLECTION).findOne({_id: new ObjectId(id)});
};

export const crearPokemon = async (name: string, description: string, height: number, weight: number, types: PokemonType) => {
    const db = getDB();
    const newPokemon = await db.collection(POKEMON_COLLECTION).insertOne({
        name,
        description,
        height,
        weight,
        types
    })
    return await getPokemonPorID(newPokemon.insertedId.toString());
};

export const getPokemons = async (page?: number, size?: number) => {
    const db = getDB();
    page = page || 1;
    size = size || 10;
    return await db.collection(POKEMON_COLLECTION).find().skip((page - 1) * size).limit(size).toArray();
};

export const capturarPokemon = async (pokemonId: string, nickname: string, userID: string) => {
  const db = getDB();
  const existePokemon = await getPokemonPorID(pokemonId);
  if (!existePokemon) throw new Error("El pokemon no existe");
  const existeUsuario = await db.collection(TRAINER_COLLECTION).findOne({ _id: new ObjectId(userID) });
  if (!existeUsuario) throw new Error("El usuario no existe");
  const ownedData = {
    pokemon: existePokemon._id,
    nickname,
    attack: Math.floor(Math.random() * 100) + 1,
    defense: Math.floor(Math.random() * 100) + 1,
    speed: Math.floor(Math.random() * 100) + 1,
    special: Math.floor(Math.random() * 100) + 1,
    level: Math.floor(Math.random() * 100) + 1
  };
  const result = await db.collection(OWNED_POKEMON_COLLECTION).insertOne(ownedData);
  await db.collection(TRAINER_COLLECTION).updateOne({ _id: new ObjectId(userID) },{ $addToSet: { pokemons: result.insertedId } });

  return {
    _id: result.insertedId,
    ...ownedData
  };
};


export const liberarPokemon = async (ownedPokemonId: string, userID: string) => {
    const db = getDB();
    await db.collection(OWNED_POKEMON_COLLECTION).deleteOne({_id: new ObjectId(ownedPokemonId)});
    return db.collection(TRAINER_COLLECTION).findOne({_id: new ObjectId(userID)});
}

export const getPokemonFromIDs = async (ids: Array<string>) => {
    const db = getDB();
    const idsParaMongo = ids.map(x=>new ObjectId(x));
    return await db.collection(POKEMON_COLLECTION).find({_id: {$in: idsParaMongo}}).toArray();
};

export const getPokemonOwnedFromIDs = async (ids: Array<string>) => {
    const db = getDB();
    const idsParaMongo = ids.map(x=>new ObjectId(x));
    return await db.collection(OWNED_POKEMON_COLLECTION).find({_id: {$in: idsParaMongo}}).toArray();
};