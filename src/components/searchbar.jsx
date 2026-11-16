import React from 'react';

export default function SearchBar({ username, setUsername, onSearch }) {
  return (
    <form onSubmit={onSearch} className="flex gap-2 w-full">
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Search GitHub user (e.g., octocat)..."
        className="bg-slate-800 px-4 py-2.5 rounded-lg flex-1 border border-slate-700 text-white focus:outline-none focus:border-blue-500 text-sm"
      />
      <button 
        type="submit" 
        className="bg-blue-600 hover:bg-blue-500 transition-colors px-5 py-2.5 rounded-lg font-medium text-sm text-white"
      >
        Search
      </button>
    </form>
  );
}