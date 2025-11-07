'use client';

import { useState, useRef, useEffect } from 'react';
import { Airport } from '@/data/airports';
import { Plane } from 'lucide-react';

interface AutocompleteInputProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string, airport?: Airport) => void;
  onSearch: (query: string) => Airport[];
  icon?: React.ReactNode;
}

export default function AutocompleteInput({
  label,
  placeholder,
  value,
  onChange,
  onSearch,
  icon,
}: AutocompleteInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [suggestions, setSuggestions] = useState<Airport[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    onChange(inputValue);
    
    if (inputValue.length > 0) {
      const results = onSearch(inputValue);
      setSuggestions(results);
      setSelectedIndex(-1);
    } else {
      setSuggestions([]);
    }
  };

  const handleSelectAirport = (airport: Airport) => {
    onChange(`${airport.city} (${airport.code})`, airport);
    setSuggestions([]);
    setIsFocused(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => Math.min(prev + 1, suggestions.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => Math.max(prev - 1, -1));
    } else if (e.key === 'Enter' && selectedIndex >= 0) {
      e.preventDefault();
      handleSelectAirport(suggestions[selectedIndex]);
    } else if (e.key === 'Escape') {
      setIsFocused(false);
      setSuggestions([]);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <label className="block text-sm font-medium text-slate-700 mb-2">
        {label}
      </label>
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
          {icon || <Plane className="w-5 h-5" />}
        </div>
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={handleInputChange}
          onFocus={() => {
            setIsFocused(true);
            if (value && suggestions.length === 0) {
              setSuggestions(onSearch(value));
            }
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl 
                     focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                     transition-all duration-200 text-slate-900 placeholder:text-slate-400"
          aria-label={label}
          aria-autocomplete="list"
        />
      </div>

      {isFocused && suggestions.length > 0 && (
        <div className="absolute z-50 w-full mt-2 bg-white rounded-xl shadow-soft-lg border border-slate-100 
                        overflow-hidden animate-fadeIn">
          {suggestions.map((airport, index) => (
            <button
              key={airport.code}
              onClick={() => handleSelectAirport(airport)}
              onMouseEnter={() => setSelectedIndex(index)}
              className={`w-full px-4 py-3 text-left hover:bg-slate-50 transition-colors
                         ${index === selectedIndex ? 'bg-primary-50' : ''}
                         ${index !== suggestions.length - 1 ? 'border-b border-slate-100' : ''}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-slate-900">
                    {airport.city}
                  </div>
                  <div className="text-sm text-slate-500">
                    {airport.name}
                  </div>
                </div>
                <div className="text-lg font-semibold text-primary-600">
                  {airport.code}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
