/**
 * Conway's Game of Life
 * A cellular automaton simulation
 */

class GameOfLife {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');

    this.gridSize = 40;
    this.cellSize = 0;
    this.grid = [];
    this.running = false;
    this.generation = 0;
    this.timer = null;
    this.speed = 500; // ms per generation
    this.mouseDown = false;
    this.paintMode = null; // true = set alive, false = set dead

    this.initGrid();
    this.bindEvents();
    this.render();
  }

  initGrid() {
    this.grid = [];
    for (let y = 0; y < this.gridSize; y++) {
      this.grid[y] = [];
      for (let x = 0; x < this.gridSize; x++) {
        this.grid[y][x] = 0;
      }
    }
    this.generation = 0;
    this.updateInfo();
  }

  resize() {
    const wrapper = this.canvas.parentElement;
    const maxWidth = Math.min(wrapper.clientWidth, 600);
    this.cellSize = Math.floor(maxWidth / this.gridSize);
    const size = this.cellSize * this.gridSize;
    this.canvas.width = size;
    this.canvas.height = size;
  }

  render() {
    this.resize();
    const ctx = this.ctx;
    const size = this.cellSize;

    // Background
    ctx.fillStyle = '#0d1117';
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Grid lines
    ctx.strokeStyle = '#21262d';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= this.gridSize; i++) {
      ctx.beginPath();
      ctx.moveTo(i * size, 0);
      ctx.lineTo(i * size, this.canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * size);
      ctx.lineTo(this.canvas.width, i * size);
      ctx.stroke();
    }

    // Cells
    for (let y = 0; y < this.gridSize; y++) {
      for (let x = 0; x < this.gridSize; x++) {
        if (this.grid[y][x]) {
          ctx.fillStyle = '#58a6ff';
          ctx.fillRect(x * size + 1, y * size + 1, size - 2, size - 2);
        }
      }
    }

    this.updateInfo();
  }

  getCellFromEvent(e) {
    const rect = this.canvas.getBoundingClientRect();
    const scaleX = this.canvas.width / rect.width;
    const scaleY = this.canvas.height / rect.height;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const mx = (clientX - rect.left) * scaleX;
    const my = (clientY - rect.top) * scaleY;
    const x = Math.floor(mx / this.cellSize);
    const y = Math.floor(my / this.cellSize);
    if (x >= 0 && x < this.gridSize && y >= 0 && y < this.gridSize) {
      return { x, y };
    }
    return null;
  }

  toggleCell(x, y) {
    this.grid[y][x] = this.grid[y][x] ? 0 : 1;
    this.render();
  }

  setCell(x, y, value) {
    this.grid[y][x] = value;
  }

  countNeighbors(x, y) {
    let count = 0;
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (dx === 0 && dy === 0) continue;
        const nx = (x + dx + this.gridSize) % this.gridSize;
        const ny = (y + dy + this.gridSize) % this.gridSize;
        count += this.grid[ny][nx];
      }
    }
    return count;
  }

  step() {
    const next = [];
    for (let y = 0; y < this.gridSize; y++) {
      next[y] = [];
      for (let x = 0; x < this.gridSize; x++) {
        const neighbors = this.countNeighbors(x, y);
        if (this.grid[y][x] === 1) {
          next[y][x] = (neighbors === 2 || neighbors === 3) ? 1 : 0;
        } else {
          next[y][x] = (neighbors === 3) ? 1 : 0;
        }
      }
    }
    this.grid = next;
    this.generation++;
    this.render();
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.timer = setInterval(() => this.step(), this.speed);
  }

  stop() {
    this.running = false;
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  togglePlay() {
    if (this.running) {
      this.stop();
    } else {
      this.start();
    }
  }

  randomize(density = 0.3) {
    for (let y = 0; y < this.gridSize; y++) {
      for (let x = 0; x < this.gridSize; x++) {
        this.grid[y][x] = Math.random() < density ? 1 : 0;
      }
    }
    this.generation = 0;
    this.render();
  }

  clear() {
    this.stop();
    this.initGrid();
    this.render();
  }

  setSpeed(speed) {
    this.speed = speed;
    if (this.running) {
      this.stop();
      this.start();
    }
  }

  updateInfo() {
    const population = this.grid.flat().reduce((a, b) => a + b, 0);
    document.getElementById('genCounter').textContent = this.generation;
    document.getElementById('popCounter').textContent = population;
  }

  bindEvents() {
    // Mouse events for drawing
    this.canvas.addEventListener('mousedown', (e) => {
      const cell = this.getCellFromEvent(e);
      if (!cell) return;
      this.mouseDown = true;
      this.paintMode = this.grid[cell.y][cell.x] === 0;
      this.toggleCell(cell.x, cell.y);
    });

    this.canvas.addEventListener('mousemove', (e) => {
      if (!this.mouseDown) return;
      const cell = this.getCellFromEvent(e);
      if (!cell) return;
      if (this.paintMode && this.grid[cell.y][cell.x] === 0) {
        this.setCell(cell.x, cell.y, 1);
        this.render();
      } else if (!this.paintMode && this.grid[cell.y][cell.x] === 1) {
        this.setCell(cell.x, cell.y, 0);
        this.render();
      }
    });

    document.addEventListener('mouseup', () => {
      this.mouseDown = false;
    });

    // Touch events for mobile
    this.canvas.addEventListener('touchstart', (e) => {
      e.preventDefault();
      const cell = this.getCellFromEvent(e);
      if (!cell) return;
      this.mouseDown = true;
      this.paintMode = this.grid[cell.y][cell.x] === 0;
      this.toggleCell(cell.x, cell.y);
    }, { passive: false });

    this.canvas.addEventListener('touchmove', (e) => {
      e.preventDefault();
      if (!this.mouseDown) return;
      const cell = this.getCellFromEvent(e);
      if (!cell) return;
      if (this.paintMode && this.grid[cell.y][cell.x] === 0) {
        this.setCell(cell.x, cell.y, 1);
        this.render();
      } else if (!this.paintMode && this.grid[cell.y][cell.x] === 1) {
        this.setCell(cell.x, cell.y, 0);
        this.render();
      }
    }, { passive: false });

    this.canvas.addEventListener('touchend', () => {
      this.mouseDown = false;
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === ' ') {
        e.preventDefault();
        this.togglePlay();
        updatePlayButton(this.running);
      }
    });

    // UI Controls
    document.getElementById('playBtn').addEventListener('click', () => {
      this.togglePlay();
      updatePlayButton(this.running);
    });

    document.getElementById('stepBtn').addEventListener('click', () => {
      if (this.running) return;
      this.step();
    });

    document.getElementById('clearBtn').addEventListener('click', () => {
      this.clear();
      updatePlayButton(false);
    });

    document.getElementById('randomBtn').addEventListener('click', () => {
      this.stop();
      this.randomize();
      updatePlayButton(false);
    });

    document.getElementById('speedSlider').addEventListener('input', (e) => {
      const val = parseInt(e.target.value);
      const ms = Math.round(1000 / val);
      document.getElementById('speedLabel').textContent = `${ms}ms`;
      this.setSpeed(ms);
    });

    document.getElementById('gridSize').addEventListener('change', (e) => {
      this.stop();
      this.gridSize = parseInt(e.target.value);
      this.initGrid();
      this.render();
      updatePlayButton(false);
    });
  }
}

function updatePlayButton(running) {
  const btn = document.getElementById('playBtn');
  btn.textContent = running ? '⏸ Pause' : '▶ Play';
  btn.classList.toggle('active', running);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('gridCanvas');
  const game = new GameOfLife(canvas);
  // Seed a glider for a nice starting pattern
  const mid = Math.floor(game.gridSize / 2);
  game.grid[mid - 1][mid] = 1;
  game.grid[mid][mid + 1] = 1;
  game.grid[mid + 1][mid - 1] = 1;
  game.grid[mid + 1][mid] = 1;
  game.grid[mid + 1][mid + 1] = 1;
  game.render();
});
