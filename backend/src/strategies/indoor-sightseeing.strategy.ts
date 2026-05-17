import { ActivityDayScore, DailyWeather } from '../types';
import { ActivityScoringStrategy, clamp } from './activity-strategy';

/**
 * Indoor Sightseeing strategy: Inversely correlated with outdoor conditions.
 * Bad weather makes indoor activities more appealing (museums, galleries, etc.).
 * 
 * Scoring factors:
 * - Poor outdoor weather increases indoor appeal
 * - Extreme temperatures drive people indoors
 * - Heavy precipitation makes indoor the logical choice
 * - A baseline score ensures indoor activities are always somewhat viable
 */
export class IndoorSightseeingStrategy implements ActivityScoringStrategy {
  readonly label = 'Indoor Sightseeing';

  scoreDay(weather: DailyWeather): ActivityDayScore {
    const reasons: string[] = [];

    // Base score: Indoor activities are always available (30 points baseline)
    let baseScore = 30;
    reasons.push('Indoor venues available regardless of weather');

    // Bad weather bonus (0-30 points): Worse weather = more reason to go indoors
    let weatherBonus: number;
    if (weather.weatherCode >= 95) {
      weatherBonus = 30;
      reasons.push('Thunderstorms make indoor activities the clear choice');
    } else if (weather.weatherCode >= 61) {
      weatherBonus = 25;
      reasons.push('Heavy rain - great day for museums and galleries');
    } else if (weather.weatherCode >= 51) {
      weatherBonus = 18;
      reasons.push('Rain encourages indoor exploration');
    } else if (weather.weatherCode >= 45) {
      weatherBonus = 12;
      reasons.push('Foggy conditions favor indoor activities');
    } else if (weather.weatherCode <= 1) {
      weatherBonus = 0;
      reasons.push('Beautiful weather - you might prefer being outdoors');
    } else {
      weatherBonus = 5;
      reasons.push('Mixed conditions');
    }

    // Temperature extreme bonus (0-20 points)
    let tempBonus: number;
    const avgTemp = (weather.temperatureMax + weather.temperatureMin) / 2;
    if (avgTemp < 0 || avgTemp > 35) {
      tempBonus = 20;
      reasons.push('Extreme temperatures make indoor comfort appealing');
    } else if (avgTemp < 5 || avgTemp > 32) {
      tempBonus = 14;
      reasons.push('Uncomfortable outdoor temperature');
    } else if (avgTemp >= 15 && avgTemp <= 25) {
      tempBonus = 0;
      // Don't add a reason - comfortable temps don't help indoor case
    } else {
      tempBonus = 5;
      reasons.push('Moderate temperatures');
    }

    // Precipitation bonus (0-20 points)
    let precipBonus: number;
    if (weather.precipitationSum > 10) {
      precipBonus = 20;
      reasons.push('Heavy precipitation - stay dry indoors');
    } else if (weather.precipitationSum > 5) {
      precipBonus = 14;
      reasons.push('Notable precipitation expected');
    } else if (weather.precipitationSum > 1) {
      precipBonus = 7;
      reasons.push('Light precipitation');
    } else {
      precipBonus = 0;
    }

    const score = clamp(Math.round(baseScore + weatherBonus + tempBonus + precipBonus), 0, 100);

    return {
      date: weather.date,
      score,
      reasoning: reasons.join('. ') + '.',
    };
  }
}
