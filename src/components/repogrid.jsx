import React from 'react';

export default function RepoGrid({ repos }) {
  if (!repos.length) return null;

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4 text-slate-200">Recent Repositories</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {repos.map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            className="bg-slate-800 p-4 rounded-lg border border-slate-700 hover:border-blue-500 transition-colors flex flex-col justify-between"
          >
            <div>
              <h4 className="font-semibold text-blue-400 truncate">{repo.name}</h4>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                {repo.description || 'No description provided.'}
              </p>
            </div>
            <div className="flex justify-between items-center text-xs text-slate-400 mt-4 pt-2 border-t border-slate-700/50">
              <span>{repo.language || 'Plain Text'}</span>
              <span>⭐ {repo.stargazers_count}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}