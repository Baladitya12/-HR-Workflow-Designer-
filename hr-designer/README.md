# HR Workflow Designer - Candidate Submission

## Built With
- **Vite + React + TypeScript**
- **@xyflow/react**: Core library for the node canvas, grid background, and edge rendering.
- **Zustand**: Clean, atomic state management overriding React Flow's localized state.
- **Lucide-react**: Lightweight SVG icons matching modern UI.
- **Pure CSS**: Modular variables-based CSS without bringing in heavier tailwind build pipelines, ensuring precise custom design as per the evaluation constraints.

## Architecture & Design Decisions

### 1. State Management (Zustand over Context)
Instead of lifting state through deep standard React Contexts which might trigger wasteful re-renders on the canvas, I used `zustand` (`src/store/useFlowStore.ts`). It handles React Flow's `onNodesChange` and edge connections while maintaining the single source of truth for node positions and `data` properties.

### 2. Mock API Layer
I designed `src/services/api.ts` to strictly emulate an async backend simulating network delay (`setTimeout`).
- `getAutomations()`: Fetches the list for the dynamic dropdown.
- `simulateWorkflow(nodes, edges)`: Offloads graph traversal logic from the component completely to the "backend", validating constraints (Start/End nodes, Cycles) and tracking the state progression log.

### 3. Component Decomposition
I specifically isolated:
- `FlowCanvas`: Strictly orchestrates Drag-over events and handles rendering.
- `CustomNodes/*`: Individual presentational components keeping node-specific logic entirely decoupled.
- `ConfigPanel`: Determines dynamically which form fields to render based on `node.type` acting as a controlled React component that dispatches `updateNodeData`.

### 4. Graph Validation & Edge Connections
- Auto-validation prevents submitting the simulation if there are cycles or structural flaws.
- Missing an end node dead-end triggers a specific validation error in the Sandbox timeline rather than crashing the browser.

## What I would add with more time
1. **Interactive Simulation Mode**: Instead of returning a full log sequence, the sandbox would literally traverse the React Flow visual graph, highlighting the "Active" node with a pulsating border in real time.
2. **More Complex Edges**: Implementation of `<CustomEdge>` to render labels on branching logic (e.g. Approved vs Rejected paths from an `ApprovalNode`).
3. **Undo/Redo Stack**: Integrating `zundo` (Zustand middleware for undo/redo) to gracefully handle infinite traversal history.
4. **Local Storage Persistence**: Serializing the `nodes` and `edges` arrays to `localStorage` to resume graph sessions.

## Execution
1. Ensure Node.js is installed
2. Run `npm install`
3. Run `npm run dev`
