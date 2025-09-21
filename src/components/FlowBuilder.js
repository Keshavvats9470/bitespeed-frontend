import React, { useState, useCallback, useRef } from "react";
import ReactFlow, {
    addEdge,
    Background,
    Controls,
    ReactFlowProvider,
    applyNodeChanges,
    applyEdgeChanges,
} from "reactflow";
import "reactflow/dist/style.css";
import MessageNode from "../nodes/MessageNode";

const nodeTypes = { messageNode: MessageNode };

function FlowBuilderInner({ setSelectedNode }) {
    const [nodes, setNodes] = useState([]);
    const [edges, setEdges] = useState([]);
    const [isDraggingOver, setIsDraggingOver] = useState(false);

    const reactFlowWrapper = useRef(null);
    const reactFlowInstance = useRef(null);

    // Save ReactFlow instance
    const onInit = (instance) => {
        reactFlowInstance.current = instance;
    };

    // node changes
    const onNodesChange = useCallback(
        (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
        []
    );

    // edge changes
    const onEdgesChange = useCallback(
        (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
        []
    );

    // Validate edge connections
    const onConnect = useCallback(
        (params) => {
            const existing = edges.some((e) => e.source === params.source);
            if (existing) {
                alert("Only one edge allowed from a source handle!");
                return;
            }
            setEdges((eds) => addEdge(params, eds));
        },
        [edges]
    );

    // Open settings when node clicked
    const onNodeClick = (_, node) => setSelectedNode(node);

    // Drag events
    const onDragOver = (event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
        if (!isDraggingOver) setIsDraggingOver(true);
    };

    const onDragLeave = () => setIsDraggingOver(false);

    const onDrop = (event) => {
        event.preventDefault();
        setIsDraggingOver(false);

        if (!reactFlowWrapper.current || !reactFlowInstance.current) {
            console.error("ReactFlow instance not ready");
            return;
        }

        const type = event.dataTransfer.getData("application/reactflow");
        if (!type) return;

        const bounds = reactFlowWrapper.current.getBoundingClientRect();
        const position = reactFlowInstance.current.project({
            x: event.clientX - bounds.left,
            y: event.clientY - bounds.top,
        });

        if (!position || typeof position.x !== "number" || typeof position.y !== "number") {
            console.error("Invalid position", position);
            return;
        }

        const newNode = {
            id: `${Date.now()}`,
            type,
            position,
            data: { text: "test message" },
        };

        setNodes((nds) => nds.concat(newNode));
    };

    // Save Flow validation
    const saveFlow = () => {
        const nodeIds = nodes.map((n) => n.id);

        // nodes with no incoming edges
        const roots = nodes.filter(
            (n) => !edges.some((e) => e.target === n.id)
        );

        // nodes with no outgoing edges = sinks / end nodes
        const sinks = nodes.filter(
            (n) => !edges.some((e) => e.source === n.id)
        );

        if (roots.length > 1) {
            alert("Cannot save Flow: More than one root node detected (multiple entry points).");
            return;
        }

        if (nodes.length > 1 && sinks.length > 1) {
            alert("Cannot save Flow: More than one node has no outgoing connection (multiple loose ends).");
            return;
        }

        console.log("Saved Flow:", { nodes, edges });
        alert("Flow saved successfully!");
    };


    return (
        <div
            className="flow-wrapper"
            ref={reactFlowWrapper}
            onDrop={onDrop}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            style={{ width: "100%", height: "100%" }}
        >
            <button className="save-btn" onClick={saveFlow}>
                Save Changes
            </button>

            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onNodeClick={onNodeClick}
                nodeTypes={nodeTypes}
                fitView
                onInit={onInit}
            >
                <Background />
                <Controls />
            </ReactFlow>

            {isDraggingOver && <div className="drop-highlight" />}
        </div>
    );
}

export default function FlowBuilder({ setSelectedNode }) {
    return (
        <ReactFlowProvider>
            <FlowBuilderInner setSelectedNode={setSelectedNode} />
        </ReactFlowProvider>
    );
}
