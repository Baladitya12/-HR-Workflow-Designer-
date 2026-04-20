import { Node, Edge } from '@xyflow/react';

export type NodeType = 'startNode' | 'taskNode' | 'approvalNode' | 'automatedStepNode' | 'endNode';

export interface StartNodeData extends Record<string, unknown> {
  title: string;
  metadata: Record<string, string>;
}

export interface TaskNodeData extends Record<string, unknown> {
  title: string;
  description: string;
  assignee: string;
  dueDate: string;
  customFields: Record<string, string>;
}

export interface ApprovalNodeData extends Record<string, unknown> {
  title: string;
  approverRole: string;
  autoApproveThreshold: number;
}

export interface AutomatedStepNodeData extends Record<string, unknown> {
  title: string;
  actionId: string;
  actionParams: Record<string, string>;
}

export interface EndNodeData extends Record<string, unknown> {
  endMessage: string;
  summaryFlag: boolean;
}

export type HRNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedStepNodeData
  | EndNodeData;

export type HRNode =
  | Node<StartNodeData, 'startNode'>
  | Node<TaskNodeData, 'taskNode'>
  | Node<ApprovalNodeData, 'approvalNode'>
  | Node<AutomatedStepNodeData, 'automatedStepNode'>
  | Node<EndNodeData, 'endNode'>;

export type HREdge = Edge;

export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

export interface SimulateResponse {
  success: boolean;
  log: string[];
  errors: string[];
}
