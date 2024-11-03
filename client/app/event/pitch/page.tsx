"use client";
import React, { useEffect } from "react";
import { ReactFlow, Background, useNodesState, BackgroundVariant } from "@xyflow/react";
import { User, UserX, Wifi, WifiOff } from "lucide-react";
import { useSeats } from "@/hooks/useSeats";
import "@xyflow/react/dist/style.css";

// Custom node component for the chairs
interface ChairNodeProps {
  data: {
    label: string;
    vacant: boolean;
  };
}

const ChairNode = ({ data }: ChairNodeProps) => (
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

interface HeaderOverlayProps {
  isConnected: boolean;
}

const HeaderOverlay = ({ isConnected }: HeaderOverlayProps) => (
  <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-gray-900 via-gray-900/90 to-transparent pt-8 pb-16">
    <div className="max-w-5xl mx-auto px-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 text-transparent bg-clip-text">
            The Pitch
          </h1>
          <p className="text-gray-400 mt-2">Judge Seating Arrangement</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-800/50 backdrop-blur-sm">
          {isConnected ? (
            <>
              <Wifi className="w-4 h-4 text-green-400" />
              <span className="text-green-400 text-sm">Connected</span>
            </>
          ) : (
            <>
              <WifiOff className="w-4 h-4 text-red-400" />
              <span className="text-red-400 text-sm">Disconnected</span>
            </>
          )}
        </div>
      </div>
    </div>
  </div>
);

const StageOverlay = () => (
  <div className="absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-gray-900 via-gray-900/90 to-transparent pb-8 pt-16">
    <div className="max-w-5xl mx-auto px-8">
      <div className="w-full h-24 rounded-xl bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-gray-400 text-sm uppercase tracking-wider mb-1">
            Stage Area
          </div>
          <div className="w-32 h-1 bg-gradient-to-r from-blue-600 to-blue-400 rounded-full mx-auto" />
        </div>
      </div>
    </div>
  </div>
);

// Define node types
const nodeTypes = {
  chairNode: ChairNode,
};

const JudgesSeating = () => {
  const { seats, isConnected } = useSeats();
  const [nodes, setNodes] = useNodesState([
    {
      id: "1",
      type: "chairNode",
      position: { x: 300, y: 50 },
      data: { label: "1", vacant: true },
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
      data: { label: "3", vacant: true },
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

  // Update nodes when seat status changes
  useEffect(() => {
    if (seats && Object.keys(seats).length > 0) {
      setNodes((nds) =>
        nds.map((node) => ({
          ...node,
          data: {
            ...node.data,
            vacant: !seats[node.id]?.occupied,
          },
        }))
      );
    }
  }, [seats, setNodes]);

  return (
    <div className="w-screen h-screen bg-gray-900 relative">
      <HeaderOverlay isConnected={isConnected} />
      <ReactFlow
        nodes={nodes}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.5 }}
        className="bg-gray-900"
        proOptions={{ hideAttribution: true }}
        minZoom={0.5}
        maxZoom={1.5}
        zoomOnScroll={false}
        panOnScroll={true}
      >
        <Background color="#334155" variant={BackgroundVariant.Dots} gap={20} size={1} />
      </ReactFlow>
      <StageOverlay />
    </div>
  );
};

export default JudgesSeating;
