import React, { useState } from 'react';
import { GooeyInput } from './gooey-input';
import { useApp } from '../../context/AppContext';

export const GooeySearchInput: React.FC = () => {
  const { searchQuery, setSearchQuery, setIsSearchOpen } = useApp();
  const [val, setVal] = useState(searchQuery || '');

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      if (val.trim()) {
        setSearchQuery(val.trim());
        setIsSearchOpen(true);
      }
    }
  };

  return (
    <div className="relative flex items-center shrink-0">
      <GooeyInput
        placeholder="Search..."
        size="sm"
        collapsedWidth={36}
        expandedWidth={150}
        expandedOffset={26}
        gooeyBlur={3.5}
        value={val}
        onValueChange={(next) => setVal(next)}
        onKeyDown={handleKeyDown}
        classNames={{
          trigger: "bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-[#229938] hover:bg-slate-50 transition cursor-pointer shadow-xs",
          bubbleSurface: "bg-white text-slate-700 border border-slate-200 shadow-xs",
          input: "text-slate-800 placeholder:text-slate-400 font-medium text-xs",
        }}
      />
    </div>
  );
};
export default GooeySearchInput;
