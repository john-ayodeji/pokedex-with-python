import type { State } from "./state.js";

export type Pokemon = {
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: {
    base_stat: number;
    stat: {
      name: string;
    };
  }[];
  types: {
    type: {
      name: string;
    };
  }[];
};

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
    if (args.length === 0) {
        console.log("Error: You must provide a Pokemon name.");
        return;
    }

    const pokemonName = args[0].toLowerCase();
    console.log(`Throwing a Pokeball at ${pokemonName}...`);

    try {
        const pokemon = await state.pokeapi.fetchPokemon(pokemonName);
        
        // Higher base_experience = harder to catch
        // Use base_experience to determine catch chance
        // Formula: chance = 1 - (base_experience / 300)
        // Clamp between 0.1 (10% minimum) and 0.9 (90% maximum)
        const catchChance = Math.max(0.1, Math.min(0.9, 1 - pokemon.base_experience / 300));
        const caught = Math.random() < catchChance;

        if (caught) {
            state.pokedex[pokemonName] = {
                name: pokemon.name,
                base_experience: pokemon.base_experience,
                height: pokemon.height,
                weight: pokemon.weight,
                stats: pokemon.stats,
                types: pokemon.types,
            };
            console.log(`${pokemonName} was caught!`);
            console.log("You may now inspect it with the inspect command.");
        } else {
            console.log(`${pokemonName} escaped!`);
        }
    } catch (error) {
        console.error(`Error fetching Pokemon ${pokemonName}:`, error);
    }
}
