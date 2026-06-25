import React, { useState, useMemo } from 'react';
import { User, Topic } from '../types';
import { topics, totalQuestions } from '../data/questions';
import QuestionAndAnswer from './QuestionAndAnswer';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

const CATEGORIES: { label: string; ids: string[] }[] = [
  { label: 'All', ids: [] },
  {
    label: '☁️ Azure',
    ids: ['api-management', 'key-vault', 'service-bus', 'azure-functions', 'cognitive-search', 'polly-resilience', 'monitoring'],
  },
  {
    label: '⚛️ React JS',
    ids: ['react-fundamentals', 'react-hooks', 'react-routing-forms', 'react-advanced', 'react-architecture', 'csharp'],
  },
];

const SearchIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const filtered = useMemo(() => {
    const cat = CATEGORIES.find((c) => c.label === activeCategory);
    let list = topics;
    if (cat && cat.ids.length > 0) {
      list = list.filter((t) => cat.ids.includes(t.id));
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q)
      );
    }
    return list;
  }, [search, activeCategory]);

  if (selectedTopic) {
    return <QuestionAndAnswer topic={selectedTopic} onBack={() => setSelectedTopic(null)} />;
  }

  return (
    <div className="dashboard-root">
      {/* ── Navbar ── */}
      <nav className="navbar">
        <div className="navbar-left">
          <div className="brand-icon small">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
            </svg>
          </div>
          <span className="brand-name">DevHandbook</span>
        </div>

        {/* Desktop search */}
        <div className="navbar-search">
          <SearchIcon />
          <input
            type="text"
            placeholder="Search topics..."
            className="nav-search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="navbar-right">
          {/* Mobile search toggle */}
          <button
            className="nav-search-toggle"
            onClick={() => setMobileSearchOpen((o) => !o)}
            aria-label="Toggle search"
          >
            <SearchIcon />
          </button>

          <div className="user-info">
            <span className="user-name">{user.name}</span>
            <span className="user-email">{user.email}</span>
          </div>
          <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
          <button className="logout-btn" onClick={onLogout} title="Sign out">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
          </button>
        </div>
      </nav>

      {/* ── Mobile search bar ── */}
      <div className={`mobile-search-bar${mobileSearchOpen ? ' open' : ''}`}>
        <div className="mobile-search-inner">
          <SearchIcon />
          <input
            type="text"
            placeholder="Search topics..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            autoFocus={mobileSearchOpen}
          />
        </div>
      </div>

      {/* ── Hero ── */}
      <div className="dashboard-hero">
        <div className="hero-badge">✦ Welcome back</div>
        <h1 className="hero-title">Hi {user.name}, pick a topic to begin.</h1>
        <p className="hero-subtitle">
          Browse {totalQuestions} curated interview questions across {topics.length} topics. Dive in and sharpen your skills.
        </p>
        <div className="hero-stats">
          <span className="hero-stat"><strong>{topics.length}</strong> topics</span>
          <span className="hero-stat"><strong>{totalQuestions}</strong> questions</span>
        </div>
      </div>

      {/* ── Content ── */}
      <div className="dashboard-content">
        {/* Category tabs */}
        <div className="category-tabs">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.label}
              className={`cat-tab ${activeCategory === cat.label ? 'cat-tab--active' : ''}`}
              onClick={() => setActiveCategory(cat.label)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="topics-header">
          <h2 className="topics-title">Topics</h2>
          <span className="topics-count">{filtered.length} available</span>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <p>No topics match "{search}". Try a different search.</p>
          </div>
        ) : (
          <div className="topics-grid">
            {filtered.map((topic) => (
              <button
                key={topic.id}
                className="topic-card"
                onClick={() => setSelectedTopic(topic)}
              >
                <div className="card-top">
                  <div className="card-icon">{topic.icon}</div>
                  <span className="card-badge">{topic.questionCount} Qs</span>
                </div>
                <h3 className="card-title">{topic.title}</h3>
                <p className="card-desc">{topic.description}</p>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
