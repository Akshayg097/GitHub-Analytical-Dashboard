import React from 'react';

export default function SearchHistory({ history, onSelect, onClear }) {
  if (!history.length) return null;

  return (
    <div className="flex items-center justify-between gap-2 mt-3 flex-wrap text-xs">
      <div className="flex items-center gap-1.5 flex-wrap">
        <span className="text-zinc-500">Recent:</span>
        {history.map((item) => (
          <button
            key={item}
            onClick={() => onSelect(item)}
            className="minimal-pill px-2.5 py-1 text-zinc-300 hover:text-white transition-colors cursor-pointer"
          >
            {item}
          </button>
        ))}
      </div>
      <button
        onClick={onClear}
        className="text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
      >
        Clear
      </button>
    </div>
  );
}