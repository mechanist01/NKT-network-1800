
import React from 'react';

interface MuscleSearchProps {
  onSearch: (term: string) => void;
}

const MuscleSearch: React.FC<MuscleSearchProps> = ({ onSearch }) => {
  return (
    <div className="mt-4">
      <label htmlFor="muscle-search" className="block text-sm font-medium text-brand-text-muted mb-1">
        Search Muscle
      </label>
      <input
        id="muscle-search"
        type="text"
        placeholder="e.g., Psoas"
        onChange={(e) => onSearch(e.target.value)}
        className="w-full px-3 py-2 bg-brand-bg border border-brand-surface rounded-md shadow-sm placeholder-brand-text-muted/50 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary"
      />
    </div>
  );
};

export default MuscleSearch;
