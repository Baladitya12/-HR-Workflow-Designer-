import { create } from 'zustand';
import {
  Connection,
  EdgeChange,
  NodeChange,
  addEdge,
  OnNodesChange,
  OnEdgesChange,
  OnConnect,
  applyNodeChanges,
  applyEdgeChanges,
} from '@xyflow/react';
import { HRNode, HREdge, HRNodeData } from '../types/flow';

interface FlowState {
  nodes: HRNode[];
  edges: HREdge[];
  selectedNodeId: string | null;
  onNodesChange: OnNodesChange<HRNode>;
  onEdgesChange: OnEdgesChange<HREdge>;
  onConnect: OnConnect;
  setNodes: (nodes: HRNode[]) => void;
  setEdges: (edges: HREdge[]) => void;
  addNode: (node: HRNode) => void;
  updateNodeData: (id: string, data: Partial<HRNodeData>) => void;
  setSelectedNodeId: (id: string | null) => void;
  deleteNode: (id: string) => void;
}

export const useFlowStore = create<FlowState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,

  onNodesChange: (changes: NodeChange[]) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes) as HRNode[],
    });
  },

  onEdgesChange: (changes: EdgeChange[]) => {
    set({
      edges: applyEdgeChanges(changes, get().edges) as HREdge[],
    });
  },

  onConnect: (connection: Connection) => {
    set({
      edges: addEdge(connection, get().edges) as HREdge[],
    });
  },

  setNodes: (nodes: HRNode[]) => set({ nodes }),
  setEdges: (edges: HREdge[]) => set({ edges }),

  addNode: (node: HRNode) => {
    set({ nodes: [...get().nodes, node] });
  },

  updateNodeData: (id: string, data: Partial<HRNodeData>) => {
    set({
      nodes: get().nodes.map((node) => {
        if (node.id === id) {
          return { ...node, data: { ...node.data, ...data } };
        }
        return node;
      }),
    });
  },

  setSelectedNodeId: (id: string | null) => {
    set({ selectedNodeId: id });
  },

  deleteNode: (id: string) => {
    set({
      nodes: get().nodes.filter(n => n.id !== id),
      edges: get().edges.filter(e => e.source !== id && e.target !== id),
      selectedNodeId: get().selectedNodeId === id ? null : get().selectedNodeId
    });
  }
}));
