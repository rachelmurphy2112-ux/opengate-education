'use client';

import { useRef, useState, useEffect } from 'react';
import { ConceptMap as ConceptMapData } from '@/lib/types';

const NODE_COLORS: Record<string, { bg: string; border: string; text: string }> = {
  definition: { bg: '#1A2540', border: '#4A90D9', text: '#4A90D9' },
  mechanism: { bg: '#1A2540', border: '#2ECC71', text: '#2ECC71' },
  strategy: { bg: '#1A2540', border: '#F5A623', text: '#F5A623' },
  risk: { bg: '#1A2540', border: '#E74C3C', text: '#E74C3C' },
  tool: { bg: '#1A2540', border: '#9B59B6', text: '#9B59B6' },
};

interface ConceptMapProps {
  data: ConceptMapData;
}

export default function ConceptMap({ data }: ConceptMapProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [viewBox, setViewBox] = useState({ x: 0, y: 0, w: 700, h: 450 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [tooltip, setTooltip] = useState<{ id: string; x: number; y: number } | null>(null);

  useEffect(() => {
    if (!data.nodes.length) return;
    const xs = data.nodes.map(n => n.x);
    const ys = data.nodes.map(n => n.y);
    const minX = Math.min(...xs) - 80;
    const minY = Math.min(...ys) - 60;
    const maxX = Math.max(...xs) + 80;
    const maxY = Math.max(...ys) + 60;
    setViewBox({ x: minX, y: minY, w: maxX - minX, h: maxY - minY });
  }, [data]);

  function onMouseDown(e: React.MouseEvent) {
    setDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  }

  function onMouseMove(e: React.MouseEvent) {
    if (!dragging || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const scale = viewBox.w / rect.width;
    const dx = (e.clientX - dragStart.x) * scale;
    const dy = (e.clientY - dragStart.y) * scale;
    setViewBox(v => ({ ...v, x: v.x - dx, y: v.y - dy }));
    setDragStart({ x: e.clientX, y: e.clientY });
  }

  function onWheel(e: React.WheelEvent) {
    e.preventDefault();
    const factor = e.deltaY > 0 ? 1.1 : 0.9;
    setViewBox(v => ({
      x: v.x,
      y: v.y,
      w: v.w * factor,
      h: v.h * factor,
    }));
  }

  const nodeMap = Object.fromEntries(data.nodes.map(n => [n.id, n]));

  // Midpoint for edge label
  function edgeMid(from: string, to: string) {
    const a = nodeMap[from];
    const b = nodeMap[to];
    if (!a || !b) return { x: 0, y: 0 };
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  }

  return (
    <div className="rounded-2xl border border-[#243050] bg-[#0F1729] overflow-hidden">
      {/* Legend */}
      <div className="flex flex-wrap gap-4 px-5 py-3 border-b border-[#243050] text-xs">
        {Object.entries(NODE_COLORS).map(([type, colors]) => (
          <div key={type} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: colors.border }} />
            <span className="text-[#8A9BB8] capitalize">{type}</span>
          </div>
        ))}
        <span className="ml-auto text-[#4A5A78]">Scroll to zoom · drag to pan</span>
      </div>

      <svg
        ref={svgRef}
        className="w-full"
        style={{ height: '380px', cursor: dragging ? 'grabbing' : 'grab' }}
        viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.w} ${viewBox.h}`}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={() => setDragging(false)}
        onMouseLeave={() => setDragging(false)}
        onWheel={onWheel}
      >
        <defs>
          <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L8,3 z" fill="#4A5A78" />
          </marker>
        </defs>

        {/* Edges */}
        {data.edges.map((edge, i) => {
          const from = nodeMap[edge.from];
          const to = nodeMap[edge.to];
          if (!from || !to) return null;
          const mid = edgeMid(edge.from, edge.to);
          return (
            <g key={i}>
              <line
                x1={from.x} y1={from.y}
                x2={to.x} y2={to.y}
                stroke="#2A3A58"
                strokeWidth="1.5"
                markerEnd="url(#arrow)"
              />
              {edge.label && (
                <text x={mid.x} y={mid.y - 4} textAnchor="middle" fontSize="9" fill="#4A5A78">
                  {edge.label}
                </text>
              )}
            </g>
          );
        })}

        {/* Nodes */}
        {data.nodes.map(node => {
          const colors = NODE_COLORS[node.type] || NODE_COLORS.definition;
          const isHovered = tooltip?.id === node.id;
          const words = node.label.split(' ');
          const line1 = words.slice(0, Math.ceil(words.length / 2)).join(' ');
          const line2 = words.length > 1 ? words.slice(Math.ceil(words.length / 2)).join(' ') : '';

          return (
            <g
              key={node.id}
              onMouseEnter={() => setTooltip({ id: node.id, x: node.x, y: node.y })}
              onMouseLeave={() => setTooltip(null)}
              style={{ cursor: 'default' }}
            >
              <rect
                x={node.x - 55}
                y={node.y - 22}
                width="110"
                height="44"
                rx="8"
                fill={isHovered ? colors.border + '22' : colors.bg}
                stroke={colors.border}
                strokeWidth={isHovered ? 2 : 1.5}
              />
              <text textAnchor="middle" fontSize="10" fontWeight="600" fill={colors.text}>
                <tspan x={node.x} dy={line2 ? `${node.y - 4}` : `${node.y + 4}`}>{line1}</tspan>
                {line2 && <tspan x={node.x} dy="13">{line2}</tspan>}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
