import React from 'react';

export default function SearchHistory({ history, onSelect, onClear }) {
  if (!history.length) return null;

  return (
    <div className="flex items-center justify-between gap-2 mt-3 flex-wrap text-xs">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-slate-400">Recent:</span>
        {history.map((item) => (
          <button
            key={item}
            onClick={() => onSelect(item)}
            className="bg-slate-800 hover:bg-slate-700 text-blue-400 px-3 py-1 rounded-full border border-slate-700 transition-colors"
          >
            {item}
          </button>
        ))}
      </div>
      <button 
        onClick={onClear} 
        className="text-slate-500 hover:text-red-400 transition-colors"
      >
        Clear History
      </button>
    </div>
  );
}