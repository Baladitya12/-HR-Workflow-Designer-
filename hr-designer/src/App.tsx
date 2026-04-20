import React from 'react';
import FlowCanvas from './components/FlowCanvas/FlowCanvas';
import Sidebar from './components/Sidebar/Sidebar';
import ConfigPanel from './components/ConfigPanel/ConfigPanel';
import SandboxPanel from './components/Sandbox/SandboxPanel';
import '@xyflow/react/dist/style.css';

function App() {
  return (
    <div className="app-layout">
      <header className="app-header">
        <h1>HR Workflow Designer</h1>
        <div className="header-actions">
          <SandboxPanel />
        </div>
      </header>
      
      <div className="app-storefront">
        <Sidebar />
        <main className="canvas-container">
          <FlowCanvas />
        </main>
        <ConfigPanel />
      </div>
    </div>
  );
}

export default App;
