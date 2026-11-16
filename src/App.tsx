import { useState } from 'react';
import SearchBar from './components/searchbar';
import SearchHistory from './components/SearchHistory';
import ProfileCard from './components/profilecard';
import RepoGrid from './components/repogrid';

type GitHubUser = {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
};

type GitHubRepo = {
  id: number;
  html_url: string;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
};

export default function App() {
  const [username, setUsername] = useState('');
  const [userData, setUserData] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [searchHistory, setSearchHistory] = useState<string[]>(() => {
    const saved = localStorage.getItem('github_search_history');
    return saved ? JSON.parse(saved) : [];
  });

  const saveToHistory = (name: string) => {
    const updated = [name, ...searchHistory.filter((item) => item !== name)].slice(0, 5);
    setSearchHistory(updated);
    localStorage.setItem('github_search_history', JSON.stringify(updated));
  };

  const clearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem('github_search_history');
  };

  const fetchGitHubData = async (e: { preventDefault: () => void; } | null, targetUser: string) => {
    if (e) e.preventDefault();
    const userToFetch = targetUser || username;
    if (!userToFetch.trim()) return;

    setLoading(true);
    setError('');
    setUserData(null);
    setRepos([]);

    try {
      const userRes = await fetch(`https://api.github.com/users/${userToFetch}`);
      if (!userRes.ok) {
        if (userRes.status === 403) {
          throw new Error('GitHub API rate limit exceeded. Please try again later.');
        }
        throw new Error('User not found. Check the username and try again.');
      }
      
      const user = await userRes.json();
      setUserData(user);
      saveToHistory(user.login);

      const repoRes = await fetch(`https://api.github.com/users/${userToFetch}/repos?sort=updated&per_page=6`);
      const repoData = await repoRes.json();
      setRepos(repoData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectHistory = (selectedName: string) => {
    setUsername(selectedName);
    void fetchGitHubData(null, selectedName);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6 flex flex-col items-center">
      <header className="w-full max-w-3xl mb-8 text-center">
        <h1 className="text-3xl font-bold text-blue-400">GitHub Profile Analytics</h1>
        <p className="text-slate-400 text-sm mt-1">Search any developer to explore their profile and repositories</p>
      </header>

      <div className="w-full max-w-2xl">
        <SearchBar 
          username={username} 
          setUsername={setUsername} 
          onSearch={(e: { preventDefault: () => void; } | null) => fetchGitHubData(e, username)} 
        />
        
        <SearchHistory 
          history={searchHistory} 
          onSelect={handleSelectHistory} 
          onClear={clearHistory} 
        />

        <div className="mt-6">
          {loading && <p className="text-center text-slate-400 animate-pulse py-8">Fetching developer data...</p>}
          {error && <div className="bg-red-950/60 border border-red-800 text-red-300 p-3 rounded-lg text-sm text-center mb-4">{error}</div>}

          <ProfileCard userData={userData} />
          <RepoGrid repos={repos} />
        </div>
      </div>
    </div>
  );
}