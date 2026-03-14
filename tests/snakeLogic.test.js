import assert from 'node:assert/strict';
import { createInitialState, setDirection, spawnFood, tick } from '../src/snakeLogic.js';

function run(name, testFn) {
  try {
    testFn();
    console.log(`✓ ${name}`);
  } catch (error) {
    console.error(`✗ ${name}`);
    throw error;
  }
}

run('snake moves one cell in active direction', () => {
  const state = createInitialState(() => 0);
  const next = tick(state, () => 0);
  assert.deepEqual(next.snake[0], { x: 9, y: 8 });
  assert.equal(next.score, 0);
});

run('snake grows and scores when eating food', () => {
  const state = {
    ...createInitialState(() => 0),
    food: { x: 9, y: 8 },
  };
  const next = tick(state, () => 0);
  assert.equal(next.snake.length, state.snake.length + 1);
  assert.equal(next.score, 1);
});

run('wall collision sets game over', () => {
  const state = {
    ...createInitialState(() => 0),
    snake: [{ x: 15, y: 0 }],
    direction: 'right',
    pendingDirection: 'right',
    food: { x: 0, y: 0 },
  };
  const next = tick(state, () => 0);
  assert.equal(next.gameOver, true);
});

run('self collision sets game over', () => {
  const state = {
    ...createInitialState(() => 0),
    snake: [
      { x: 2, y: 2 },
      { x: 3, y: 2 },
      { x: 3, y: 3 },
      { x: 2, y: 3 },
    ],
    direction: 'right',
    pendingDirection: 'right',
    food: { x: 0, y: 0 },
  };
  const next = tick(state, () => 0);
  assert.equal(next.gameOver, true);
});

run('cannot reverse direction instantly', () => {
  const state = createInitialState(() => 0);
  const next = setDirection(state, 'left');
  assert.equal(next.pendingDirection, 'right');
});

run('spawnFood chooses only free cells', () => {
  const snake = [
    { x: 0, y: 0 },
    { x: 1, y: 0 },
  ];
  const food = spawnFood(snake, 2, () => 0);
  assert.deepEqual(food, { x: 0, y: 1 });
});

console.log('All snake logic tests passed.');
