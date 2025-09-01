import { importShared } from './__federation_fn_import-CCHMU_16.js';
import { j as jsxRuntimeExports } from './jsx-runtime-XI9uIe3W.js';

const React = await importShared('react');
const {useState} = React;

const GraphGenerator = () => {
  const [graphData, setGraphData] = useState(null);
  const [loading, setLoading] = useState(false);
  const generateGraph = () => {
    setLoading(true);
    setTimeout(() => {
      setGraphData({
        nodes: [
          { id: 1, label: "Node 1", x: 100, y: 100 },
          { id: 2, label: "Node 2", x: 200, y: 150 },
          { id: 3, label: "Node 3", x: 150, y: 250 }
        ],
        edges: [
          { from: 1, to: 2 },
          { from: 2, to: 3 },
          { from: 1, to: 3 }
        ]
      });
      setLoading(false);
    }, 1e3);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "Graph Generator (Remote Component)" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        onClick: generateGraph,
        disabled: loading,
        style: {
          padding: "10px 20px",
          backgroundColor: "#007acc",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: loading ? "not-allowed" : "pointer"
        },
        children: loading ? "Generating..." : "Generate Graph"
      }
    ),
    graphData && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginTop: "20px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { children: "Generated Graph Data:" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { style: {
        backgroundColor: "#f5f5f5",
        padding: "10px",
        borderRadius: "4px",
        fontSize: "12px"
      }, children: JSON.stringify(graphData, null, 2) })
    ] })
  ] });
};

export { GraphGenerator as default };
