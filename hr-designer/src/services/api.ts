import { AutomationAction, HRNode, HREdge, SimulateResponse } from '../types/flow';

// Mock DB for automations
const mockAutomations: AutomationAction[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject', 'body'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['templateId', 'recipientId'] },
  { id: 'sync_payroll', label: 'Sync to Payroll System', params: ['employeeId', 'salary'] },
  { id: 'slack_msg', label: 'Send Slack Message', params: ['channel', 'message'] }
];

export const flowApi = {
  getAutomations: async (): Promise<AutomationAction[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockAutomations), 300); // Simulate network delay
    });
  },

  simulateWorkflow: async (nodes: HRNode[], edges: HREdge[]): Promise<SimulateResponse> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const log: string[] = [];
        const errors: string[] = [];

        // Basic validation
        const startNodes = nodes.filter(n => n.type === 'startNode');
        if (startNodes.length === 0) {
          errors.push('Workflow missing a Start Node.');
        } else if (startNodes.length > 1) {
          errors.push('Workflow has multiple Start Nodes. Only one is allowed.');
        }

        const endNodes = nodes.filter(n => n.type === 'endNode');
        if (endNodes.length === 0) {
          errors.push('Workflow missing an End Node.');
        }

        if (errors.length > 0) {
          return resolve({ success: false, log, errors });
        }

        // Trace path from start
        let currentNode = startNodes[0];
        const visited = new Set<string>();

        while (currentNode) {
          if (visited.has(currentNode.id)) {
            errors.push(`Cycle detected at node: ${currentNode.data.title || currentNode.id}`);
            return resolve({ success: false, log, errors });
          }
          visited.add(currentNode.id);
          
          let title = (currentNode.data as any).title;
          if (currentNode.type === 'startNode') title = title || 'Start';
          if (currentNode.type === 'endNode') title = title || 'End';

          log.push(`Executing [${currentNode.type}]: ${title}`);

          if (currentNode.type === 'endNode') {
            log.push('Workflow completed successfully.');
            break; // Finished
          }

          // Find next node
          const outboundEdges = edges.filter(e => e.source === currentNode?.id);
          if (outboundEdges.length === 0) {
            errors.push('Workflow reached a dead end without an End Node.');
            return resolve({ success: false, log, errors });
          }
          if (outboundEdges.length > 1) {
             // For this prototype, we'll pick the first branch for simulation
             log.push(`Notice: Multiple outgoing paths found. Taking branch to ${outboundEdges[0].target}`);
          }
          
          currentNode = nodes.find(n => n.id === outboundEdges[0].target) as HRNode;
        }

        resolve({ success: true, log, errors });
      }, 800);
    });
  }
};
