import React, { useState } from 'react';
import { PlayCircle, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { useFlowStore } from '../../store/useFlowStore';
import { flowApi } from '../../services/api';
import './SandboxPanel.css';

export default function SandboxPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  
  const { nodes, edges } = useFlowStore();

  const handleSimulate = async () => {
    setIsOpen(true);
    setLoading(true);
    setLogs([]);
    setErrors([]);

    const result = await flowApi.simulateWorkflow(nodes, edges);
    
    setLogs(result.log);
    setErrors(result.errors || []);
    setLoading(false);
  };

  return (
    <div className="sandbox-container">
      <button onClick={handleSimulate} className="simulate-btn">
        <PlayCircle size={18} />
        Simulate Workflow
      </button>

      {isOpen && (
        <div className="sandbox-modal-overlay">
          <div className="sandbox-modal">
            <div className="sandbox-header">
              <h2>Execution Sandbox</h2>
              <button className="secondary" onClick={() => setIsOpen(false)}>Close</button>
            </div>
            <div className="sandbox-body">
              {loading ? (
                <div className="loading-state">Simulating...</div>
              ) : (
                <>
                  {errors.length > 0 && (
                    <div className="error-box">
                      <ShieldAlert size={16} />
                      <div>
                        <strong>Validation Errors:</strong>
                        <ul>
                          {errors.map((err, i) => (
                            <li key={i}>{err}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  <div className="timeline">
                    {logs.map((log, i) => (
                      <div key={i} className="timeline-item">
                        <CheckCircle2 className="timeline-icon" size={16} />
                        <div className="timeline-content">{log}</div>
                      </div>
                    ))}
                  </div>

                  {logs.length === 0 && errors.length === 0 && !loading && (
                    <div className="text-muted">No execution logs available.</div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
