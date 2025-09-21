import React from "react";

function SettingsPanel({ selectedNode, setSelectedNode }) {
    const handleChange = (e) => {
        selectedNode.data.text = e.target.value;
        setSelectedNode({ ...selectedNode });
    };

    return (
        <div className="settings-panel">
            <h3>Message</h3>
            <label>Text</label>
            <textarea
                value={selectedNode.data.text}
                onChange={handleChange}
            />
        </div>
    );
}

export default SettingsPanel;
