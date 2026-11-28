import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import SearchHistory from './components/SearchHistory';
import ProfileCard from './components/ProfileCard';
import RepoGrid from './components/RepoGrid';
import SkeletonLoader from './components/SkeletonLoader';
import './index.css';

export default function App() {
  const [username, setUsername] = useState('');
  const [userData, setUserData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [searchHistory, setSearchHistory] = useState(() => {
    const saved = localStorage.getItem('github_search_history');
    return saved ? JSON.parse(saved) : [];
  });

  const saveToHistory = (name) => {
    const updated = [name, ...searchHistory.filter((item) => item.toLowerCase() !== name.toLowerCase())].slice(0, 5);
    setSearchHistory(updated);
    localStorage.setItem('github_search_history', JSON.stringify(updated));
  };

  const clearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem('github_search_history');
  };

  const fetchGitHubData = async (e, targetUser) => {
    if (e) e.preventDefault();
    const userToFetch = (targetUser ?? username).trim();
    if (!userToFetch) return;

    setLoading(true);
    setError('');
    setUserData(null);
    setRepos([]);

    try {
      const userRes = await fetch(`https://api.github.com/users/${userToFetch}`);
      if (!userRes.ok) {
        if (userRes.status === 403) {
          throw new Error('API rate limit reached. Please try again later.');
        }
        throw new Error(`No GitHub profile found for "${userToFetch}".`);
      }

      const user = await userRes.json();
      setUserData(user);
      saveToHistory(user.login);

      const repoRes = await fetch(`https://api.github.com/users/${userToFetch}/repos?sort=updated&per_page=12`);
      const repoData = await repoRes.json();
      setRepos(repoData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickSelect = (selectedName) => {
    setUsername(selectedName);
    fetchGitHubData(null, selectedName);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="border-b border-zinc-800/80 px-6 py-4 bg-[#09090b]/80 backdrop-blur">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <span className="font-semibold text-sm text-zinc-100 tracking-tight">devscope.io</span>
          <span className="text-xs text-zinc-500">GitHub Analytics</span>
        </div>
      </nav>

      <main className="w-full max-w-2xl mx-auto px-6 py-10 flex-1">
        <SearchBar
          username={username}
          setUsername={setUsername}
          onSearch={(e) => fetchGitHubData(e, username)}
        />

        <SearchHistory
          history={searchHistory}
          onSelect={handleQuickSelect}
          onClear={clearHistory}
        />

        {error && (
          <div className="mt-6 bg-red-950/30 border border-red-900/50 text-red-400 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        {loading && <SkeletonLoader />}

        {!loading && !userData && !error && (
          <div className="mt-20 text-center border border-dashed border-zinc-800 rounded-xl p-10 bg-zinc-900/20">
            <h2 className="text-sm font-medium text-zinc-200">Inspect any developer profile</h2>
            <p className="text-xs text-zinc-500 mt-1 max-w-sm mx-auto">
              Search a GitHub handle above to analyze repositories and metrics.
            </p>
            <div className="flex justify-center gap-2 mt-5 text-xs">
              <span className="text-zinc-500 self-center">Try:</span>
              {['torvalds', 'gaearon', 'sindresorhus'].map((sample) => (
                <button
                  key={sample}
                  onClick={() => handleQuickSelect(sample)}
                  className="minimal-card px-2.5 py-1 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  @{sample}
                </button>
              ))}
            </div>
          </div>
        )}

        {!loading && userData && (
          <div className="mt-6 animate-enter">
            <ProfileCard userData={userData} />
            <RepoGrid repos={repos} />
          </div>
        )}
      </main>
    </div>
  );
}