import React from "react";
import { Handle, Position } from "reactflow";

function MessageNode({ data }) {
    return (
        <div className="message-node">
            <div className="message-header">Send Message</div>
            <div className="message-body">{data.text}</div>

            <Handle type="target" position={Position.Left} className="handle" />
            <Handle type="source" position={Position.Right} className="handle" />
        </div>
    );
}

export default MessageNode;
