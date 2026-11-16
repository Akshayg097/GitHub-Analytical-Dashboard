import React from 'react';

export default function ProfileCard({ userData }) {
  if (!userData) return null;

  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6">
      <img 
        src={userData.avatar_url} 
        alt={userData.name || userData.login} 
        className="w-24 h-24 rounded-full border-2 border-blue-500 object-cover" 
      />
      <div className="text-center sm:text-left flex-1">
        <h2 className="text-2xl font-bold text-white">{userData.name || userData.login}</h2>
        <a 
          href={userData.html_url} 
          target="_blank" 
          rel="noreferrer" 
          className="text-blue-400 text-sm hover:underline"
        >
          @{userData.login}
        </a>
        <p className="text-slate-300 text-sm mt-2">{userData.bio || 'No public bio provided.'}</p>
        
        <div className="flex justify-center sm:justify-start gap-6 mt-4 text-sm text-slate-300">
          <div>
            <span className="block font-bold text-lg text-white">{userData.public_repos}</span>
            <span className="text-slate-400 text-xs">Repos</span>
          </div>
          <div>
            <span className="block font-bold text-lg text-white">{userData.followers}</span>
            <span className="text-slate-400 text-xs">Followers</span>
          </div>
          <div>
            <span className="block font-bold text-lg text-white">{userData.following}</span>
            <span className="text-slate-400 text-xs">Following</span>
          </div>
        </div>
      </div>
    </div>
  );
}