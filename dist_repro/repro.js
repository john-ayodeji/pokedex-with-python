import { initState } from "./src/state.js";
import { commandMap } from "./src/command_map.js";
import { commandMapb } from "./src/command_mapb.js";
async function repro() {
    console.log("Initializing state...");
    const state = initState();
    console.log("\n--- Executing 'map' (Page 1) ---");
    await commandMap(state);
    console.log(`Next URL: ${state.nextLocationsURL}`);
    console.log(`Prev URL: ${state.prevLocationsURL}`);
    console.log("\n--- Executing 'map' (Page 2) ---");
    await commandMap(state);
    console.log(`Next URL: ${state.nextLocationsURL}`);
    console.log(`Prev URL: ${state.prevLocationsURL}`);
    console.log("\n--- Executing 'mapb' (Back to Page 1) ---");
    await commandMapb(state);
    console.log(`Next URL: ${state.nextLocationsURL}`);
    console.log(`Prev URL: ${state.prevLocationsURL}`);
    console.log("\n--- Executing 'mapb' (Already at Page 1) ---");
    await commandMapb(state);
    state.rl.close();
}
repro().catch(err => {
    console.error(err);
    process.exit(1);
});
