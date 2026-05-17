import { ActivityDayScore, DailyWeather } from '../types';
import { ActivityScoringStrategy, clamp } from './activity-strategy';

/**
 * Surfing strategy: Favors moderate wind (creates waves), mild temperatures,
 * and no thunderstorms.
 * 
 * Scoring factors:
 * - Wind: Moderate wind creates good waves, too little = flat, too much = dangerous
 * - Temperature: Mild to warm preferred for comfort
 * - Weather conditions: Thunderstorms are dangerous, light rain is acceptable
 * 
 * Note: Open-Meteo's free tier doesn't provide wave/swell data.
 * Wind speed is used as a proxy for wave conditions.
 */
export class SurfingStrategy implements ActivityScoringStrategy {
  readonly label = 'Surfing';

  scoreDay(weather: DailyWeather): ActivityDayScore {
    const reasons: string[] = [];

    // Wind score (0-40 points): Moderate offshore wind is ideal for surfing
    let windScore: number;
    if (weather.windSpeedMax >= 15 && weather.windSpeedMax <= 35) {
      windScore = 40;
      reasons.push('Ideal wind conditions for wave formation');
    } else if (weather.windSpeedMax >= 10 && weather.windSpeedMax <= 45) {
      windScore = 30;
      reasons.push('Acceptable wind for surfing');
    } else if (weather.windSpeedMax < 10) {
      windScore = 10;
      reasons.push('Very light wind - likely flat conditions');
    } else {
      windScore = 5;
      reasons.push('Dangerously high winds');
    }

    // Temperature score (0-35 points): Warmer is better for water activities
    let tempScore: number;
    if (weather.temperatureMax >= 22 && weather.temperatureMax <= 32) {
      tempScore = 35;
      reasons.push('Comfortable warm temperatures');
    } else if (weather.temperatureMax >= 16) {
      tempScore = 25;
      reasons.push('Mild temperatures - wetsuit recommended');
    } else if (weather.temperatureMax >= 10) {
      tempScore = 12;
      reasons.push('Cold - thick wetsuit required');
    } else {
      tempScore = 3;
      reasons.push('Very cold for water activities');
    }

    // Weather condition score (0-25 points): Thunderstorms are dangerous
    let conditionScore: number;
    // Weather codes: 0-3 clear/cloudy, 45-48 fog, 51-67 rain, 71-77 snow, 80-82 showers, 95-99 thunderstorm
    if (weather.weatherCode <= 3) {
      conditionScore = 25;
      reasons.push('Clear skies');
    } else if (weather.weatherCode <= 48) {
      conditionScore = 20;
      reasons.push('Overcast but safe');
    } else if (weather.weatherCode <= 67) {
      conditionScore = 15;
      reasons.push('Rain expected - still surfable');
    } else if (weather.weatherCode >= 95) {
      conditionScore = 0;
      reasons.push('Thunderstorms - unsafe for water activities');
    } else {
      conditionScore = 10;
      reasons.push('Poor weather conditions');
    }

    const score = clamp(Math.round(windScore + tempScore + conditionScore), 0, 100);

    return {
      date: weather.date,
      score,
      reasoning: reasons.join('. ') + '.',
    };
  }
}
