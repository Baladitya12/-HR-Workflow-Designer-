import React from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { CheckCircle } from 'lucide-react';
import { ApprovalNodeData } from '../../../types/flow';

export default function ApprovalNode({ data, selected }: NodeProps<ApprovalNodeData>) {
  return (
    <div className={`hr-node approval-node ${selected ? 'selected' : ''}`}>
      <Handle type="target" position={Position.Top} className="custom-handle" />
      <div className="node-header" style={{ backgroundColor: 'var(--accent-orange)' }}>
        <CheckCircle size={16} color="white" />
        <span>Approval</span>
      </div>
      <div className="node-body">
        <strong>{data.title || 'Pending Approval'}</strong>
        {data.approverRole && <div className="text-muted">{data.approverRole}</div>}
      </div>
      <Handle type="source" position={Position.Bottom} className="custom-handle" />
    </div>
  );
}
