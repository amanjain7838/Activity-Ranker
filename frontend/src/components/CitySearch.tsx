import React, { useState } from 'react';

interface CitySearchProps {
  onSearch: (city: string) => void;
  loading: boolean;
}

export function CitySearch({ onSearch, loading }: CitySearchProps) {
  const [city, setCity] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="city-search">
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter a city or town..."
        disabled={loading}
        aria-label="City name"
      />
      <button type="submit" disabled={loading || !city.trim()}>
        {loading ? 'Loading...' : 'Get Rankings'}
      </button>
    </form>
  );
}
