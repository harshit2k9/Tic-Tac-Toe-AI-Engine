# Tic-Tac-Toe AI Engine

A browser-based Tic-Tac-Toe game with a human player and a minimax-based computer opponent. The project uses p5.js for canvas rendering and input.

## Run locally

1. Clone this repository.
2. Open `index.html` in a browser, or serve the directory with a local static server.
3. Play as **O**; the computer plays **X**.

p5.js is loaded from a public CDN, so the page needs network access unless the library is hosted locally.

## How the AI works

- `minimax.js` evaluates possible future board states recursively.
- The AI explores available moves and chooses the move with the best minimax score.
- `sketch.js` owns the board, turn handling, winner detection, and p5.js rendering.

The current score table rewards an X win, penalizes an O win, and treats a tie as neutral. This is a small deterministic game-tree search, not a trained machine-learning model.

## Known limitations

The original implementation is a compact demo: it has no automated test suite, difficulty levels, move history, or accessibility-focused non-canvas controls. The minimax logic assumes the global board and player symbols defined in `sketch.js`.

## Development

When modifying turn handling, test human wins, AI wins, ties, clicks outside the board, and restarting after every terminal outcome.
