import { Game } from './engine/core/Game.ts';

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <canvas id="gameCanvas"></canvas>
`

// Initialize Game Engine
const game = new Game('gameCanvas');

// Initialize and add systems to game here


// Create components here


// Add entities here


// Start the Game
game.start();
