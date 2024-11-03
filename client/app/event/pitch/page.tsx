"use client";
import React from "react";
import { ReactFlow, Background, useNodesState } from "@xyflow/react";
import { User, UserX } from "lucide-react";
import "@xyflow/react/dist/style.css";

// Custom node component for the chairs
const ChairNode = ({ data }) => (
  <div className="relative group">
    <div
      className={`w-40 h-40 ${
        data.vacant ? "bg-gray-700" : "bg-blue-700"
      } rounded-xl shadow-lg flex transition-colors duration-300`}
    >
      {/* Main seat area */}
      <div className="flex-1 p-4 relative">
        <div
          className={`w-full h-full ${
            data.vacant ? "bg-gray-600" : "bg-blue-600"
          } rounded-lg transition-colors duration-300 flex items-center justify-center`}
        >
          {/* Occupancy icon */}
          {data.vacant ? (
            <UserX className="w-8 h-8 text-gray-400" />
          ) : (
            <User className="w-8 h-8 text-white" />
          )}
        </div>
      </div>

      {/* Chair back */}
      <div
        className={`w-12 h-full ${
          data.vacant ? "bg-gray-800" : "bg-blue-800"
        } rounded-r-xl transition-colors duration-300`}
      />
    </div>

    {/* Seat number and status */}
    <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center">
      <div
        className={`px-3 py-1 rounded-full text-sm ${
          data.vacant ? "bg-gray-800 text-gray-400" : "bg-blue-800 text-white"
        }`}
      >
        Seat {data.label}
      </div>
    </div>
  </div>
);
// Define node types
const nodeTypes = {
  chairNode: ChairNode,
};

const JudgesSeating = () => {
  // Initial nodes setup
  const [nodes, setNodes] = useNodesState([
    {
      id: "1",
      type: "chairNode",
      position: { x: 300, y: 50 },
      data: { label: "1", vacant: false },
      draggable: false,
    },
    {
      id: "2",
      type: "chairNode",
      position: { x: 300, y: 250 },
      data: { label: "2", vacant: true },
      draggable: false,
    },
    {
      id: "3",
      type: "chairNode",
      position: { x: 300, y: 450 },
      data: { label: "3", vacant: false },
      draggable: false,
    },
    {
      id: "4",
      type: "chairNode",
      position: { x: 300, y: 650 },
      data: { label: "4", vacant: true },
      draggable: false,
    },
  ]);

  return (
    <div className="w-screen h-screen bg-gray-900">
      <ReactFlow
        nodes={nodes}
        nodeTypes={nodeTypes}
        fitView
        className="bg-gray-900"
        attributionPosition="hidden"
      >
        <Background color="#334155" variant="dots" gap={20} size={1} />
      </ReactFlow>
    </div>
  );
};

export default JudgesSeating;
