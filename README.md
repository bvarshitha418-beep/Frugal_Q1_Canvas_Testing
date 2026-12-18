# Q1 — Canvas State and Async Catalog/Cart Testing

## What this demo covers
- A catalog that renders after an asynchronous product request.
- A separate cart area that updates when products are added.
- A canvas status panel that clears and redraws instead of accumulating stale drawings.
- Stable selectors (`data-testid`, roles, and IDs) for browser automation.
- Playwright checks for asynchronous loading, cart updates, and canvas presence.

## Requirements
- Node.js 18 or newer
- npm
- VS Code (recommended)

## Run the demo
1. Extract this ZIP.
2. Open this folder in VS Code.
3. Open Terminal in VS Code.
4. Run:

   ```bash
   npm install
   npm run start
   ```

5. Open the local URL printed in the terminal (normally `http://127.0.0.1:5173`).

## Run automated tests
In a second terminal, run:

```bash
npx playwright install chromium
npm test
```

For a visible browser during the test:

```bash
npm run test:headed
```

## Important note
This is a self-contained demonstration starter based on the Q1 brief available in the chat. If the assessment PDF contains additional exact requirements, selectors, scripts, or expected outputs, compare this folder against the PDF before submission.

## Workflow video
Record your own screen while you:
1. Open the project in VS Code.
2. Run `npm install` and `npm run start`.
3. Show the catalog loading and add two items to the cart.
4. Run `npm test` and show the passing test output.
5. Stop recording and save the video in this Q1 folder.

Do not submit a placeholder or unrelated video as proof of execution.