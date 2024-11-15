"use client";
import React, { useEffect } from "react";
import {
  ReactFlow,
  Background,
  useNodesState,
  BackgroundVariant,
} from "@xyflow/react";
import ChairNode from "@/components/ChairNode";
import TableNode from "@/components/TableNode";
import HeaderOverlay from "@/components/HeaderOverlay";

import { useSeats } from "@/hooks/useSeats";
import "@xyflow/react/dist/style.css";
import nodeLayout from "./layout.json";

interface Node {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: { 
    label: string; 
    vacant: boolean;
    width?: number;
    height?: number;
  };
}

const JudgesSeating = () => {
  const { seats, isConnected } = useSeats();
  const [nodes, setNodes] = useNodesState<Node>(nodeLayout);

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
    <div className="w-screen h-screen bg-gradient-to-br from-slate-900 to-slate-800 relative">
      <HeaderOverlay isConnected={isConnected} />
      <ReactFlow
        nodes={nodes}
        nodeTypes={{ chairNode: ChairNode, tableNode: TableNode }}
        fitView
        fitViewOptions={{ padding: 0.8 }}
        proOptions={{ hideAttribution: true }}
        minZoom={0.5}
        maxZoom={1.5}
        zoomOnScroll={false}
        panOnScroll={true}
      >
        <Background 
          variant={BackgroundVariant.Dots} 
          gap={20} 
          size={1} 
          color="rgba(148, 163, 184, 0.05)"
        />
      </ReactFlow>
    </div>
  );
};

export default JudgesSeating;
