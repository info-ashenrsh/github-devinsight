
import { TrendingUp } from "lucide-react";

export default function StatsCard({ title, value, icon: Icon, description }) {
  return (
    <div className="stats-card">
      <div className="stats-top">
        <span>{title}</span>
        <div className="stats-icon">
          <Icon size={20} />
        </div>
      </div>

      <h2>{value}</h2>

      <div className="stats-description">
        <TrendingUp size={14} />
        <span>{description}</span>
      </div>
    </div>
  );
}
