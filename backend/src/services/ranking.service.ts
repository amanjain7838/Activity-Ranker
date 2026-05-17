import { Activity, ActivityRanking, DailyWeather } from '../types';
import { ActivityScoringStrategy } from '../strategies/activity-strategy';
import { SkiingStrategy } from '../strategies/skiing.strategy';
import { SurfingStrategy } from '../strategies/surfing.strategy';
import { OutdoorSightseeingStrategy } from '../strategies/outdoor-sightseeing.strategy';
import { IndoorSightseeingStrategy } from '../strategies/indoor-sightseeing.strategy';

/**
 * Registry of activity scoring strategies.
 * New activities can be added by implementing ActivityScoringStrategy
 * and registering them here.
 */
const strategyRegistry = new Map<Activity, ActivityScoringStrategy>([
  [Activity.SKIING, new SkiingStrategy()],
  [Activity.SURFING, new SurfingStrategy()],
  [Activity.OUTDOOR_SIGHTSEEING, new OutdoorSightseeingStrategy()],
  [Activity.INDOOR_SIGHTSEEING, new IndoorSightseeingStrategy()],
]);

/**
 * Computes activity rankings for each activity across all forecast days.
 * Uses the Strategy pattern - each activity has independent scoring logic.
 */
export function rankActivities(dailyWeather: DailyWeather[]): ActivityRanking[] {
  const rankings: ActivityRanking[] = [];

  for (const [activity, strategy] of strategyRegistry) {
    const dailyScores = dailyWeather.map((day) => strategy.scoreDay(day));
    const overallScore = Math.round(
      dailyScores.reduce((sum, ds) => sum + ds.score, 0) / dailyScores.length
    );

    rankings.push({
      activity,
      label: strategy.label,
      overallScore,
      dailyScores,
    });
  }

  // Sort by overall score descending (most desirable first)
  rankings.sort((a, b) => b.overallScore - a.overallScore);

  return rankings;
}
