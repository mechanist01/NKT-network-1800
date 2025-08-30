
import React, { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import ForceGraph3D from 'react-force-graph-3d';
import { parseMuscleData, rawMuscleData } from './data/muscleData';
import { MUSCLE_POSITIONS } from './data/musclePositions';
import type { GraphNode, GraphLink } from './types';
import NodeDetailPanel from './components/NodeDetailPanel';
import MuscleSearch from './components/MuscleSearch';

const App: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [highlightNodes, setHighlightNodes] = useState(() => new Set<string>());
  const [neighborNodes, setNeighborNodes] = useState(() => new Set<string>());
  const [highlightLinks, setHighlightLinks] = useState(() => new Set<GraphLink>());

  // FIX: Initialize useRef with null to satisfy the expected argument.
  const fgRef = useRef<any>(null);
  // FIX: Use ReturnType<typeof setTimeout> for environment-agnostic timeout ID type.
  const cameraTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const graphData = useMemo(() => {
    const relationships = parseMuscleData(rawMuscleData);
    const muscleNames = new Set<string>();
    relationships.forEach(r => {
      muscleNames.add(r.overworking);
      muscleNames.add(r.underworking);
    });

    const nodes: GraphNode[] = Array.from(muscleNames).map(name => {
      const pos = MUSCLE_POSITIONS[name] || { x: (Math.random() - 0.5) * 200, y: (Math.random() - 0.5) * 200, z: (Math.random() - 0.5) * 200 };
      return { id: name, name, ...pos };
    });

    const links: GraphLink[] = relationships.map(r => ({
      source: r.overworking,
      target: r.underworking,
      value: r.count,
    }));

    return { nodes, links };
  }, []);
  
  const allRelationships = useMemo(() => parseMuscleData(rawMuscleData), []);

  const handleDeselect = useCallback(() => {
    if (cameraTimeoutRef.current) {
        clearTimeout(cameraTimeoutRef.current);
    }
    setSelectedNode(null);
    setNeighborNodes(new Set());
    setHighlightLinks(new Set());
    if (fgRef.current) {
      fgRef.current.zoomToFit(400, 100);
    }
  }, []);

  const handleNodeClick = useCallback((node: any) => {
    if (cameraTimeoutRef.current) {
        clearTimeout(cameraTimeoutRef.current);
    }

    // Clear search state when a node is clicked
    setSearchTerm('');
    const searchInput = document.getElementById('muscle-search') as HTMLInputElement;
    if (searchInput) searchInput.value = '';
    setHighlightNodes(new Set());

    setSelectedNode(node as GraphNode);

    // Identify neighbors and their links
    const neighbors = new Set<string>();
    const links = new Set<GraphLink>();
    graphData.links.forEach(link => {
      const sourceId = typeof link.source === 'object' && link.source !== null ? (link.source as GraphNode).id : link.source;
      const targetId = typeof link.target === 'object' && link.target !== null ? (link.target as GraphNode).id : link.target;
      
      if (sourceId === node.id) {
        neighbors.add(targetId);
        links.add(link);
      } else if (targetId === node.id) {
        neighbors.add(sourceId);
        links.add(link);
      }
    });
    setNeighborNodes(neighbors);
    setHighlightLinks(links);

    // Camera animation
    if (fgRef.current) {
      // Step 1: Zoom into the clicked node
      const distance = 150;
      const distRatio = 1 + distance / Math.hypot(node.x, node.y, node.z);
      fgRef.current.cameraPosition(
        { x: node.x * distRatio, y: node.y * distRatio, z: node.z * distRatio },
        node,
        1000
      );

      // Step 2: After a delay, pan out to frame the neighborhood
      cameraTimeoutRef.current = setTimeout(() => {
        const groupNodes = [node, ...graphData.nodes.filter(n => neighbors.has(n.id))];
        if (groupNodes.length > 1) {
            const center = groupNodes.reduce((acc, n) => ({
                x: acc.x + (n.x || 0), y: acc.y + (n.y || 0), z: acc.z + (n.z || 0)
            }), { x: 0, y: 0, z: 0 });
            center.x /= groupNodes.length;
            center.y /= groupNodes.length;
            center.z /= groupNodes.length;
            
            const radius = Math.sqrt(Math.max(...groupNodes.map(n => 
                ((n.x || 0) - center.x) ** 2 + ((n.y || 0) - center.y) ** 2 + ((n.z || 0) - center.z) ** 2
            )));
            const cameraDistance = radius * 2.5 + 40; // Adjust multiplier and padding for best view

            // Position camera to frame the group, maintaining current viewing angle
            const camera = fgRef.current.camera();
            const currentCameraPos = camera.position;
            const direction = {
                x: currentCameraPos.x - center.x,
                y: currentCameraPos.y - center.y,
                z: currentCameraPos.z - center.z,
            };
            const norm = Math.hypot(direction.x, direction.y, direction.z);
            const finalPosition = norm === 0 ? { x: center.x, y: center.y, z: center.z + cameraDistance } : {
                x: center.x + direction.x / norm * cameraDistance,
                y: center.y + direction.y / norm * cameraDistance,
                z: center.z + direction.z / norm * cameraDistance,
            };

            fgRef.current.cameraPosition(finalPosition, center, 1500);
        }
      }, 1000); // Delay matches first animation duration
    }
  }, [graphData.links, graphData.nodes]);

  const handleSearch = useCallback((term: string) => {
    setSearchTerm(term);
    // Clear selection when searching
    setSelectedNode(null);
    setNeighborNodes(new Set());
    setHighlightLinks(new Set());
    
    const newHighlightNodes = new Set<string>();
    if (term) {
      graphData.nodes.forEach(node => {
        if (node.name.toLowerCase().includes(term.toLowerCase())) {
          newHighlightNodes.add(node.id);
        }
      });
    }
    setHighlightNodes(newHighlightNodes);
  }, [graphData.nodes]);
  
  useEffect(() => {
    // Auto-focus camera on the first search result without selecting it
    if (highlightNodes.size > 0 && fgRef.current && !selectedNode) {
      const nodeId = highlightNodes.values().next().value;
      const node = graphData.nodes.find(n => n.id === nodeId);
      if (node) {
        const distance = 150;
        const distRatio = 1 + distance/Math.hypot(node.x, node.y, node.z);
        fgRef.current.cameraPosition(
            { x: node.x * distRatio, y: node.y * distRatio, z: node.z * distRatio },
            node,
            2000
        );
      }
    }
  }, [highlightNodes, graphData.nodes, selectedNode]);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-brand-bg text-brand-text">
        <div className="absolute top-0 left-0 z-10 p-4 w-full md:w-auto">
            <div className="bg-brand-surface/80 backdrop-blur-sm p-4 rounded-lg shadow-2xl">
                <h1 className="text-2xl font-bold text-brand-primary">3D Muscle Network</h1>
                <p className="text-sm text-brand-text-muted">Anatomical Relationship Visualizer</p>
                <MuscleSearch onSearch={handleSearch} />
            </div>
        </div>
        
        {selectedNode && (
            <NodeDetailPanel 
                node={selectedNode}
                relationships={allRelationships}
                onClose={handleDeselect}
            />
        )}

      <ForceGraph3D
        ref={fgRef}
        graphData={graphData}
        nodeLabel="name"
        nodeVal={node => {
            const id = node.id as string;
            if (selectedNode && id === selectedNode.id) return 12; // Selected
            if (neighborNodes.has(id)) return 8; // Neighbor
            if (highlightNodes.has(id)) return 10; // Search result
            return 4; // Default
        }}
        nodeColor={node => {
            const id = node.id as string;
            if (selectedNode && id === selectedNode.id) return '#ff4081'; // brand-secondary (selected)
            if (neighborNodes.has(id)) return '#00b8d4'; // brand-primary (neighbor)
            if (highlightNodes.has(id)) return '#00b8d4'; // brand-primary (search)
            return '#a0a0a0';
        }}
        linkWidth={link => highlightLinks.has(link as GraphLink) ? (link.value / 1.5) : (link.value / 2.5)}
        linkColor={link => highlightLinks.has(link as GraphLink) ? '#00b8d4' : 'rgba(255, 255, 255, 0.2)'}
        linkDirectionalParticles={link => highlightLinks.has(link as GraphLink) ? 2 : 1}
        linkDirectionalParticleWidth={link => highlightLinks.has(link as GraphLink) ? 2.5 : 1.5}
        linkDirectionalParticleColor={() => '#ff4081'}
        backgroundColor="#0a0a0a"
        onNodeClick={handleNodeClick}
        onBackgroundClick={handleDeselect}
        cooldownTicks={100}
        onEngineStop={() => {
            // Only zoom to fit on initial load
            if (fgRef.current && !selectedNode) {
                fgRef.current.zoomToFit(400, 100);
            }
        }}
      />
    </div>
  );
};

export default App;