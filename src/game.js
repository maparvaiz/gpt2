import { createInitialState, setDirection, tick, togglePause } from './snakeLogic.js';

const boardEl = document.getElementById('board');
const scoreEl = document.getElementById('score');
const statusEl = document.getElementById('status');
const restartBtn = document.getElementById('restart');
const pauseBtn = document.getElementById('pause');

let state = createInitialState();
const tickMs = 140;
let timerId;

function draw() {
  const { gridSize, snake, food, score, gameOver, paused } = state;
  boardEl.innerHTML = '';

  const snakeSet = new Set(snake.map((segment) => `${segment.x},${segment.y}`));

  for (let y = 0; y < gridSize; y += 1) {
    for (let x = 0; x < gridSize; x += 1) {
      const cell = document.createElement('div');
      cell.className = 'cell';
      const key = `${x},${y}`;
      if (snakeSet.has(key)) {
        cell.classList.add('snake');
      } else if (food.x === x && food.y === y) {
        cell.classList.add('food');
      }
      boardEl.appendChild(cell);
    }
  }

  scoreEl.textContent = String(score);
  pauseBtn.textContent = paused ? 'Resume' : 'Pause';

  if (gameOver) {
    statusEl.textContent = 'Game over. Press Restart to play again.';
  } else if (paused) {
    statusEl.textContent = 'Paused.';
  } else {
    statusEl.textContent = 'Use arrow keys or WASD to move.';
  }
}

function runTick() {
  state = tick(state);
  draw();
}

function startLoop() {
  clearInterval(timerId);
  timerId = setInterval(runTick, tickMs);
}

function restart() {
  state = createInitialState();
  draw();
}

function handleDirectionInput(direction) {
  state = setDirection(state, direction);
}

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  const directionMap = {
    arrowup: 'up',
    w: 'up',
    arrowdown: 'down',
    s: 'down',
    arrowleft: 'left',
    a: 'left',
    arrowright: 'right',
    d: 'right',
  };

  if (directionMap[key]) {
    event.preventDefault();
    handleDirectionInput(directionMap[key]);
  }
});

for (const button of document.querySelectorAll('[data-dir]')) {
  button.addEventListener('click', () => {
    handleDirectionInput(button.dataset.dir);
  });
}

restartBtn.addEventListener('click', restart);
pauseBtn.addEventListener('click', () => {
  state = togglePause(state);
  draw();
});

startLoop();
draw();
