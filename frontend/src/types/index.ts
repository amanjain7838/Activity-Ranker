export interface GeoLocation {
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

export interface ActivityDayScore {
  date: string;
  score: number;
  reasoning: string;
}

export interface ActivityRanking {
  activity: string;
  label: string;
  overallScore: number;
  dailyScores: ActivityDayScore[];
}

export interface LocationForecastRanking {
  location: GeoLocation;
  rankings: ActivityRanking[];
  queriedAt: string;
}

export interface GetActivityRankingsResponse {
  getActivityRankings: LocationForecastRanking;
}
