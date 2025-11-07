'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Minus, Search } from 'lucide-react';
import { SearchType, SearchFormData, FlightSegment } from '@/types';
import { useAppStore } from '@/lib/store';
import AirportAutocomplete from './AirportAutocomplete';

export default function SearchForm() {
  const router = useRouter();
  const { setSearchData, setIsLoading } = useAppStore();
  
  const [searchType, setSearchType] = useState<SearchType>('round-trip');
  const [segments, setSegments] = useState<FlightSegment[]>([
    { id: '1', origin: '', destination: '', date: '' },
  ]);
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [cabin, setCabin] = useState<'economy' | 'premium-economy' | 'business' | 'first'>('economy');

  const addSegment = () => {
    if (segments.length < 5) {
      setSegments([
        ...segments,
        { id: Date.now().toString(), origin: segments[segments.length - 1]?.destination || '', destination: '', date: '' },
      ]);
    }
  };

  const removeSegment = (id: string) => {
    if (segments.length > 1) {
      setSegments(segments.filter((s) => s.id !== id));
    }
  };

  const updateSegment = (id: string, field: keyof FlightSegment, value: string) => {
    setSegments(segments.map((s) => (s.id === id ? { ...s, [field]: value } : s)));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    let searchSegments = [...segments];
    
    // Add return segment for round-trip
    if (searchType === 'round-trip' && returnDate) {
      searchSegments.push({
        id: 'return',
        origin: segments[0].destination,
        destination: segments[0].origin,
        date: returnDate,
      });
    }
    
    const searchData: SearchFormData = {
      searchType,
      segments: searchSegments,
      passengers,
      cabin,
    };
    
    setSearchData(searchData);
    setIsLoading(true);
    router.push('/search');
  };

  const isValid = segments.every((s) => s.origin && s.destination && s.date) &&
    (searchType !== 'round-trip' || returnDate);

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-4xl mx-auto space-y-6">
      {/* Search Type Toggle */}
      <div className="flex gap-2 bg-white/10 backdrop-blur-sm rounded-lg p-1">
        {(['one-way', 'round-trip', 'multi-city'] as const).map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => {
              setSearchType(type);
              if (type !== 'multi-city' && segments.length > 1) {
                setSegments([segments[0]]);
              }
            }}
            className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-all ${
              searchType === type
                ? 'bg-white text-blue-600 shadow-md'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {type.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
          </button>
        ))}
      </div>

      {/* Flight Segments */}
      <div className="space-y-4">
        {segments.map((segment, index) => (
          <div key={segment.id} className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            {searchType === 'multi-city' && (
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-white font-medium">Flight {index + 1}</h3>
                {segments.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeSegment(segment.id)}
                    className="text-white/70 hover:text-white"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                )}
              </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <AirportAutocomplete
                label="From"
                value={segment.origin}
                onChange={(value) => updateSegment(segment.id, 'origin', value)}
                placeholder="Origin"
              />
              
              <AirportAutocomplete
                label="To"
                value={segment.destination}
                onChange={(value) => updateSegment(segment.id, 'destination', value)}
                placeholder="Destination"
              />
              
              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  Departure
                </label>
                <input
                  type="date"
                  value={segment.date}
                  onChange={(e) => updateSegment(segment.id, 'date', e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/50 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
                  required
                />
              </div>
            </div>
          </div>
        ))}

        {searchType === 'multi-city' && segments.length < 5 && (
          <button
            type="button"
            onClick={addSegment}
            className="w-full px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-all flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add Flight
          </button>
        )}

        {searchType === 'round-trip' && (
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <label className="block text-white text-sm font-medium mb-2">
              Return Date
            </label>
            <input
              type="date"
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              min={segments[0]?.date || new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/50 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
              required
            />
          </div>
        )}
      </div>

      {/* Passengers & Cabin */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
          <label className="block text-white text-sm font-medium mb-2">
            Passengers
          </label>
          <select
            value={passengers}
            onChange={(e) => setPassengers(Number(e.target.value))}
            className="w-full px-4 py-3 rounded-lg bg-white/20 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? 'Passenger' : 'Passengers'}</option>
            ))}
          </select>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
          <label className="block text-white text-sm font-medium mb-2">
            Cabin Class
          </label>
          <select
            value={cabin}
            onChange={(e) => setCabin(e.target.value as any)}
            className="w-full px-4 py-3 rounded-lg bg-white/20 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
          >
            <option value="economy">Economy</option>
            <option value="premium-economy">Premium Economy</option>
            <option value="business">Business</option>
            <option value="first">First Class</option>
          </select>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={!isValid}
        className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-xl"
      >
        <Search className="w-6 h-6" />
        Search Award Flights
      </button>
    </form>
  );
}
