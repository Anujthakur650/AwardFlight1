'use client';

import { useState, useRef, useEffect } from 'react';
import { searchAirports } from '@/lib/api/airports';
import { Airport } from '@/types';

interface Props {
  label: string;
  value: string;
  onChange: (code: string) => void;
  placeholder: string;
}

export default function AirportAutocomplete({ label, value, onChange, placeholder }: Props) {
  const [query, setQuery] = useState(value);
  const [results, setResults] = useState<Airport[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(value);
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery);
    if (searchQuery.length >= 2) {
      const airports = searchAirports(searchQuery);
      setResults(airports);
      setShowDropdown(true);
    } else {
      setResults([]);
      setShowDropdown(false);
    }
  };

  const handleSelect = (airport: Airport) => {
    setQuery(airport.code);
    onChange(airport.code);
    setShowDropdown(false);
  };

  return (
    <div ref={wrapperRef} className="relative">
      <label className="block text-white text-sm font-medium mb-2">
        {label}
      </label>
      <input
        type="text"
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
        onFocus={() => {
          if (query.length >= 2) {
            setShowDropdown(true);
          }
        }}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/50 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
        required
      />
      
      {showDropdown && results.length > 0 && (
        <div className="absolute z-10 w-full mt-1 bg-white rounded-lg shadow-xl max-h-60 overflow-y-auto">
          {results.map((airport) => (
            <button
              key={airport.code}
              type="button"
              onClick={() => handleSelect(airport)}
              className="w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors border-b border-gray-100 last:border-b-0"
            >
              <div className="font-semibold text-gray-900">{airport.code}</div>
              <div className="text-sm text-gray-600">
                {airport.name} - {airport.city}, {airport.country}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
