# Decision Flow Studio

A visual AI decision workflow builder for FlyRank assignment BE-09. Design a graph of YES/NO AI decision nodes, run it, and inspect the path taken.

## What it does

The canvas starts with a customer-triage graph. Each card is an AI decision step with an editable prompt. Drag from the green `Y` port or orange `N` port to another card to define a branch. Nodes can be added, edited, moved, selected, and deleted. `Run workflow` executes from the `start` node, highlights completed/active/skipped states, and writes a log entry for every decision. Workflows persist in local storage and can be exported/imported as JSON.

## Backend and data flow in plain English

The backend is the server-side part of the app. It receives the graph from the browser, runs decisions where a visitor cannot tamper with the execution order, calls the OpenAI SDK when `OPENAI_API_KEY` is configured, and sends the result back as a normalized `YES` or `NO`. The browser starts by sending nodes and edges to `POST /api/execute`. The server finds the current node, asks the model (or the free demo fallback) the node prompt, follows the matching YES or NO edge, records timing and decision logs, and repeats until there is no next edge. The browser then maps those returned states and logs onto the graph.

The endpoint is designed as an Inngest-compatible function boundary: it is an idempotent JSON event-style execution endpoint with a single workflow run, ordered node traversal, and serializable result. On an Inngest deployment, the same runner can be moved into an Inngest function and triggered by an event without changing the graph contract.

## Free-tier behavior

The project runs with Vite and Express. It does not require a paid API key for the demo: if no OpenAI key is present, the server uses a deterministic keyword fallback so the workflow is still genuinely executable. To use OpenAI, set `OPENAI_API_KEY` and optionally `OPENAI_MODEL` in the server environment. No key is sent to the browser.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`. The API server listens on port 3000 and Vite proxies the browser request during development through the same app setup. For a production check, run `npm run build && npm start`.

## Deliverables mapped to the brief

The app includes React Flow graph editing, editable prompt nodes, explicit YES/NO edges, local graph persistence, JSON import/export, a working execution endpoint, model response normalization, active/completed/skipped/failed state handling, execution logs, retry-ready error handling, and responsive UI states. The repository contains the setup and architecture notes needed to run or extend the project.
