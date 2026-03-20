import type { State } from "./state.js";

export function cleanInput(input: string): string[] {
    return input
        .toLowerCase()
        .trim()
        .split(" ")
        .filter((s): s is string => !!s);
}

export function startREPL(state: State): void {
    let isExecuting = false;
    const commandQueue: string[] = [];

    const processQueue = async () => {
        if (isExecuting || commandQueue.length === 0) return;
        
        isExecuting = true;
        const input = commandQueue.shift()!;
        const words = cleanInput(input);
        
        if (words.length > 0) {
            const commandName = words[0];
            const command = state.commands[commandName];

            if (command) {
                try {
                    const args = words.slice(1);
                    await command.callback(state, ...args);
                } catch (error) {
                    console.error(`Error executing command ${commandName}:`, error);
                }
            } else {
                console.log("Unknown command");
            }
        }

        if (!(state.rl as any).closed) {
          if (process.stdin.isTTY) {
              state.rl.prompt();
          }
        }

        isExecuting = false;
        processQueue();
    };

    if (process.stdin.isTTY) {
        state.rl.prompt();
    }

    state.rl.on("line", (input: string) => {
        commandQueue.push(input);
        processQueue();
    });
}