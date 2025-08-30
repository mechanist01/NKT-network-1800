
import React from 'react';
import type { GraphNode, Relationship } from '../types';
import { CloseIcon } from './Icons';

interface NodeDetailPanelProps {
  node: GraphNode;
  relationships: Relationship[];
  onClose: () => void;
}

const NodeDetailPanel: React.FC<NodeDetailPanelProps> = ({ node, relationships, onClose }) => {
  const inhibiting = relationships.filter(r => r.overworking === node.name);
  const inhibitedBy = relationships.filter(r => r.underworking === node.name);

  return (
    <div className="absolute top-0 right-0 z-20 w-full max-w-sm h-full md:h-auto md:max-h-[95vh] md:m-4 bg-brand-surface/80 backdrop-blur-lg rounded-lg shadow-2xl text-brand-text overflow-y-auto flex flex-col">
      <div className="flex justify-between items-center p-4 border-b border-brand-bg">
        <h2 className="text-xl font-bold text-brand-secondary">{node.name}</h2>
        <button
          onClick={onClose}
          className="p-1 rounded-full hover:bg-brand-bg transition-colors"
          aria-label="Close details panel"
        >
          <CloseIcon className="w-6 h-6" />
        </button>
      </div>

      <div className="p-4 space-y-4 flex-grow">
        <div>
          <h3 className="font-semibold text-brand-primary mb-2 border-b border-brand-primary/20 pb-1">
            Overworking / Inhibiting ({inhibiting.length})
          </h3>
          <ul className="space-y-1 text-sm max-h-60 overflow-y-auto pr-2">
            {inhibiting.length > 0 ? (
              inhibiting.map((r, i) => (
                <li key={`inhibiting-${i}`} className="flex justify-between p-2 rounded hover:bg-brand-bg/50">
                  <span>{r.underworking}</span>
                  <span className="text-brand-text-muted">Count: {r.count}</span>
                </li>
              ))
            ) : (
              <li className="text-brand-text-muted italic">No known overworking relationships.</li>
            )}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-brand-primary mb-2 border-b border-brand-primary/20 pb-1">
            Underworking / Inhibited By ({inhibitedBy.length})
          </h3>
          <ul className="space-y-1 text-sm max-h-60 overflow-y-auto pr-2">
            {inhibitedBy.length > 0 ? (
              inhibitedBy.map((r, i) => (
                <li key={`inhibited-${i}`} className="flex justify-between p-2 rounded hover:bg-brand-bg/50">
                  <span>{r.overworking}</span>
                  <span className="text-brand-text-muted">Count: {r.count}</span>
                </li>
              ))
            ) : (
              <li className="text-brand-text-muted italic">No known underworking relationships.</li>
            )}
          </ul>
        </div>
      </div>
       <div className="p-4 text-xs text-center text-brand-text-muted border-t border-brand-bg">
            Edge thickness represents connection frequency.
       </div>
    </div>
  );
};

export default NodeDetailPanel;
