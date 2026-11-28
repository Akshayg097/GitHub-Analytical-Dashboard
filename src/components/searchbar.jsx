import React from 'react';

export default function SearchBar({ username, setUsername, onSearch }) {
  return (
    <form onSubmit={onSearch} className="flex gap-2 w-full">
      <div className="relative flex-1">
        <svg
          className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 fill-current"
          viewBox="0 0 16 16"
        >
          <path d="M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z" />
        </svg>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Search GitHub username..."
          className="w-full minimal-input pl-10 pr-4 py-2.5 text-sm placeholder-zinc-500 focus:ring-1 focus:ring-zinc-400"
        />
      </div>
      <button
        type="submit"
        className="bg-zinc-100 hover:bg-white active:scale-[0.98] text-zinc-900 border border-white/20 shadow-sm transition-all px-5 py-2.5 rounded-lg font-medium text-sm cursor-pointer"
      >
        Search
      </button>
    </form>
  );
}