# Game of Life

Conway's Game of Life — an interactive cellular automaton simulation built with vanilla HTML, CSS, and JavaScript.

> *"The Game of Life is not a game in the traditional sense. There are no players, no winning, and no losing. Once the pieces are placed, they follow simple rules that can lead to astonishingly complex and beautiful patterns."*

## Features

- **Interactive grid** — click cells to toggle them alive or dead, drag to draw
- **Simulation controls** — play, pause, step through generations
- **Random fill** — instantly populate the board with a random configuration
- **Speed control** — adjust simulation speed from 100ms to 1000ms per generation
- **Adjustable grid** — switch between 20×20 up to 60×60 boards
- **Generation & population counters** — track your simulation's state
- **Keyboard shortcut** — press `Space` to play/pause
- **Torus topology** — cells wrap around edges for continuous patterns
- **Touch support** — works on mobile devices and tablets
- **Dark theme** — easy on the eyes

## How It Works

The simulation follows four simple rules applied simultaneously to every cell:

1. **Underpopulation** — a live cell with fewer than 2 live neighbors dies
2. **Survival** — a live cell with 2 or 3 live neighbors lives on
3. **Overpopulation** — a live cell with more than 3 live neighbors dies
4. **Reproduction** — a dead cell with exactly 3 live neighbors becomes alive

## Getting Started

### Prerequisites

Nothing! Just a modern web browser.

### Running

Open `index.html` in any browser:

```bash
open index.html
# or
xdg-open index.html
# or double-click the file
```

### Usage

| Action | How |
|--------|------|
| Toggle cell | Click or tap on a cell |
| Draw cells | Click and drag (or touch and drag) across the grid |
| Start/Stop | Click **Play** / **Pause** or press `Space` |
| Step one gen | Click **Step** |
| Clear board | Click **Clear** |
| Random fill | Click **Random** |
| Adjust speed | Drag the **Speed** slider |
| Change grid | Select a size from the **Grid** dropdown |

## Notable Patterns to Try

- **Glider** — a pattern that moves diagonally across the grid (seeded by default)
- **Blinker** — a 3-cell line that oscillates between horizontal and vertical
- **Block** — a 2×2 square, completely stable
- **Gosper Glider Gun** — shoots a stream of gliders (try a large grid and place it manually!)

## Tech Stack

- HTML5 Canvas
- CSS3 (custom properties, flexbox)
- Vanilla JavaScript (ES6+)

No frameworks, no libraries, no dependencies.

## License

MIT
