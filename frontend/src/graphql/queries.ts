import { gql } from '@apollo/client';

export const GET_ACTIVITY_RANKINGS = gql`
  query GetActivityRankings($city: String!) {
    getActivityRankings(city: $city) {
      location {
        name
        country
        latitude
        longitude
        timezone
      }
      rankings {
        activity
        label
        overallScore
        dailyScores {
          date
          score
          reasoning
        }
      }
      queriedAt
    }
  }
`;
