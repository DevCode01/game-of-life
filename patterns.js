/**
 * Conway's Game of Life — known patterns
 *
 * Seed these patterns on an empty grid to see interesting behavior:
 *
 * GLIDER (moves diagonally):
 *   . . . . .    rows:    mid-1: [mid]
 *   . . x . .            mid:   [mid+1]
 *   . . . x .            mid+1: [mid-1, mid, mid+1]
 *   . x x x .
 *   . . . . .
 *
 * BLINKER (oscillates between H and V):
 *   . . . . .
 *   . . x . .
 *   . . x . .
 *   . . x . .
 *   . . . . .
 *
 * BLOCK (stable):
 *   . . . .
 *   . x x .
 *   . x x .
 *   . . . .
 *
 * BEACON (oscillator, period 2):
 *   x x . .
 *   x . . .
 *   . . . x
 *   . . x x
 */

// Pattern definitions for convenience (unused — meant as reference)
const PATTERNS = {
  glider: [[0, 1], [1, 2], [2, 0], [2, 1], [2, 2]],
  blinker: [[0, 1], [1, 1], [2, 1]],
  block: [[0, 0], [0, 1], [1, 0], [1, 1]],
};
