import { useState } from 'react';
import { ActivityRanking as ActivityRankingType } from '../types';

interface ActivityRankingProps {
  ranking: ActivityRankingType;
}

function getScoreColor(score: number): string {
  if (score >= 70) return '#22c55e';
  if (score >= 45) return '#eab308';
  return '#ef4444';
}

function getScoreLabel(score: number): string {
  if (score >= 80) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 40) return 'Fair';
  if (score >= 20) return 'Poor';
  return 'Unsuitable';
}

function getActivityEmoji(activity: string): string {
  switch (activity) {
    case 'SKIING': return '⛷️';
    case 'SURFING': return '🏄';
    case 'OUTDOOR_SIGHTSEEING': return '🏛️';
    case 'INDOOR_SIGHTSEEING': return '🖼️';
    default: return '📍';
  }
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

export function ActivityRankingCard({ ranking }: ActivityRankingProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="activity-card">
      <div className="activity-header" onClick={() => setExpanded(!expanded)}>
        <div className="activity-title">
          <span className="activity-emoji">{getActivityEmoji(ranking.activity)}</span>
          <h3>{ranking.label}</h3>
        </div>
        <div className="activity-score">
          <div
            className="score-badge"
            style={{ backgroundColor: getScoreColor(ranking.overallScore) }}
          >
            {ranking.overallScore}
          </div>
          <span className="score-label">{getScoreLabel(ranking.overallScore)}</span>
        </div>
        <span className="expand-icon">{expanded ? '▾' : '▸'}</span>
      </div>

      {expanded && (
        <div className="daily-scores">
          {ranking.dailyScores.map((day) => (
            <div key={day.date} className="day-row">
              <span className="day-date">{formatDate(day.date)}</span>
              <div className="day-score-bar">
                <div
                  className="day-score-fill"
                  style={{
                    width: `${day.score}%`,
                    backgroundColor: getScoreColor(day.score),
                  }}
                />
              </div>
              <span className="day-score-value">{day.score}</span>
              <p className="day-reasoning">{day.reasoning}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
