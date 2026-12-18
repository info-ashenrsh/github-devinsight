
import { Code2, Star, GitFork, CircleDot, ExternalLink } from "lucide-react";
export default function RepositoryCard({ repo }) {
  return (
    <div className="repo-card">
      <div className="repo-title">
        <Code2 size={19} />
        <a href={repo.html_url} target="_blank" rel="noreferrer">
          {repo.name}
        </a>
        <ExternalLink size={14} className="external-icon" />
      </div>

      <p className="repo-description">
        {repo.description || "No description provided."}
      </p>

      <div className="repo-footer">
        <span className="repo-language">
          <span
            className="language-dot"
            style={{ background: "#a78bfa" }}
          />
          {repo.language || "Other"}
        </span>

        <span><Star size={15} /> {repo.stargazers_count}</span>
        <span><GitFork size={15} /> {repo.forks_count}</span>
        <span><CircleDot size={15} /> {repo.open_issues_count}</span>
      </div>
    </div>
  );
}
