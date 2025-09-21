import React, { useState } from "react";
import FlowBuilder from "./components/FlowBuilder";
import NodesPanel from "./components/NodesPanel";
import SettingsPanel from "./components/SettingsPanel";
import "./App.css";

function App() {
  const [selectedNode, setSelectedNode] = useState(null);

  return (
    <div className="app-container">
      <FlowBuilder setSelectedNode={setSelectedNode} />

      {/* Sidebar */}
      <div className="sidebar">
        {!selectedNode ? (
          <NodesPanel />
        ) : (
          <SettingsPanel selectedNode={selectedNode} setSelectedNode={setSelectedNode} />
        )}
      </div>
    </div>
  );
}

export default App;
