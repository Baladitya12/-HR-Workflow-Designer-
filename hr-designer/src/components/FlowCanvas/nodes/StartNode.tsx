import React from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { Play } from 'lucide-react';
import { HRNodeData } from '../../../types/flow';

export default function StartNode({ data, selected }: NodeProps<HRNodeData>) {
  return (
    <div className={`hr-node start-node ${selected ? 'selected' : ''}`}>
      <div className="node-header" style={{ backgroundColor: 'var(--accent-blue)' }}>
        <Play size={16} color="white" />
        <span>Start</span>
      </div>
      <div className="node-body">
        <strong>{data.title || 'Untitled Start'}</strong>
      </div>
      <Handle type="source" position={Position.Bottom} className="custom-handle" />
    </div>
  );
}
