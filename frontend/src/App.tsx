import { useState } from 'react';
import { useLazyQuery } from '@apollo/client';
import { GET_ACTIVITY_RANKINGS } from './graphql/queries';
import { GetActivityRankingsResponse } from './types';
import { CitySearch } from './components/CitySearch';
import { ActivityRankingCard } from './components/ActivityRankingCard';
import './App.css';

function App() {
  const [fetchRankings, { data, loading, error }] = useLazyQuery<GetActivityRankingsResponse>(
    GET_ACTIVITY_RANKINGS
  );
  const [searchedCity, setSearchedCity] = useState('');

  const handleSearch = (city: string) => {
    setSearchedCity(city);
    fetchRankings({ variables: { city } });
  };

  const result = data?.getActivityRankings;

  return (
    <div className="app">
      <header className="app-header">
        <h1>Weather Activity Ranker</h1>
        <p>Enter a city to see how desirable it is for various activities over the next 7 days</p>
      </header>

      <main className="app-main">
        <CitySearch onSearch={handleSearch} loading={loading} />

        {error && (
          <div className="error-message" role="alert">
            <p>{error.message}</p>
          </div>
        )}

        {result && (
          <section className="results">
            <div className="location-info">
              <h2>
                {result.location.name}, {result.location.country}
              </h2>
              <p className="location-coords">
                {result.location.latitude.toFixed(2)}°N, {result.location.longitude.toFixed(2)}°E
                &bull; {result.location.timezone}
              </p>
            </div>

            <div className="rankings-list">
              {result.rankings.map((ranking) => (
                <ActivityRankingCard key={ranking.activity} ranking={ranking} />
              ))}
            </div>

            <p className="queried-at">
              Data fetched: {new Date(result.queriedAt).toLocaleString()}
            </p>
          </section>
        )}

        {!result && !loading && !error && searchedCity === '' && (
          <div className="empty-state">
            <p>Try searching for cities like <strong>Chamonix</strong>, <strong>Sydney</strong>, or <strong>London</strong></p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
