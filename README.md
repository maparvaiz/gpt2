# Snake

A minimal classic Snake game implemented with plain HTML, CSS, and JavaScript.

## Run locally

```bash
python3 -m http.server 4173
```

Then open:

- `http://localhost:4173/index.html`

## Run tests

```bash
node tests/snakeLogic.test.js
```

## Manual verification checklist

- Move snake with Arrow keys and WASD.
- Click on-screen direction buttons and confirm movement updates.
- Confirm score increases when food is eaten and snake grows by one.
- Confirm game over occurs when hitting wall or snake body.
- Use Pause/Resume and verify movement halts/resumes.
- Use Restart and verify game resets score and snake position.
