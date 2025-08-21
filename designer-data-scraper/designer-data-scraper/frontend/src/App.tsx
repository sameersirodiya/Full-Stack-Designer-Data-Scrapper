import React, { useState, useEffect } from 'react';
import axios from 'axios';
import StatsChart from './chart';
import { ScrapeResult, Stats } from './types';

const API = '/api';

function App() {
  const [token, setToken] = useState<string>('');
  const [results, setResults] = useState<ScrapeResult[]>([]);
  const [stats, setStats] = useState<Stats>({ total: 0, avgEngagement: 0, trendScore: 0 });
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [loading, setLoading] = useState(false);
  const [authInputs, setAuthInputs] = useState({ username: '', password: '' });

  useEffect(() => {
    const saved = localStorage.getItem('token');
    if (saved) setToken(saved);
  }, []);

  useEffect(() => {
    if (token) {
      axios.get(`${API}/scrape/results`, { headers: { Authorization: `Bearer ${token}` } }).then(r => setResults(r.data));
      axios.get(`${API}/scrape/stats`, { headers: { Authorization: `Bearer ${token}` } }).then(r => setStats(r.data));
    }
  }, [token]);

  const register = async () => {
    await axios.post(`${API}/auth/register`, authInputs);
    await login();
  };

  const login = async () => {
    const res = await axios.post(`${API}/auth/login`, authInputs);
    setToken(res.data.token);
    localStorage.setItem('token', res.data.token);
  };

  const scrapeWebsite = async (url: string, dataType: string) => {
    setLoading(true);
    try {
      const res = await axios.post(`${API}/scrape/website`, { url, dataType }, { headers: { Authorization: `Bearer ${token}` } });
      setResults([res.data, ...results]);
    } finally {
      setLoading(false);
    }
  };

  const analyzeSocial = async (platform: string, usernameOrId: string) => {
    const payload = { username: usernameOrId, profileId: usernameOrId };
    const res = await axios.post(`${API}/social/${platform}`, payload, { headers: { Authorization: `Bearer ${token}` } });
    setResults([res.data, ...results]);
  };

  const exportData = async (format: 'csv' | 'json') => {
    const res = await axios.get(`${API}/scrape/export/${format}`, {
      headers: { Authorization: `Bearer ${token}` },
      responseType: 'blob'
    });
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `design-results.${format}`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const clearResults = async () => {
    await axios.delete(`${API}/scrape/clear`, { headers: { Authorization: `Bearer ${token}` } });
    setResults([]);
    setStats({ total: 0, avgEngagement: 0, trendScore: 0 });
  };

  return (
    <div className={`app theme-${theme}`} style={{ fontFamily: 'sans-serif', padding: 20 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Designer Data Scraper</h1>
        <div>
          <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
            Switch to {theme === 'light' ? 'Dark' : 'Light'} Theme
          </button>
        </div>
      </header>

      <section style={{ margin: '20px 0', display: 'flex', gap: 8 }}>
        <input placeholder="Username" value={authInputs.username} onChange={e => setAuthInputs({ ...authInputs, username: e.target.value })} />
        <input placeholder="Password" type="password" value={authInputs.password} onChange={e => setAuthInputs({ ...authInputs, password: e.target.value })} />
        <button onClick={register}>Register</button>
        <button onClick={login}>Login</button>
      </section>

      <main>
        <section style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <input type="url" placeholder="Website URL" id="websiteUrl" />
          <select id="websiteData">
            <option value="colors">Color Palette</option>
            <option value="fonts">Typography</option>
            <option value="images">Images</option>
            <option value="layout">Layout Structure</option>
            <option value="text">Content Text</option>
          </select>
          <button
            onClick={() => {
              const url = (document.getElementById('websiteUrl') as HTMLInputElement).value;
              const dataType = (document.getElementById('websiteData') as HTMLSelectElement).value;
              scrapeWebsite(url, dataType);
            }}
          >
            Analyze Website
          </button>
        </section>

        <section style={{ marginTop: 20 }}>
          <h2>Social Media Analysis</h2>
          <input type="text" id="socialUsername" placeholder="Username or Profile ID" />
          <select id="socialPlatform">
            <option value="instagram">Instagram</option>
            <option value="twitter">Twitter</option>
            <option value="linkedin">LinkedIn</option>
          </select>
          <button
            onClick={() => {
              const platform = (document.getElementById('socialPlatform') as HTMLSelectElement).value;
              const username = (document.getElementById('socialUsername') as HTMLInputElement).value;
              analyzeSocial(platform, username);
            }}
          >
            Analyze Social
          </button>
        </section>

        <section style={{ margin: '20px 0' }}>
          <StatsChart stats={stats} />
        </section>

        <section style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => exportData('json')}>Export JSON</button>
          <button onClick={() => exportData('csv')}>Export CSV</button>
          <button onClick={clearResults}>Clear Results</button>
        </section>

        <section style={{ marginTop: 20 }}>
          {loading ? <p>Loading...</p> : results.map((r, i) => (
            <div key={i} className="result-item" style={{ border: '1px solid #ddd', padding: 12, borderRadius: 8, marginBottom: 8 }}>
              <h4>{r.title || `${r.platform} Insights`}</h4>
              {r.description && <p>{r.description}</p>}
              {r.insights && <p>{r.insights}</p>}
              {r.url && <p>{r.url}</p>}
              {'username' in r && r.username && <p>User: {r.username}</p>}
              {'totalTweets' in r && r.totalTweets !== undefined && <p>Tweets: {r.totalTweets}</p>}
              {'avgLikes' in r && r.avgLikes !== undefined && <p>Avg Likes: {r.avgLikes}</p>}
              {'avgRetweets' in r && r.avgRetweets !== undefined && <p>Avg Retweets: {r.avgRetweets}</p>}
              {'totalPosts' in r && r.totalPosts !== undefined && <p>Posts: {r.totalPosts}</p>}
              {'avgComments' in r && r.avgComments !== undefined && <p>Avg Comments: {r.avgComments}</p>}
              {'samplePost' in r && r.samplePost && <p>Sample: {r.samplePost}</p>}
              {r.engagement !== undefined && <p>{r.engagement}% {r.trending ? 'Trending' : ''}</p>}
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;
