import React from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { SquareTerminal } from 'lucide-react';
import { EndNodeData } from '../../../types/flow';

export default function EndNode({ data, selected }: NodeProps<EndNodeData>) {
  return (
    <div className={`hr-node end-node ${selected ? 'selected' : ''}`}>
      <Handle type="target" position={Position.Top} className="custom-handle" />
      <div className="node-header" style={{ backgroundColor: 'var(--accent-red)' }}>
        <SquareTerminal size={16} color="white" />
        <span>End</span>
      </div>
      <div className="node-body">
        <strong>{data.endMessage || 'Workflow Completed'}</strong>
      </div>
    </div>
  );
}
