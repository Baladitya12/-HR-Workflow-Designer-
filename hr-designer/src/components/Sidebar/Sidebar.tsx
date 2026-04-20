import React from 'react';
import { NodeType } from '../../types/flow';
import { 
  Play, 
  CheckCircle, 
  Settings, 
  FileText, 
  SquareTerminal 
} from 'lucide-react';
import './Sidebar.css';

const nodeBlueprints: { type: NodeType; label: string; icon: React.ReactNode; color: string }[] = [
  { type: 'startNode', label: 'Start Step', icon: <Play size={18} />, color: 'var(--accent-blue)' },
  { type: 'taskNode', label: 'Human Task', icon: <FileText size={18} />, color: 'var(--accent-green)' },
  { type: 'approvalNode', label: 'Approval Step', icon: <CheckCircle size={18} />, color: 'var(--accent-orange)' },
  { type: 'automatedStepNode', label: 'Automated Action', icon: <Settings size={18} />, color: 'var(--accent-purple)' },
  { type: 'endNode', label: 'End Step', icon: <SquareTerminal size={18} />, color: 'var(--accent-red)' },
];

export default function Sidebar() {
  const onDragStart = (event: React.DragEvent, nodeType: NodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Nodes</h2>
        <p>Drag & drop to add</p>
      </div>
      <div className="sidebar-nodes">
        {nodeBlueprints.map((node) => (
          <div
            key={node.type}
            className="sidebar-node-draggable"
            onDragStart={(event) => onDragStart(event, node.type)}
            draggable
          >
            <div className="node-icon" style={{ backgroundColor: node.color }}>
              {node.icon}
            </div>
            <span>{node.label}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}
