import React from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { FileText } from 'lucide-react';
import { TaskNodeData } from '../../../types/flow';

export default function TaskNode({ data, selected }: NodeProps<TaskNodeData>) {
  return (
    <div className={`hr-node task-node ${selected ? 'selected' : ''}`}>
      <Handle type="target" position={Position.Top} className="custom-handle" />
      <div className="node-header" style={{ backgroundColor: 'var(--accent-green)' }}>
        <FileText size={16} color="white" />
        <span>Task</span>
      </div>
      <div className="node-body">
        <strong>{data.title || 'New Task'}</strong>
        {data.assignee && <div className="text-muted">To: {data.assignee}</div>}
      </div>
      <Handle type="source" position={Position.Bottom} className="custom-handle" />
    </div>
  );
}
