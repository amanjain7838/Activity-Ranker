/** Supported activity types for ranking */
export enum Activity {
  SKIING = 'SKIING',
  SURFING = 'SURFING',
  OUTDOOR_SIGHTSEEING = 'OUTDOOR_SIGHTSEEING',
  INDOOR_SIGHTSEEING = 'INDOOR_SIGHTSEEING',
}

/** Geocoded location result */
export interface GeoLocation {
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

/** Daily weather data from Open-Meteo */
export interface DailyWeather {
  date: string;
  temperatureMax: number;
  temperatureMin: number;
  precipitationSum: number;
  snowfallSum: number;
  windSpeedMax: number;
  weatherCode: number;
  uvIndexMax: number;
}

/** Score for a single activity on a single day */
export interface ActivityDayScore {
  date: string;
  score: number; // 0-100
  reasoning: string;
}

/** Complete ranking for one activity across the 7-day forecast */
export interface ActivityRanking {
  activity: Activity;
  label: string;
  overallScore: number; // 0-100 average across days
  dailyScores: ActivityDayScore[];
}

/** Full response for a location query */
export interface LocationForecastRanking {
  location: GeoLocation;
  rankings: ActivityRanking[];
  queriedAt: string;
}

/** Open-Meteo geocoding API response shape */
export interface OpenMeteoGeoResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  timezone: string;
  country_code: string;
  admin1?: string;
}

/** Open-Meteo forecast API response shape */
export interface OpenMeteoForecastResponse {
  latitude: number;
  longitude: number;
  timezone: string;
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_sum: number[];
    snowfall_sum: number[];
    wind_speed_10m_max: number[];
    weather_code: number[];
    uv_index_max: number[];
  };
}
