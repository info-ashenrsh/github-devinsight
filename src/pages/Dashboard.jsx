
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Users,
  BookOpen,
  Star,
  GitFork,
  Activity,
  RefreshCw,
  Code2,
  MapPin,
  ExternalLink,
  GitCompareArrows,
  Filter,
  ArrowUpDown,
  CircleDot,
} from "lucide-react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";

import {
  getUserProfile,
  getUserRepositories,
  getUserEvents,
  getRepositoryDetails,
} from "../services/githubApi";

const CHART_COLORS = [
  "#8b5cf6",
  "#06b6d4",
  "#10b981",
  "#f59e0b",
  "#ec4899",
  "#6366f1",
  "#14b8a6",
  "#f97316",
];

function formatNumber(value = 0) {
  return Number(value).toLocaleString();
}

function formatDate(date) {
  if (!date) return "Unknown";

  return new Date(date).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function StatCard({ title, value, icon: Icon, description }) {
  return (
    <article className="stat-card">
      <div className="stat-card-top">
        <span>{title}</span>
        <div className="stat-icon">
          <Icon size={19} />
        </div>
      </div>
      <strong>{formatNumber(value)}</strong>
      <p>{description}</p>
    </article>
  );
}

function DeveloperProfile({ user }) {
  if (!user) return null;

  return (
    <section className="profile-card">
      <div className="profile-main">
        <img
          className="profile-avatar"
          src={user.avatar_url}
          alt={`${user.login}'s avatar`}
        />

        <div className="profile-info">
          <span className="section-label">GITHUB DEVELOPER</span>
          <h2>{user.name || user.login}</h2>
          <a
            href={user.html_url}
            target="_blank"
            rel="noreferrer"
            className="profile-username"
          >
            @{user.login} <ExternalLink size={14} />
          </a>
          <p>{user.bio || "This developer has not added a bio yet."}</p>

          {user.location && (
            <span className="profile-location">
              <MapPin size={15} /> {user.location}
            </span>
          )}
        </div>
      </div>

      <div className="profile-footer">
        <span><Users size={16} /> {formatNumber(user.followers)} followers</span>
        <span><Users size={16} /> {formatNumber(user.following)} following</span>
        <span><BookOpen size={16} /> {formatNumber(user.public_repos)} public repos</span>
      </div>
    </section>
  );
}

function RepositoryCard({ repo }) {
  return (
    <article className="repository-card">
      <div className="repository-title-row">
        <div className="repository-name">
          <Code2 size={18} />
          <a href={repo.html_url} target="_blank" rel="noreferrer">
            {repo.name}
          </a>
        </div>
        <a
          className="external-link"
          href={repo.html_url}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${repo.name} on GitHub`}
        >
          <ExternalLink size={16} />
        </a>
      </div>

      <p className="repository-description">
        {repo.description || "No description provided."}
      </p>

      <div className="repository-meta">
        {repo.language && (
          <span className="language-tag">
            <span className="language-dot" />
            {repo.language}
          </span>
        )}
        <span><Star size={14} /> {formatNumber(repo.stargazers_count)}</span>
        <span><GitFork size={14} /> {formatNumber(repo.forks_count)}</span>
        <span><CircleDot size={14} /> {formatNumber(repo.open_issues_count)}</span>
      </div>

      <div className="repository-updated">
        Updated {formatDate(repo.updated_at)}
      </div>
    </article>
  );
}

function ActivityItem({ event }) {
  const eventText = {
    PushEvent: "Pushed commits to",
    CreateEvent: "Created",
    DeleteEvent: "Deleted",
    WatchEvent: "Starred",
    ForkEvent: "Forked",
    IssuesEvent: "Updated an issue in",
    PullRequestEvent: "Updated a pull request in",
    IssueCommentEvent: "Commented on an issue in",
    PublicEvent: "Made public",
  };

  return (
    <div className="activity-item">
      <div className="activity-icon">
        <Activity size={16} />
      </div>
      <div className="activity-content">
        <p>
          {eventText[event.type] || event.type}
          {" "}
          <a
            href={`https://github.com/${event.repo.name}`}
            target="_blank"
            rel="noreferrer"
          >
            {event.repo.name}
          </a>
        </p>
        <span>{formatDate(event.created_at)}</span>
      </div>
    </div>
  );
}

function ComparisonCard({ repo }) {
  return (
    <article className="comparison-card">
      <div className="comparison-card-heading">
        <div>
          <span className="section-label">REPOSITORY</span>
          <h3>{repo.full_name}</h3>
        </div>
        <a href={repo.html_url} target="_blank" rel="noreferrer">
          <ExternalLink size={17} />
        </a>
      </div>

      <p className="comparison-description">
        {repo.description || "No description available."}
      </p>

      <div className="comparison-stat">
        <span><Star size={15} /> Stars</span>
        <strong>{formatNumber(repo.stargazers_count)}</strong>
      </div>
      <div className="comparison-stat">
        <span><GitFork size={15} /> Forks</span>
        <strong>{formatNumber(repo.forks_count)}</strong>
      </div>
      <div className="comparison-stat">
        <span><Users size={15} /> Watchers</span>
        <strong>{formatNumber(repo.subscribers_count)}</strong>
      </div>
      <div className="comparison-stat">
        <span><CircleDot size={15} /> Open issues</span>
        <strong>{formatNumber(repo.open_issues_count)}</strong>
      </div>
      <div className="comparison-stat">
        <span><Code2 size={15} /> Language</span>
        <strong>{repo.language || "Not specified"}</strong>
      </div>
      <div className="comparison-stat">
        <span>Size</span>
        <strong>{formatNumber(repo.size)} KB</strong>
      </div>
    </article>
  );
}

export default function Dashboard() {
  const [username, setUsername] = useState("octocat");
  const [searchValue, setSearchValue] = useState("octocat");

  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [events, setEvents] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [sortBy, setSortBy] = useState("updated");
  const [languageFilter, setLanguageFilter] = useState("All");

  const [repoOne, setRepoOne] = useState("");
  const [repoTwo, setRepoTwo] = useState("");
  const [comparison, setComparison] = useState(null);
  const [compareLoading, setCompareLoading] = useState(false);
  const [compareError, setCompareError] = useState("");

  async function loadDeveloper(name) {
    const cleanName = name.trim();

    if (!cleanName) {
      setError("Please enter a GitHub username.");
      return;
    }

    const usernamePattern =
      /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/;

    if (!usernamePattern.test(cleanName)) {
      setError("Please enter a valid GitHub username.");
      return;
    }

    setLoading(true);
    setError("");
    setUser(null);
    setRepos([]);
    setEvents([]);

    try {
      const [profileData, repositoryData, eventData] = await Promise.all([
        getUserProfile(cleanName),
        getUserRepositories(cleanName),
        getUserEvents(cleanName),
      ]);

      setUser(profileData);
      setRepos(repositoryData);
      setEvents(eventData);
      setUsername(cleanName);
      setSearchValue(cleanName);
      setLanguageFilter("All");
    } catch (err) {
      setError(err.message || "Unable to load GitHub data.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDeveloper("octocat");
  }, []);

  const totalStars = useMemo(
    () => repos.reduce((total, repo) => total + repo.stargazers_count, 0),
    [repos]
  );

  const totalForks = useMemo(
    () => repos.reduce((total, repo) => total + repo.forks_count, 0),
    [repos]
  );

  const availableLanguages = useMemo(() => {
    const languages = [
      ...new Set(repos.map((repo) => repo.language).filter(Boolean)),
    ].sort();

    return ["All", ...languages];
  }, [repos]);

  const filteredRepos = useMemo(() => {
    const result = repos.filter(
      (repo) =>
        languageFilter === "All" || repo.language === languageFilter
    );

    return result.sort((a, b) => {
      if (sortBy === "stars") {
        return b.stargazers_count - a.stargazers_count;
      }

      if (sortBy === "forks") {
        return b.forks_count - a.forks_count;
      }

      return new Date(b.updated_at) - new Date(a.updated_at);
    });
  }, [repos, languageFilter, sortBy]);

  const languageData = useMemo(() => {
    const counts = {};

    repos.forEach((repo) => {
      if (repo.language) {
        counts[repo.language] = (counts[repo.language] || 0) + 1;
      }
    });

    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8);
  }, [repos]);

  async function handleSearch(event) {
    event.preventDefault();
    await loadDeveloper(searchValue);
  }

  async function compareRepositories(event) {
    event.preventDefault();

    setCompareError("");
    setComparison(null);

    function parseRepository(value) {
      const parts = value.trim().split("/");

      if (
        parts.length !== 2 ||
        !parts[0] ||
        !parts[1] ||
        parts.some((part) => /\s/.test(part))
      ) {
        throw new Error("Enter repositories using owner/repository format.");
      }

      return parts;
    }

    try {
      const [ownerOne, nameOne] = parseRepository(repoOne);
      const [ownerTwo, nameTwo] = parseRepository(repoTwo);

      setCompareLoading(true);

      const [firstRepo, secondRepo] = await Promise.all([
        getRepositoryDetails(ownerOne, nameOne),
        getRepositoryDetails(ownerTwo, nameTwo),
      ]);

      setComparison([firstRepo, secondRepo]);
    } catch (err) {
      setCompareError(err.message || "Unable to compare these repositories.");
    } finally {
      setCompareLoading(false);
    }
  }

  return (
    <main className="dashboard">
      <section className="dashboard-heading">
        <div>
          <span className="section-label">GITHUB DEVELOPER INSIGHTS</span>
          <h1>Developer Dashboard</h1>
          <p>Explore GitHub profiles, repository statistics, and activity.</p>
        </div>

        <button
          className="refresh-button"
          onClick={() => loadDeveloper(username)}
          disabled={loading}
        >
          <RefreshCw size={16} className={loading ? "spin" : ""} />
          Refresh
        </button>
      </section>

      <form className="search-form" onSubmit={handleSearch}>
        <Search size={19} />
        <input
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
          placeholder="Enter a GitHub username..."
          aria-label="GitHub username"
        />
        <button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Search"}
        </button>
      </form>

      {error && (
        <div className="error-message" role="alert">
          {error}
        </div>
      )}

      {loading && (
        <div className="loading-state">
          <div className="loading-spinner" />
          <p>Loading GitHub developer data...</p>
        </div>
      )}

      {!loading && user && (
        <>
          <DeveloperProfile user={user} />

          <section className="stats-grid">
            <StatCard
              title="Public Repositories"
              value={user.public_repos}
              icon={BookOpen}
              description="Public projects"
            />
            <StatCard
              title="Total Stars"
              value={totalStars}
              icon={Star}
              description="Stars across loaded repositories"
            />
            <StatCard
              title="Total Forks"
              value={totalForks}
              icon={GitFork}
              description="Forks across loaded repositories"
            />
            <StatCard
              title="Followers"
              value={user.followers}
              icon={Users}
              description="GitHub followers"
            />
          </section>

          <section className="analytics-grid">
            <article className="panel language-panel">
              <div className="panel-heading">
                <div>
                  <span className="section-label">CODE BREAKDOWN</span>
                  <h2>Language Analytics</h2>
                </div>
                <Code2 size={20} />
              </div>

              {languageData.length > 0 ? (
                <>
                  <div className="chart-container">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={languageData}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          innerRadius={58}
                          outerRadius={95}
                          paddingAngle={4}
                        >
                          {languageData.map((entry, index) => (
                            <Cell
                              key={entry.name}
                              fill={CHART_COLORS[index % CHART_COLORS.length]}
                            />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="language-legend">
                    {languageData.map((language, index) => (
                      <div className="legend-item" key={language.name}>
                        <span
                          className="legend-dot"
                          style={{
                            backgroundColor:
                              CHART_COLORS[index % CHART_COLORS.length],
                          }}
                        />
                        <span>{language.name}</span>
                        <strong>{language.value}</strong>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <p className="empty-state">
                  No programming language data is available.
                </p>
              )}
            </article>

            <article className="panel overview-panel">
              <div className="panel-heading">
                <div>
                  <span className="section-label">PROFILE OVERVIEW</span>
                  <h2>Developer Summary</h2>
                </div>
                <Activity size={20} />
              </div>

              <div className="overview-row">
                <span>GitHub username</span>
                <strong>@{user.login}</strong>
              </div>
              <div className="overview-row">
                <span>Account created</span>
                <strong>{formatDate(user.created_at)}</strong>
              </div>
              <div className="overview-row">
                <span>Public repositories</span>
                <strong>{formatNumber(user.public_repos)}</strong>
              </div>
              <div className="overview-row">
                <span>Public gists</span>
                <strong>{formatNumber(user.public_gists)}</strong>
              </div>
              <div className="overview-row">
                <span>Following</span>
                <strong>{formatNumber(user.following)}</strong>
              </div>

              <a
                className="github-profile-link"
                href={user.html_url}
                target="_blank"
                rel="noreferrer"
              >
                View GitHub Profile <ExternalLink size={15} />
              </a>
            </article>
          </section>

          <section className="repositories-section">
            <div className="panel-heading repositories-heading">
              <div>
                <span className="section-label">PROJECT EXPLORER</span>
                <h2>Repositories</h2>
                <p>Browse and organize this developer's public repositories.</p>
              </div>
              <span className="repository-count">
                {filteredRepos.length} repositories
              </span>
            </div>

            <div className="repo-controls">
              <label>
                <Filter size={16} />
                <select
                  value={languageFilter}
                  onChange={(event) => setLanguageFilter(event.target.value)}
                  aria-label="Filter repositories by language"
                >
                  {availableLanguages.map((language) => (
                    <option key={language} value={language}>
                      {language === "All" ? "All Languages" : language}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                <ArrowUpDown size={16} />
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  aria-label="Sort repositories"
                >
                  <option value="updated">Recently Updated</option>
                  <option value="stars">Most Stars</option>
                  <option value="forks">Most Forks</option>
                </select>
              </label>
            </div>

            {filteredRepos.length > 0 ? (
              <div className="repository-grid">
                {filteredRepos.slice(0, 12).map((repo) => (
                  <RepositoryCard key={repo.id} repo={repo} />
                ))}
              </div>
            ) : (
              <p className="empty-state">
                No repositories match the selected language.
              </p>
            )}
          </section>

          <section className="comparison-section panel">
            <div className="panel-heading">
              <div>
                <span className="section-label">REPOSITORY ANALYTICS</span>
                <h2>Compare Repositories</h2>
                <p>Compare statistics from any two public GitHub repositories.</p>
              </div>
              <GitCompareArrows size={22} />
            </div>

            <form className="comparison-form" onSubmit={compareRepositories}>
              <input
                value={repoOne}
                onChange={(event) => setRepoOne(event.target.value)}
                placeholder="owner/repository-one"
                aria-label="First repository"
                required
              />

              <span className="versus">VS</span>

              <input
                value={repoTwo}
                onChange={(event) => setRepoTwo(event.target.value)}
                placeholder="owner/repository-two"
                aria-label="Second repository"
                required
              />

              <button type="submit" disabled={compareLoading}>
                {compareLoading ? "Comparing..." : "Compare"}
              </button>
            </form>

            <p className="comparison-hint">
              Example: facebook/react and vuejs/core
            </p>

            {compareError && (
              <div className="error-message" role="alert">
                {compareError}
              </div>
            )}

            {comparison && (
              <div className="comparison-grid">
                {comparison.map((repo) => (
                  <ComparisonCard key={repo.id} repo={repo} />
                ))}
              </div>
            )}
          </section>

          <section className="activity-section panel">
            <div className="panel-heading">
              <div>
                <span className="section-label">LATEST UPDATES</span>
                <h2>Recent Activity</h2>
              </div>
              <Activity size={20} />
            </div>

            {events.length > 0 ? (
              <div className="activity-list">
                {events.slice(0, 8).map((event) => (
                  <ActivityItem key={event.id} event={event} />
                ))}
              </div>
            ) : (
              <p className="empty-state">No recent public activity found.</p>
            )}
          </section>
        </>
      )}

      <footer className="dashboard-footer">
        <span>DevInsight</span>
        <span>Powered by the GitHub REST API</span>
      </footer>
    </main>
  );
}
