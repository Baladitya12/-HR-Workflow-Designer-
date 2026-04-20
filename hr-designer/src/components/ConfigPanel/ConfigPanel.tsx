import React, { useEffect, useState } from 'react';
import { useFlowStore } from '../../store/useFlowStore';
import { HRNode, AutomationAction } from '../../types/flow';
import { flowApi } from '../../services/api';
import './ConfigPanel.css';

export default function ConfigPanel() {
  const { nodes, selectedNodeId, updateNodeData, deleteNode } = useFlowStore();
  const [automations, setAutomations] = useState<AutomationAction[]>([]);
  
  const selectedNode = nodes.find(n => n.id === selectedNodeId) as HRNode | undefined;

  useEffect(() => {
    if (selectedNode?.type === 'automatedStepNode') {
      flowApi.getAutomations().then(setAutomations);
    }
  }, [selectedNode?.type]);

  if (!selectedNode) {
    return (
      <aside className="config-panel empty">
        <p>Select a node to configure</p>
      </aside>
    );
  }

  const { id, type, data } = selectedNode;

  const handleChange = (key: string, value: any) => {
    updateNodeData(id, { [key]: value } as any);
  };

  return (
    <aside className="config-panel">
      <div className="config-header">
        <h2>Configure Node</h2>
        <span className="node-badge" data-type={type}>{type.replace('Node', '')}</span>
      </div>

      <div className="config-body">
        {/* START NODE */}
        {type === 'startNode' && (
          <>
            <div className="form-group">
              <label>Title <span className="req">*</span></label>
              <input 
                type="text" 
                value={(data as any).title || ''} 
                onChange={e => handleChange('title', e.target.value)} 
              />
            </div>
            {/* Minimal support for KV metadata in prototype */}
            <div className="form-group">
              <label>Metadata (JSON)</label>
              <textarea 
                rows={3} 
                value={JSON.stringify((data as any).metadata || {}, null, 2)}
                onChange={e => {
                  try {
                    handleChange('metadata', JSON.parse(e.target.value));
                  } catch(err) { /* ignore invalid JSON while typing */ }
                }}
                placeholder='{"key": "value"}'
              />
            </div>
          </>
        )}

        {/* TASK NODE */}
        {type === 'taskNode' && (
          <>
            <div className="form-group">
              <label>Title <span className="req">*</span></label>
              <input 
                type="text" 
                value={(data as any).title || ''} 
                onChange={e => handleChange('title', e.target.value)} 
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea 
                rows={3}
                value={(data as any).description || ''} 
                onChange={e => handleChange('description', e.target.value)} 
              />
            </div>
            <div className="form-group">
              <label>Assignee</label>
              <input 
                type="text" 
                value={(data as any).assignee || ''} 
                onChange={e => handleChange('assignee', e.target.value)} 
                placeholder="e.g. John Doe, or Role"
              />
            </div>
            <div className="form-group">
              <label>Due Date</label>
              <input 
                type="date" 
                value={(data as any).dueDate || ''} 
                onChange={e => handleChange('dueDate', e.target.value)} 
              />
            </div>
          </>
        )}

        {/* APPROVAL NODE */}
        {type === 'approvalNode' && (
          <>
            <div className="form-group">
              <label>Title <span className="req">*</span></label>
              <input 
                type="text" 
                value={(data as any).title || ''} 
                onChange={e => handleChange('title', e.target.value)} 
              />
            </div>
            <div className="form-group">
              <label>Approver Role</label>
              <select 
                value={(data as any).approverRole || ''} 
                onChange={e => handleChange('approverRole', e.target.value)}
              >
                <option value="">Select a role...</option>
                <option value="Manager">Manager</option>
                <option value="Director">Director</option>
                <option value="HRBP">HRBP</option>
              </select>
            </div>
            <div className="form-group">
              <label>Auto-approve if amount {"<="}</label>
              <input 
                type="number" 
                value={(data as any).autoApproveThreshold || 0} 
                onChange={e => handleChange('autoApproveThreshold', parseFloat(e.target.value))} 
              />
            </div>
          </>
        )}

        {/* AUTOMATED STEP NODE */}
        {type === 'automatedStepNode' && (
          <>
            <div className="form-group">
              <label>Title <span className="req">*</span></label>
              <input 
                type="text" 
                value={(data as any).title || ''} 
                onChange={e => handleChange('title', e.target.value)} 
              />
            </div>
            <div className="form-group">
              <label>Action</label>
              <select 
                value={(data as any).actionId || ''} 
                onChange={e => handleChange('actionId', e.target.value)}
              >
                <option value="">Select mock action...</option>
                {automations.map(a => (
                  <option key={a.id} value={a.id}>{a.label}</option>
                ))}
              </select>
            </div>
          </>
        )}

        {/* END NODE */}
        {type === 'endNode' && (
          <>
            <div className="form-group">
              <label>End Message</label>
              <input 
                type="text" 
                value={(data as any).endMessage || ''} 
                onChange={e => handleChange('endMessage', e.target.value)} 
              />
            </div>
            <div className="form-group checkbox-group">
              <input 
                type="checkbox" 
                id="summaryFlag"
                checked={(data as any).summaryFlag || false} 
                onChange={e => handleChange('summaryFlag', e.target.checked)} 
              />
              <label htmlFor="summaryFlag" style={{marginTop: 0, marginLeft: '8px'}}>Generate Summary Report</label>
            </div>
          </>
        )}
      </div>

      <div className="config-footer">
        <button className="delete-btn" onClick={() => deleteNode(id)}>Delete Node</button>
      </div>
    </aside>
  );
}
