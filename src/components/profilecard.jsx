import React from 'react';

export default function ProfileCard({ userData }) {
  if (!userData) return null;

  const joinedDate = new Date(userData.created_at).toLocaleDateString('en-IN', {
    month: 'short',
    year: 'numeric',
  });

  return (
    <div className="minimal-card p-6 mb-6">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
        <img
          src={userData.avatar_url}
          alt={userData.login}
          className="w-24 h-24 rounded-full border border-zinc-800 object-cover"
        />
        
        <div className="flex-1 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-semibold text-zinc-100">
                {userData.name || userData.login}
              </h2>
              <a
                href={userData.html_url}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
              >
                @{userData.login}
              </a>
            </div>
            <span className="text-xs text-zinc-400 bg-[#09090b] border border-[#27272a] px-3 py-1 rounded-full self-center sm:self-start">
              Joined {joinedDate}
            </span>
          </div>

          <p className="text-sm text-zinc-300 mt-3 leading-relaxed">
            {userData.bio || 'This developer prefers to let their code do the talking.'}
          </p>

          <div className="flex flex-wrap justify-center sm:justify-start gap-x-5 gap-y-2 mt-4 text-xs text-zinc-400">
            {userData.company && (
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 16 16"><path d="M1.75 16A1.75 1.75 0 0 1 0 14.25V1.75C0 .784.784 0 1.75 0h8.5C11.216 0 12 .784 12 1.75v12.5c0 .085-.006.168-.018.25h2.268a.25.25 0 0 0 .25-.25V8.285a.25.25 0 0 0-.111-.208l-1.055-.703a.749.749 0 1 1 .832-1.248l1.055.703c.487.325.779.871.779 1.456v5.965A1.75 1.75 0 0 1 14.25 16h-3.5a.766.766 0 0 1-.197-.026c-.099.017-.2.026-.303.026h-3a.75.75 0 0 1-.75-.75V14h-1v1.25a.75.75 0 0 1-.75.75Zm-.25-1.75c0 .138.112.25.25.25H4v-1.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 .75.75v1.25h2.25a.25.25 0 0 0 .25-.25V1.75a.25.25 0 0 0-.25-.25h-8.5a.25.25 0 0 0-.25.25ZM3.75 6h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1 0-1.5ZM3 3.75A.75.75 0 0 1 3.75 3h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 3 3.75Zm4 3A.75.75 0 0 1 7.75 6h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 7 6.75ZM7.75 3h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1 0-1.5ZM3 9.75A.75.75 0 0 1 3.75 9h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 3 9.75ZM7.75 9h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1 0-1.5Z"/></svg>
                {userData.company}
              </span>
            )}
            {userData.location && (
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 16 16"><path d="m12.596 11.596-3.535 3.536a1.5 1.5 0 0 1-2.122 0l-3.535-3.536a6.5 6.5 0 1 1 9.192-9.193 6.5 6.5 0 0 1 0 9.193Zm-1.06-8.132v-.001a5 5 0 1 0-7.072 7.072L8 14.07l3.536-3.534a5 5 0 0 0 0-7.072ZM8 9a2 2 0 1 1-.001-3.999A2 2 0 0 1 8 9Z"/></svg>
                {userData.location}
              </span>
            )}
          </div>

          <div className="grid grid-cols-3 gap-3 bg-[#09090b] border border-[#27272a] rounded-lg p-3 mt-5 text-center sm:text-left">
            <div>
              <span className="text-xs text-zinc-500 block">Repositories</span>
              <span className="text-lg font-semibold text-zinc-100">{userData.public_repos}</span>
            </div>
            <div>
              <span className="text-xs text-zinc-500 block">Followers</span>
              <span className="text-lg font-semibold text-zinc-100">{userData.followers.toLocaleString()}</span>
            </div>
            <div>
              <span className="text-xs text-zinc-500 block">Following</span>
              <span className="text-lg font-semibold text-zinc-100">{userData.following.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}