import React, { useState } from 'react';

const GraphGenerator = () => {
  const [graphData, setGraphData] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateGraph = () => {
    setLoading(true);
    // Simulate graph generation
    setTimeout(() => {
      setGraphData({
        nodes: [
          { id: 1, label: 'Node 1', x: 100, y: 100 },
          { id: 2, label: 'Node 2', x: 200, y: 150 },
          { id: 3, label: 'Node 3', x: 150, y: 250 }
        ],
        edges: [
          { from: 1, to: 2 },
          { from: 2, to: 3 },
          { from: 1, to: 3 }
        ]
      });
      setLoading(false);
    }, 1000);
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h3>Graph Generator (Remote Component)</h3>
      <button 
        onClick={generateGraph} 
        disabled={loading}
        style={{
          padding: '10px 20px',
          backgroundColor: '#007acc',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: loading ? 'not-allowed' : 'pointer'
        }}
      >
        {loading ? 'Generating...' : 'Generate Graph'}
      </button>
      
      {graphData && (
        <div style={{ marginTop: '20px' }}>
          <h4>Generated Graph Data:</h4>
          <pre style={{ 
            backgroundColor: '#f5f5f5', 
            padding: '10px', 
            borderRadius: '4px',
            fontSize: '12px'
          }}>
            {JSON.stringify(graphData, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

export default GraphGenerator;
