import React from 'react';

export default function SkeletonLoader() {
  return (
    <div className="animate-pulse space-y-6 mt-6">
      <div className="minimal-card p-6 flex flex-col sm:flex-row gap-6">
        <div className="w-24 h-24 rounded-full bg-zinc-800 mx-auto sm:mx-0" />
        <div className="flex-1 space-y-3">
          <div className="h-5 bg-zinc-800 rounded w-1/3 mx-auto sm:mx-0" />
          <div className="h-3 bg-zinc-800 rounded w-1/4 mx-auto sm:mx-0" />
          <div className="h-3 bg-zinc-800 rounded w-3/4 mt-2" />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="minimal-card p-4 h-32 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="h-3 bg-zinc-800 rounded w-1/2" />
              <div className="h-3 bg-zinc-800 rounded w-full" />
            </div>
            <div className="h-3 bg-zinc-800 rounded w-1/4" />
          </div>
        ))}
      </div>
    </div>
  );
}