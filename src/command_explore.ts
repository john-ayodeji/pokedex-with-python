import type { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]): Promise<void> {
    if (args.length === 0) {
        console.log("Error: You must provide a location area name.");
        return;
    }

    const locationName = args[0];
    console.log(`Exploring ${locationName}...`);

    try {
        const location = await state.pokeapi.fetchLocation(locationName);
        console.log("Found Pokemon:");
        for (const encounter of location.pokemon_encounters) {
            console.log(` - ${encounter.pokemon.name}`);
        }
    } catch (error) {
        console.error(`Error fetching location ${locationName}:`, error);
    }
}
