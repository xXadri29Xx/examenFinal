export const dbName = "JuegoPokemon";
export const TRAINER_COLLECTION = "trainerCollection";
export const OWNED_POKEMON_COLLECTION = "ownedpokemonCollection";
export const POKEMON_COLLECTION = "pokemonCollection";

export enum PokemonType {
        NORMAL,
        FIRE,
        WATER,
        ELECTRIC,
        GRASS,
        ICE,
        FIGHTING,
        POISON,
        GROUND,
        FLYING,
        PSYCHIC,
        BUG,
        ROCK,
        GHOST,
        DRAGON
}

export type Pokemon = {
        _id: string,
        name: string,
        description: string,
        height: number,
        weight: number,
        types: [PokemonType]
    }

export type OwnedPokemon = {
        _id: string,
        pokemon: Pokemon,
        nickname: string,
        attack: number,
        defense: number,
        speed: number,
        special: number,
        level: number
    }

export type Trainer = {
        _id: string,
        name: string,
        pokemons: [OwnedPokemon]
    }
