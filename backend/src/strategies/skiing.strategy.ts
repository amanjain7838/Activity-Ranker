import { ActivityDayScore, DailyWeather } from '../types';
import { ActivityScoringStrategy, clamp } from './activity-strategy';

/**
 * Skiing strategy: Favors cold temperatures, snowfall, and moderate wind.
 * 
 * Scoring factors:
 * - Temperature: Ideal below 0°C, penalized above 5°C
 * - Snowfall: More snow = better conditions
 * - Wind: Light to moderate wind is acceptable, high wind is dangerous
 */
export class SkiingStrategy implements ActivityScoringStrategy {
  readonly label = 'Skiing';

  scoreDay(weather: DailyWeather): ActivityDayScore {
    const reasons: string[] = [];

    // Temperature score (0-35 points): Best below -5°C, acceptable up to 2°C
    let tempScore: number;
    const avgTemp = (weather.temperatureMax + weather.temperatureMin) / 2;
    if (avgTemp <= -5) {
      tempScore = 35;
      reasons.push('Excellent cold temperatures for snow preservation');
    } else if (avgTemp <= 0) {
      tempScore = 30;
      reasons.push('Good freezing temperatures');
    } else if (avgTemp <= 5) {
      tempScore = 15;
      reasons.push('Marginal temperatures - snow may be slushy');
    } else {
      tempScore = clamp(35 - (avgTemp - 5) * 5, 0, 10);
      reasons.push('Too warm for good skiing conditions');
    }

    // Snowfall score (0-40 points): Fresh snow is ideal
    let snowScore: number;
    if (weather.snowfallSum >= 20) {
      snowScore = 40;
      reasons.push('Heavy fresh snowfall expected');
    } else if (weather.snowfallSum >= 10) {
      snowScore = 35;
      reasons.push('Good snowfall expected');
    } else if (weather.snowfallSum >= 2) {
      snowScore = 25;
      reasons.push('Light snowfall expected');
    } else if (weather.snowfallSum > 0) {
      snowScore = 15;
      reasons.push('Trace snowfall');
    } else {
      snowScore = 5;
      reasons.push('No fresh snow expected');
    }

    // Wind score (0-25 points): Moderate wind ok, high wind dangerous
    let windScore: number;
    if (weather.windSpeedMax <= 20) {
      windScore = 25;
      reasons.push('Calm wind conditions');
    } else if (weather.windSpeedMax <= 40) {
      windScore = 18;
      reasons.push('Moderate wind - some lifts may be affected');
    } else if (weather.windSpeedMax <= 60) {
      windScore = 8;
      reasons.push('High winds - many lifts likely closed');
    } else {
      windScore = 0;
      reasons.push('Extreme winds - unsafe skiing conditions');
    }

    const score = clamp(Math.round(tempScore + snowScore + windScore), 0, 100);

    return {
      date: weather.date,
      score,
      reasoning: reasons.join('. ') + '.',
    };
  }
}
