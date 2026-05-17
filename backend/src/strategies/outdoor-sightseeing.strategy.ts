import { ActivityDayScore, DailyWeather } from '../types';
import { ActivityScoringStrategy, clamp } from './activity-strategy';

/**
 * Outdoor Sightseeing strategy: Favors mild temperatures, clear skies,
 * low precipitation, and gentle wind.
 * 
 * Scoring factors:
 * - Weather clarity: Clear/partly cloudy is ideal
 * - Temperature: Comfortable range (15-25°C)
 * - Precipitation: Dry conditions strongly preferred
 * - Wind: Light wind preferred for walking comfort
 */
export class OutdoorSightseeingStrategy implements ActivityScoringStrategy {
  readonly label = 'Outdoor Sightseeing';

  scoreDay(weather: DailyWeather): ActivityDayScore {
    const reasons: string[] = [];

    // Weather clarity score (0-30 points)
    let clarityScore: number;
    if (weather.weatherCode <= 1) {
      clarityScore = 30;
      reasons.push('Clear skies - perfect for outdoor exploration');
    } else if (weather.weatherCode <= 3) {
      clarityScore = 25;
      reasons.push('Partly cloudy - still great for sightseeing');
    } else if (weather.weatherCode <= 48) {
      clarityScore = 18;
      reasons.push('Overcast or foggy');
    } else if (weather.weatherCode <= 55) {
      clarityScore = 10;
      reasons.push('Light rain expected');
    } else {
      clarityScore = 3;
      reasons.push('Heavy precipitation - poor outdoor visibility');
    }

    // Temperature comfort score (0-30 points)
    let tempScore: number;
    const avgTemp = (weather.temperatureMax + weather.temperatureMin) / 2;
    if (avgTemp >= 15 && avgTemp <= 25) {
      tempScore = 30;
      reasons.push('Ideal comfortable temperature range');
    } else if (avgTemp >= 10 && avgTemp <= 30) {
      tempScore = 22;
      reasons.push('Acceptable temperature for walking');
    } else if (avgTemp >= 5 && avgTemp <= 35) {
      tempScore = 12;
      reasons.push('Temperature may be uncomfortable for extended outdoor time');
    } else {
      tempScore = 4;
      reasons.push('Extreme temperatures - limit outdoor exposure');
    }

    // Precipitation score (0-20 points)
    let precipScore: number;
    if (weather.precipitationSum === 0) {
      precipScore = 20;
      reasons.push('Dry conditions');
    } else if (weather.precipitationSum <= 2) {
      precipScore = 14;
      reasons.push('Very light precipitation possible');
    } else if (weather.precipitationSum <= 8) {
      precipScore = 7;
      reasons.push('Moderate rain expected - bring an umbrella');
    } else {
      precipScore = 2;
      reasons.push('Heavy precipitation - outdoor activities will be disrupted');
    }

    // Wind score (0-20 points)
    let windScore: number;
    if (weather.windSpeedMax <= 15) {
      windScore = 20;
      reasons.push('Calm and pleasant breeze');
    } else if (weather.windSpeedMax <= 30) {
      windScore = 14;
      reasons.push('Noticeable wind');
    } else if (weather.windSpeedMax <= 50) {
      windScore = 7;
      reasons.push('Strong winds may be uncomfortable');
    } else {
      windScore = 2;
      reasons.push('Very strong winds - outdoor movement difficult');
    }

    const score = clamp(Math.round(clarityScore + tempScore + precipScore + windScore), 0, 100);

    return {
      date: weather.date,
      score,
      reasoning: reasons.join('. ') + '.',
    };
  }
}
