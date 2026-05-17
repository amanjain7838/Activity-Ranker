import { geocodeCity } from '../services/geocoding.service';
import { getWeatherForecast } from '../services/weather.service';
import { rankActivities } from '../services/ranking.service';
import { LocationForecastRanking } from '../types';

export const resolvers = {
  Query: {
    getActivityRankings: async (
      _parent: unknown,
      args: { city: string }
    ): Promise<LocationForecastRanking> => {
      const { city } = args;

      if (!city || city.trim().length === 0) {
        throw new Error('City name is required');
      }

      // Step 1: Geocode the city name to coordinates
      const location = await geocodeCity(city.trim());

      // Step 2: Fetch 7-day weather forecast
      const dailyWeather = await getWeatherForecast(location);

      // Step 3: Rank activities based on weather data
      const rankings = rankActivities(dailyWeather);

      return {
        location,
        rankings,
        queriedAt: new Date().toISOString(),
      };
    },
  },
};
