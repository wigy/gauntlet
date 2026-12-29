# Gauntlet

A web remake of Atari's 1985 coin-op **Gauntlet**, which can also be played in 3D. Up to four players work together online, each in their own browser, through a lobby on a Node game server.

## What it offers

- Online co-op for up to 4 heroes (Warrior, Valkyrie, Wizard, Elf), with a lobby and waiting rooms. Players can join a game in progress at the start of a level.
- Monster generators, keys and doors, food, treasure and potions, and levels that wrap around the edges.
- Gauntlet II additions: stun tiles, traps, breakable walls, transporters and force fields; dragons, thieves, acid puddles and super sorcerers; amulets (invisibility, invulnerability, repulsiveness, reflective shots, super shots, transportability), poison and the It ball.
- A first-person 3D view: press **V** to explore the dungeon Wolfenstein-style, with a minimap on the TV in the side panel. In the top-down view the TV shows a small first-person view from your hero.
- Heroes and monsters walk and turn in eight directions, as in the arcade.
- Built-in levels, plus optional imports of the original Gauntlet and Gauntlet II arcade maps. The map files are never committed because the layouts are Atari's.
- A level editor in the browser: draw your own levels, test them right away and play them with friends.
- Pick the level set and the level to start at in the lobby.

## Design principles

- **`src/core/` is pure simulation, no DOM.** `Game` advances one fixed tick (1/60 s) per `step(inputs)`. All randomness goes through a seeded `Rng`, so the game is deterministic. The tests depend on this, and the server runs the same code.
- **Online play is server-authoritative.** The server steps every running game and sends each player snapshots limited to the area around their hero. The browser client has no runtime dependencies; the server uses `ws`.
- Rendering, audio and input only read game state. Cosmetic effects come from comparing game state between frames, so the simulation stays free of render events.

## Where it is going ("Not implemented yet")

Client-side prediction, accounts/auth (a player id is just a bearer token in localStorage), friendly-fire stun, attack and death animations. From Gauntlet II: moveable blocks (imported as breakable walls), "It" as a monster (here it's a ball you pick up), exits to other levels ("EXIT TO 6"), fake and moving exits, treasure and secret rooms, invisible-wall and other per-level modifiers, the mugger, permanent power potions, choosing hero colours.

It runs live at https://gauntlet.dataplug-oy.com as a Docker container.
