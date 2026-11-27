# Decision Flow Studio — Plan

## Implementation
Build a Vite React application with a React Flow-compatible graph editor and a small Express server. The browser owns graph editing and local persistence; `/api/execute` accepts a serialized graph and runs decisions in order, returning normalized YES/NO outcomes, path traversal, timings, and logs. The server calls OpenAI when `OPENAI_API_KEY` exists and otherwise uses a deterministic keyword heuristic so the public demo remains usable on a free tier. The endpoint is shaped as an Inngest-compatible function boundary and documented for replacing the runner with a hosted Inngest function.

## Design
- **Style candidates:** terminal-workbench (0.07), editorial systems map (0.06), quiet enterprise canvas (0.08).
- **Chosen movement:** terminal-workbench meets editorial systems map.
- **Core principles:** high signal, visible state, restrained contrast, purposeful motion.
- **Color philosophy:** ink navy and warm paper create a calm systems surface; mint marks healthy execution and amber marks attention.
- **Layout paradigm:** a wide command rail above an asymmetric two-column workspace: canvas first, observability panel second.
- **Signature elements:** lime run signal, numbered node badges, thin blueprint grid.
- **Interaction:** every action explains itself through status text, logs, and reversible local state.
- **Animation:** short ease-out node status transitions and a pulsing run indicator; no decorative motion.
- **Typography:** Space Grotesk for headings, IBM Plex Mono for labels and execution data.
- **Brand essence:** a small decision system you can inspect, run, and trust. Precise, calm, transparent.
- **Voice:** direct and technical. Example: “Run the graph, not the guess.” / “Every branch leaves evidence.”

## Structure
- `src/main.jsx`: app shell, graph state, execution state, import/export, local persistence.
- `src/styles.css`: responsive visual system and canvas styling.
- `server.mjs`: Express health endpoint and Inngest-compatible execution endpoint.
- `public/manus-routes.json`: route manifest.
- `README.md`: setup, backend/data flow, free-tier notes, and test instructions.
