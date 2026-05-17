import { ActivityDayScore, DailyWeather } from '../types';

/**
 * Strategy interface for scoring activities.
 * Each activity implements this interface with its own scoring logic.
 * Scores range from 0 (terrible conditions) to 100 (perfect conditions).
 */
export interface ActivityScoringStrategy {
  readonly label: string;
  scoreDay(weather: DailyWeather): ActivityDayScore;
}

/** Clamp a value between min and max */
export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
