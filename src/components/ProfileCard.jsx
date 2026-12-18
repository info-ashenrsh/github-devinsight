
import { Code2, MapPin, Users, ExternalLink } from "lucide-react";
export default function ProfileCard({ user }) {
  return (
    <div className="profile-card">
      <div className="profile-heading">
        <span className="section-label">DEVELOPER PROFILE</span>
        <Code2 size={21} />
      </div>

      <div className="profile-main">
        <img
          src={user.avatar_url}
          alt={`${user.login} avatar`}
          className="avatar"
        />

        <div>
          <h2>{user.name || user.login}</h2>
          <p className="username">@{user.login}</p>
        </div>
      </div>

      <p className="bio">
        {user.bio || "No developer bio available."}
      </p>

      <div className="profile-details">
        {user.location && (
          <span><MapPin size={15} /> {user.location}</span>
        )}
        <span><Users size={15} /> {user.followers} followers</span>
      </div>

      <a
        href={user.html_url}
        target="_blank"
        rel="noreferrer"
        className="profile-link"
      >
        View GitHub Profile <ExternalLink size={15} />
      </a>
    </div>
  );
}
