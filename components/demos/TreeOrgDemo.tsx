import React, { useState } from 'react';
import { ArrowDown, Network } from 'lucide-react';

interface NodeData {
  id: string;
  name: string;
  role: string;
  level: number;
  reportsTo?: string;
  relationType?: 'manages' | 'collaborates';
  avatar: string;
  dept: string;
}

export const TreeOrgDemo: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<string>('node-1');
  const [filterDept, setFilterDept] = useState<string>('all');

  const nodes: NodeData[] = [
    { id: 'node-1', name: 'Aarav Sharma', role: 'Chief Executive Officer', level: 1, avatar: '👑', dept: 'Executive' },
    { id: 'node-2', name: 'Arjun P. Chaudhary', role: 'Chief Technology Officer', level: 2, reportsTo: 'node-1', relationType: 'manages', avatar: '💻', dept: 'Engineering' },
    { id: 'node-3', name: 'Maya Thapa', role: 'VP of Product', level: 2, reportsTo: 'node-1', relationType: 'manages', avatar: '🚀', dept: 'Product' },
    { id: 'node-4', name: 'Siddharth Gurung', role: 'Lead Architect (Neo4j)', level: 3, reportsTo: 'node-2', relationType: 'manages', avatar: '🧠', dept: 'Engineering' },
    { id: 'node-5', name: 'Niti Shrestha', role: 'Senior Frontend Engineer', level: 3, reportsTo: 'node-2', relationType: 'collaborates', avatar: '🎨', dept: 'Engineering' },
    { id: 'node-6', name: 'Rohan Karki', role: 'Product Manager', level: 3, reportsTo: 'node-3', relationType: 'manages', avatar: '📊', dept: 'Product' },
  ];

  const currentSelection = nodes.find(n => n.id === selectedNode) || nodes[0];
  const directReports = nodes.filter(n => n.reportsTo === currentSelection.id);

  const filteredNodes = filterDept === 'all' ? nodes : nodes.filter(n => n.dept === filterDept);

  return (
    <div className="bg-[#f7f6f2] rounded-xl border border-[#d9dee5] p-4 text-[#4d5968]">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-4 border-b border-[#d9dee5]">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-[#294d73]/8 border border-[#315d86]/25 rounded-lg text-[#315d86]">
            <Network size={20} />
          </div>
          <div>
            <h4 className="font-semibold text-[#202a38] flex items-center gap-2">
              TreeOrg Live Simulator
              <span className="text-[10px] uppercase px-2 py-0.5 bg-[#294d73]/10 text-[#315d86] font-mono rounded">Neo4j + React Flow</span>
            </h4>
            <p className="text-xs text-[#657184]">Level-wise hierarchy graph simulation</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-[#e7e9ed] p-1 rounded-lg border border-[#d9dee5] text-xs font-medium">
          <button
            onClick={() => setFilterDept('all')}
            className={`px-2.5 py-1 rounded transition-all ${filterDept === 'all' ? 'bg-[#294d73] text-white shadow' : 'text-[#657184] hover:text-[#202a38]'}`}
          >
            All Levels
          </button>
          <button
            onClick={() => setFilterDept('Engineering')}
            className={`px-2.5 py-1 rounded transition-all ${filterDept === 'Engineering' ? 'bg-[#294d73] text-white shadow' : 'text-[#657184] hover:text-[#202a38]'}`}
          >
            Engineering
          </button>
          <button
            onClick={() => setFilterDept('Product')}
            className={`px-2.5 py-1 rounded transition-all ${filterDept === 'Product' ? 'bg-[#294d73] text-white shadow' : 'text-[#657184] hover:text-[#202a38]'}`}
          >
            Product
          </button>
        </div>
      </div>

      {/* Interactive Tree Graph Area */}
      <div className="bg-[#eeedf0] rounded-xl p-6 border border-[#d9dee5] relative overflow-hidden min-h-[340px] flex flex-col justify-center items-center">
        {/* Background Grid Accent */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

        {/* Level 1: Executive */}
        <div className="w-full flex justify-center mb-8 relative z-10">
          {filteredNodes.filter(n => n.level === 1).map(node => (
            <button
              key={node.id}
              onClick={() => setSelectedNode(node.id)}
              className={`flex items-center gap-3 px-5 py-3 rounded-xl border transition-all transform hover:scale-105 duration-200 shadow-lg ${
                selectedNode === node.id 
                  ? 'bg-gradient-to-r from-[#e8edf3] to-[#eeedf0] border-[#315d86] text-[#8a6238] ring-2 ring-[#315d86]/30' 
                  : 'bg-[#e7e9ed] border-[#cbd3dd] hover:border-[#315d86] text-[#4d5968]'
              }`}
            >
              <span className="text-2xl">{node.avatar}</span>
              <div className="text-left">
                <div className="text-sm font-bold text-[#202a38] flex items-center gap-1.5">
                  {node.name}
                  {selectedNode === node.id && <span className="w-2 h-2 rounded-full bg-[#42698f] animate-ping" />}
                </div>
                <div className="text-[11px] text-[#8a6238] font-mono tracking-wide">{node.role}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Level 1 down arrow indicator */}
        <div className="flex justify-center text-[#8792a1] mb-6">
          <ArrowDown size={20} className="animate-bounce text-[#315d86]" />
        </div>

        {/* Level 2 & 3 Nodes grid */}
        <div className="w-full flex flex-wrap justify-center gap-6 relative z-10">
          {filteredNodes.filter(n => n.level > 1).map(node => {
            const isSelected = selectedNode === node.id;
            const isManagedBySelected = node.reportsTo === selectedNode;

            return (
              <button
                key={node.id}
                onClick={() => setSelectedNode(node.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200 text-left min-w-[210px] ${
                  isSelected
                    ? 'bg-[#e8edf3] border-[#315d86] text-[#294d73] shadow-lg ring-2 ring-[#315d86]/30 scale-105 z-20'
                    : isManagedBySelected
                    ? 'bg-[#e8edf3] border-[#315d86]/30 text-[#294d73] ring-1 ring-[#315d86]/25'
                    : 'bg-[#e7e9ed] border-[#d9dee5] hover:border-[#315d86] text-[#657184] hover:text-[#4d5968]'
                }`}
              >
                <span className="text-2xl p-1 bg-[#eeedf0] rounded-lg">{node.avatar}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-[#202a38] truncate flex items-center justify-between">
                    <span>{node.name}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#dfe3e9] text-[#4d5968] font-mono">L{node.level}</span>
                  </div>
                  <div className="text-[11px] text-[#657184] truncate mt-0.5">{node.role}</div>
                  
                  {node.reportsTo && (
                    <div className="mt-1.5 flex items-center gap-1 text-[10px] text-[#315d86]/90 font-mono bg-[#e8edf3] px-1.5 py-0.5 rounded w-max">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#42698f]" />
                      {node.relationType === 'manages' ? 'Manages' : 'Collaborates'}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Node Details Panel */}
      <div className="mt-4 bg-[#e7e9ed] rounded-xl p-4 border border-[#d9dee5] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="text-3xl p-2.5 bg-[#e7e9ed] rounded-xl border border-[#cbd3dd] shadow-inner">
            {currentSelection.avatar}
          </div>
          <div>
            <div className="text-xs text-[#315d86] font-mono uppercase tracking-wider">Active Inspector</div>
            <h5 className="font-bold text-[#202a38] text-base">{currentSelection.name}</h5>
            <p className="text-xs text-[#4d5968]">{currentSelection.role} • Department: <span className="text-[#315d86] font-medium">{currentSelection.dept}</span></p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto pt-2 md:pt-0 border-t md:border-0 border-[#d9dee5]">
          <div className="bg-[#eeedf0] px-3 py-2 rounded-lg border border-[#cbd3dd] text-xs">
            <span className="text-[#657184] block text-[10px]">Hierarchy Level</span>
            <span className="font-bold text-[#202a38] text-sm">Level {currentSelection.level}</span>
          </div>
          <div className="bg-[#eeedf0] px-3 py-2 rounded-lg border border-[#cbd3dd] text-xs">
            <span className="text-[#657184] block text-[10px]">Direct Connections</span>
            <span className="font-bold text-[#52765d] text-sm">{directReports.length} reports</span>
          </div>
        </div>
      </div>
    </div>
  );
};
