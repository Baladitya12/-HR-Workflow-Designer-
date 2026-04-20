import React from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { Settings } from 'lucide-react';
import { AutomatedStepNodeData } from '../../../types/flow';

export default function AutomatedStepNode({ data, selected }: NodeProps<AutomatedStepNodeData>) {
  return (
    <div className={`hr-node auto-node ${selected ? 'selected' : ''}`}>
      <Handle type="target" position={Position.Top} className="custom-handle" />
      <div className="node-header" style={{ backgroundColor: 'var(--accent-purple)' }}>
        <Settings size={16} color="white" />
        <span>Automated</span>
      </div>
      <div className="node-body">
        <strong>{data.title || 'System Action'}</strong>
        {data.actionId && <div className="text-muted text-code">{data.actionId}</div>}
      </div>
      <Handle type="source" position={Position.Bottom} className="custom-handle" />
    </div>
  );
}
