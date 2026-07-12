
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { formatDate } from './utils/formatDate';
import './App.css'; 
import { FaSearch, FaSun, FaMoon, FaMapMarkerAlt, FaLink, FaTwitter, FaBuilding } from 'react-icons/fa';

interface GitHubUser {
  avatar_url: string;
  name: string | null;
  login: string;
  created_at: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  location: string | null;
  blog: string | null;
  twitter_username: string | null;
  company: string | null;
}

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [error, setError] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const fetchUser = async (username: string) => {
    try {
      setError(false);
      const response = await axios.get(`https://api.github.com/users/${username}`);
      setUser(response.data);
    } catch (err) {
      setError(true);
    }
  };

  useEffect(() => {
    fetchUser('octocat');
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      fetchUser(searchQuery);
    }
  };

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className="app-container">
      <div className="content-wrapper">
        
      
        <header className="header">
          <h1 className="logo">devfinder</h1>
          <button onClick={toggleTheme} className="theme-toggle-btn">
            {darkMode ? (
              <>Light <FaSun /></>
            ) : (
              <>Dark <FaMoon /></>
            )}
          </button>
        </header>

       
        <form onSubmit={handleSearch} className="search-form">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search GitHub username..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <div className="search-right-block">
            {error && <span className="error-text">No results</span>}
            <button type="submit" className="search-btn">Search</button>
          </div>
        </form>

       
        {user && (
          <main className="user-card">
        
            <img src={user.avatar_url} alt={user.login} className="desktop-avatar" />

            <div className="card-body">
            
              <div className="mobile-header-block">
                <img src={user.avatar_url} alt={user.login} className="mobile-avatar" />
                <div className="card-header-info">
                  <div>
                    <h2 className="user-name">{user.name || user.login}</h2>
                    <a href={`https://github.com/${user.login}`} target="_blank" rel="noreferrer" className="user-username">@{user.login}</a>
                  </div>
                  <p className="joined-date">{formatDate(user.created_at)}</p>
                </div>
              </div>

              <p className={`user-bio ${!user.bio ? 'no-bio' : ''}`}>
                {user.bio || 'This profile has no bio'}
              </p>

            
              <div className="stats-container">
                <div className="stat-item">
                  <h4>Repos</h4>
                  <p>{user.public_repos}</p>
                </div>
                <div className="stat-item">
                  <h4>Followers</h4>
                  <p>{user.followers}</p>
                </div>
                <div className="stat-item">
                  <h4>Following</h4>
                  <p>{user.following}</p>
                </div>
              </div>

            
              <div className="links-grid">
             
                <div className={`link-item ${!user.location ? 'not-available' : ''}`}>
                  <FaMapMarkerAlt />
                  <span>{user.location || 'Not Available'}</span>
                </div>

          
                <div className={`link-item ${!user.blog ? 'not-available' : ''}`}>
                  <FaLink />
                  {user.blog ? (
                    <a href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`} target="_blank" rel="noreferrer">{user.blog}</a>
                  ) : (
                    <span>Not Available</span>
                  )}
                </div>

             
                <div className={`link-item ${!user.twitter_username ? 'not-available' : ''}`}>
                  <FaTwitter />
                  {user.twitter_username ? (
                    <a href={`https://twitter.com/${user.twitter_username}`} target="_blank" rel="noreferrer">{user.twitter_username}</a>
                  ) : (
                    <span>Not Available</span>
                  )}
                </div>

        
                <div className={`link-item ${!user.company ? 'not-available' : ''}`}>
                  <FaBuilding />
                  <span>{user.company || 'Not Available'}</span>
                </div>
              </div>

            </div>
          </main>
        )}

      </div>
    </div>
  );
}

export default App;