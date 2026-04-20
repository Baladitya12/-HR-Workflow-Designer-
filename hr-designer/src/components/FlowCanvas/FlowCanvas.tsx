import React, { useCallback, useRef } from 'react';
import {
  ReactFlow,
  Controls,
  Background,
  Panel,
  useReactFlow,
  ReactFlowProvider,
} from '@xyflow/react';
import { v4 as uuidv4 } from 'uuid';
import { useFlowStore } from '../../store/useFlowStore';
import { NodeType, HRNodeData } from '../../types/flow';

import StartNode from './nodes/StartNode';
import TaskNode from './nodes/TaskNode';
import ApprovalNode from './nodes/ApprovalNode';
import AutomatedStepNode from './nodes/AutomatedStepNode';
import EndNode from './nodes/EndNode';

import './nodes/nodes.css';

const nodeTypes = {
  startNode: StartNode,
  taskNode: TaskNode,
  approvalNode: ApprovalNode,
  automatedStepNode: AutomatedStepNode,
  endNode: EndNode,
};

const defaultNodeData: Record<NodeType, HRNodeData> = {
  startNode: { title: 'Onboarding Start', metadata: {} },
  taskNode: { title: 'Collect Legal Docs', description: '', assignee: '', dueDate: '', customFields: {} },
  approvalNode: { title: 'HR Approval', approverRole: 'HRBP', autoApproveThreshold: 0 },
  automatedStepNode: { title: 'Send Welcome Email', actionId: 'send_email', actionParams: {} },
  endNode: { endMessage: 'Onboarding Complete', summaryFlag: true },
};

function FlowCanvasInternal() {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const { screenToFlowPosition } = useReactFlow();
  
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    setSelectedNodeId
  } = useFlowStore();

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow') as NodeType;
      if (!type) {
        return;
      }

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode = {
        id: uuidv4(),
        type,
        position,
        data: { ...defaultNodeData[type] },
      };

      addNode(newNode as any);
    },
    [screenToFlowPosition, addNode]
  );

  const onSelectionChange = useCallback(({ nodes }: { nodes: any[] }) => {
    if (nodes.length > 0) {
      setSelectedNodeId(nodes[0].id);
    } else {
      setSelectedNodeId(null);
    }
  }, [setSelectedNodeId]);

  return (
    <div className="reactflow-wrapper" ref={reactFlowWrapper} style={{ width: '100%', height: '100%' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={() => console.log('Flow Initialized')}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onSelectionChange={onSelectionChange}
        nodeTypes={nodeTypes}
        fitView
      >
        <Background gap={16} color="var(--border-color)" />
        <Controls />
        <Panel position="top-right">
          <div style={{ background: 'var(--bg-panel)', padding: '8px 12px', borderRadius: '6px', fontSize: '12px', border: '1px solid var(--border-color)' }}>
            Nodes: {nodes.length} | Edges: {edges.length}
          </div>
        </Panel>
      </ReactFlow>
    </div>
  );
}

export default function FlowCanvas() {
  return (
    <ReactFlowProvider>
      <FlowCanvasInternal />
    </ReactFlowProvider>
  );
}
