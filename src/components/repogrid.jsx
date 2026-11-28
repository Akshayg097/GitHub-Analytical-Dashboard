import React, { useState } from 'react';

const LANGUAGE_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  Java: '#b07219',
  HTML: '#e34c26',
  CSS: '#563d7c',
  'C++': '#f34b7d',
  C: '#555555',
  Go: '#00ADD8',
  Rust: '#dea584',
};

export default function RepoGrid({ repos }) {
  const [sortBy, setSortBy] = useState('updated');

  if (!repos.length) return null;

  const sortedRepos = [...repos].sort((a, b) => {
    if (sortBy === 'stars') return b.stargazers_count - a.stargazers_count;
    return new Date(b.updated_at) - new Date(a.updated_at);
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-zinc-200">
          Repositories <span className="text-xs font-normal text-zinc-500 ml-1">({repos.length})</span>
        </h3>
        <div className="flex minimal-card p-0.5 text-xs">
          <button
            onClick={() => setSortBy('updated')}
            className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
              sortBy === 'updated' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            Recent
          </button>
          <button
            onClick={() => setSortBy('stars')}
            className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
              sortBy === 'stars' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            Stars
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {sortedRepos.map((repo) => {
          const dotColor = LANGUAGE_COLORS[repo.language] || '#71717a';

          return (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="minimal-card p-4 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-medium text-sm text-zinc-200 group-hover:text-white transition-colors truncate">
                    {repo.name}
                  </h4>
                  <span className="text-[10px] text-zinc-500 border border-zinc-800 px-2 py-0.5 rounded-full shrink-0">
                    Public
                  </span>
                </div>

                <p className="text-xs text-zinc-400 mt-2 line-clamp-2 leading-relaxed">
                  {repo.description || 'No description provided.'}
                </p>
              </div>

              <div className="flex items-center gap-4 text-xs text-zinc-500 mt-4 pt-3 border-t border-zinc-800/60">
                {repo.language && (
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: dotColor }} />
                    {repo.language}
                  </span>
                )}
                <span className="flex items-center gap-1">⭐ {repo.stargazers_count}</span>
                <span className="flex items-center gap-1">🔀 {repo.forks_count}</span>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}