import fetch from 'node-fetch';
import { GeoLocation, OpenMeteoGeoResult } from '../types';

const GEOCODING_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';

/**
 * Resolves a city name to geographic coordinates using Open-Meteo's geocoding API.
 * Returns the top match or throws if no results found.
 */
export async function geocodeCity(city: string): Promise<GeoLocation> {
  const params = new URLSearchParams({
    name: city,
    count: '1',
    language: 'en',
    format: 'json',
  });

  const response = await fetch(`${GEOCODING_API_URL}?${params}`);

  if (!response.ok) {
    throw new Error(`Geocoding API error: ${response.status} ${response.statusText}`);
  }

  const data = (await response.json()) as { results?: OpenMeteoGeoResult[] };

  if (!data.results || data.results.length === 0) {
    throw new Error(`No location found for "${city}". Please check the spelling and try again.`);
  }

  const result = data.results[0];

  return {
    name: result.name,
    country: result.country,
    latitude: result.latitude,
    longitude: result.longitude,
    timezone: result.timezone,
  };
}
