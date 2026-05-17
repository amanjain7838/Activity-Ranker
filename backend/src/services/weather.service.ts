import fetch from 'node-fetch';
import { DailyWeather, GeoLocation, OpenMeteoForecastResponse } from '../types';

const FORECAST_API_URL = 'https://api.open-meteo.com/v1/forecast';

/**
 * Fetches the 7-day weather forecast for a given location from Open-Meteo.
 * Returns structured daily weather data used by the ranking strategies.
 */
export async function getWeatherForecast(location: GeoLocation): Promise<DailyWeather[]> {
  const params = new URLSearchParams({
    latitude: location.latitude.toString(),
    longitude: location.longitude.toString(),
    daily: [
      'temperature_2m_max',
      'temperature_2m_min',
      'precipitation_sum',
      'snowfall_sum',
      'wind_speed_10m_max',
      'weather_code',
      'uv_index_max',
    ].join(','),
    timezone: location.timezone || 'auto',
    forecast_days: '7',
  });

  const response = await fetch(`${FORECAST_API_URL}?${params}`);

  if (!response.ok) {
    throw new Error(`Weather API error: ${response.status} ${response.statusText}`);
  }

  const data = (await response.json()) as OpenMeteoForecastResponse;

  return data.daily.time.map((date, index) => ({
    date,
    temperatureMax: data.daily.temperature_2m_max[index],
    temperatureMin: data.daily.temperature_2m_min[index],
    precipitationSum: data.daily.precipitation_sum[index],
    snowfallSum: data.daily.snowfall_sum[index],
    windSpeedMax: data.daily.wind_speed_10m_max[index],
    weatherCode: data.daily.weather_code[index],
    uvIndexMax: data.daily.uv_index_max[index],
  }));
}
