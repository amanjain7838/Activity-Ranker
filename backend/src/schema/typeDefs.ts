import gql from 'graphql-tag';

export const typeDefs = gql`
  enum Activity {
    SKIING
    SURFING
    OUTDOOR_SIGHTSEEING
    INDOOR_SIGHTSEEING
  }

  type GeoLocation {
    name: String!
    country: String!
    latitude: Float!
    longitude: Float!
    timezone: String!
  }

  type ActivityDayScore {
    date: String!
    score: Int!
    reasoning: String!
  }

  type ActivityRanking {
    activity: Activity!
    label: String!
    overallScore: Int!
    dailyScores: [ActivityDayScore!]!
  }

  type LocationForecastRanking {
    location: GeoLocation!
    rankings: [ActivityRanking!]!
    queriedAt: String!
  }

  type Query {
    """
    Get activity rankings for a given city/town based on 7-day weather forecast.
    """
    getActivityRankings(city: String!): LocationForecastRanking!
  }
`;
