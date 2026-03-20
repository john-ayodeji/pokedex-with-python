# Pokédex CLI

A command-line interface application built with TypeScript that allows you to explore Pokémon locations, catch Pokémon, and manage your personal Pokédex using the [PokéAPI](https://pokeapi.co/).

## Features

- **Explore Locations**: Browse through different Pokémon location areas and discover which Pokémon inhabit them
- **Catch Pokémon**: Attempt to catch Pokémon with varying success rates based on their base experience
- **Inspect Pokémon**: View detailed statistics, types, height, and weight of caught Pokémon
- **Manage Your Pokédex**: Keep track of all the Pokémon you've caught
- **Caching System**: Built-in cache to reduce API calls and improve performance
- **Interactive REPL**: User-friendly command-line interface with prompt-based interaction

## Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd bookbot-with-typescript
```

2. Install dependencies:
```bash
npm install
```

3. Build the project:
```bash
npm run build
```

## Usage

### Starting the Application

Run the application in development mode:
```bash
npm run dev
```

Or run the compiled version:
```bash
npm start
```

### Available Commands

#### `help`
Displays a list of all available commands and their descriptions.

```
Pokedex > help
```

#### `map`
Displays the next 20 location areas in the Pokémon world. Use repeatedly to paginate through all locations.

```
Pokedex > map
```

#### `mapb`
Displays the previous 20 location areas. Allows you to navigate backwards through the location list.

```
Pokedex > mapb
```

#### `explore <location-name>`
Explores a specific location area and shows which Pokémon can be found there.

```
Pokedex > explore pastoria-city-area
Exploring pastoria-city-area...
Found Pokemon:
 - tentacool
 - tentacruel
 - magikarp
 - gyarados
 ...
```

#### `catch <pokemon-name>`
Attempts to catch a Pokémon. Success rate depends on the Pokémon's base experience - rarer Pokémon are harder to catch.

```
Pokedex > catch pikachu
Throwing a Pokeball at pikachu...
pikachu was caught!
You may now inspect it with the inspect command.
```

#### `inspect <pokemon-name>`
Displays detailed information about a caught Pokémon, including stats, types, height, and weight.

```
Pokedex > inspect pikachu
Name: pikachu
Height: 4
Weight: 60
Stats:
  -hp: 35
  -attack: 55
  -defense: 40
  -special-attack: 50
  -special-defense: 50
  -speed: 90
Types:
  - electric
```

#### `pokedex`
Lists all the Pokémon you've caught.

```
Pokedex > pokedex
Your Pokedex:
 - pikachu
 - charmander
 - squirtle
```

#### `exit`
Exits the Pokédex application.

```
Pokedex > exit
Closing the Pokedex... Goodbye!
```

## Project Structure

```
.
├── src/
│   ├── main.ts              # Application entry point
│   ├── repl.ts              # REPL implementation and input handling
│   ├── state.ts             # Application state and command registry
│   ├── pokeapi.ts           # PokéAPI client with caching
│   ├── pokecache.ts         # Cache implementation
│   ├── command.ts           # Base command type definitions
│   ├── command_exit.ts      # Exit command
│   ├── command_help.ts      # Help command
│   ├── command_map.ts       # Map command
│   ├── command_mapb.ts      # Map back command
│   ├── command_explore.ts   # Explore command
│   ├── command_catch.ts     # Catch command
│   ├── command_inspect.ts   # Inspect command
│   └── command_pokedex.ts   # Pokedex command
├── dist/                    # Compiled JavaScript (generated)
├── package.json             # Project metadata and dependencies
├── tsconfig.json            # TypeScript configuration
└── README.md               # This file
```

## Technical Details

### Technologies Used

- **TypeScript**: Strongly-typed programming language that builds on JavaScript
- **Node.js**: JavaScript runtime environment
- **PokéAPI**: RESTful API for Pokémon data
- **Readline**: Node.js module for interactive command-line interfaces

### Caching System

The application implements a time-based caching system to minimize API calls:
- Cache entries expire after 10 minutes (600,000 milliseconds)
- Cached data includes location information and Pokémon details
- Cache hits are indicated in the console output

### Catch Mechanics

The catch probability is calculated based on the Pokémon's base experience:
```typescript
catchChance = Math.max(0.1, Math.min(0.9, 1 - base_experience / 300))
```
- Minimum catch rate: 10% (for very rare Pokémon)
- Maximum catch rate: 90% (for common Pokémon)
- Higher base experience = harder to catch

## Development

### Running Tests

```bash
npm test
```

### Building the Project

```bash
npm run build
```

### Development Mode

Run with automatic recompilation:
```bash
npm run dev
```

### Logging Output

To capture your session output to a log file:
```bash
npm run dev | tee repl.log
```

## API Reference

This application uses the [PokéAPI v2](https://pokeapi.co/docs/v2) for all Pokémon data.

Endpoints used:
- `GET /location-area/` - List location areas
- `GET /location-area/{name}` - Get specific location details
- `GET /pokemon/{name}` - Get Pokémon details

## License

ISC

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Acknowledgments

- [PokéAPI](https://pokeapi.co/) for providing the comprehensive Pokémon data
- [Boot.dev](https://boot.dev/) for the project inspiration

## Future Enhancements

Potential features for future development:
- Pokémon battle system
- Save/load Pokédex to file
- Trading system
- Evolution mechanics
- Pokémon abilities and moves information
- Search and filter commands
- ASCII art for Pokémon
- Color-coded output for different types
