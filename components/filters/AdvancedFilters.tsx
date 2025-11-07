'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { Alliance, TimeOfDay, LoyaltyProgram } from '@/types';

const airlines = [
  'United Airlines', 'American Airlines', 'Delta Air Lines', 'Air France',
  'British Airways', 'Lufthansa', 'Singapore Airlines', 'Emirates',
  'Cathay Pacific', 'ANA', 'Qatar Airways', 'Etihad Airways'
];

export default function AdvancedFilters() {
  const [isExpanded, setIsExpanded] = useState(false);
  const { filters, setFilters, resetFilters } = useAppStore();

  const toggleAirline = (airline: string) => {
    const current = filters.preferredAirlines;
    if (current.includes(airline)) {
      setFilters({ preferredAirlines: current.filter((a) => a !== airline) });
    } else {
      setFilters({ preferredAirlines: [...current, airline] });
    }
  };

  const toggleTimeOfDay = (time: TimeOfDay) => {
    const current = filters.timeOfDay;
    if (current.includes(time)) {
      setFilters({ timeOfDay: current.filter((t) => t !== time) });
    } else {
      setFilters({ timeOfDay: [...current, time] });
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-6 py-4 flex items-center justify-between bg-gradient-to-r from-blue-50 to-purple-50 hover:from-blue-100 hover:to-purple-100 transition-colors"
      >
        <span className="font-semibold text-gray-900">Advanced Filters</span>
        {isExpanded ? (
          <ChevronUp className="w-5 h-5 text-gray-600" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-600" />
        )}
      </button>

      {isExpanded && (
        <div className="p-6 space-y-6">
          {/* Alliance Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Alliance
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(['any', 'star-alliance', 'skyteam', 'oneworld'] as Alliance[]).map((alliance) => (
                <button
                  key={alliance}
                  type="button"
                  onClick={() => setFilters({ alliance })}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    filters.alliance === alliance
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {alliance.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                </button>
              ))}
            </div>
          </div>

          {/* Maximum Stops */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Maximum Stops: {filters.maxStops === 3 ? 'Any' : filters.maxStops}
            </label>
            <input
              type="range"
              min="0"
              max="3"
              value={filters.maxStops}
              onChange={(e) => setFilters({ maxStops: Number(e.target.value) })}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Non-stop</span>
              <span>1 stop</span>
              <span>2 stops</span>
              <span>Any</span>
            </div>
          </div>

          {/* Maximum Layover Duration */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Max Layover: {Math.floor(filters.maxLayoverDuration / 60)}h {filters.maxLayoverDuration % 60}m
            </label>
            <input
              type="range"
              min="60"
              max="1440"
              step="30"
              value={filters.maxLayoverDuration}
              onChange={(e) => setFilters({ maxLayoverDuration: Number(e.target.value) })}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>1h</span>
              <span>12h</span>
              <span>24h</span>
            </div>
          </div>

          {/* Preferred Airlines */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Preferred Airlines ({filters.preferredAirlines.length} selected)
            </label>
            <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
              {airlines.map((airline) => (
                <button
                  key={airline}
                  type="button"
                  onClick={() => toggleAirline(airline)}
                  className={`px-3 py-2 rounded-lg text-sm text-left transition-all ${
                    filters.preferredAirlines.includes(airline)
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {airline}
                </button>
              ))}
            </div>
          </div>

          {/* Time of Day */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Departure Time
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(['morning', 'afternoon', 'evening', 'red-eye'] as TimeOfDay[]).map((time) => (
                <button
                  key={time}
                  type="button"
                  onClick={() => toggleTimeOfDay(time)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    filters.timeOfDay.includes(time)
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {time.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                </button>
              ))}
            </div>
          </div>

          {/* Loyalty Program */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Loyalty Program
            </label>
            <select
              value={filters.loyaltyProgram}
              onChange={(e) => setFilters({ loyaltyProgram: e.target.value as LoyaltyProgram })}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Programs</option>
              <option value="chase-ur">Chase Ultimate Rewards</option>
              <option value="amex-mr">Amex Membership Rewards</option>
              <option value="capital-one">Capital One Miles</option>
              <option value="aa-aadvantage">AA AAdvantage</option>
              <option value="united-mileageplus">United MileagePlus</option>
              <option value="delta-skymiles">Delta SkyMiles</option>
              <option value="alaska-mileage-plan">Alaska Mileage Plan</option>
            </select>
          </div>

          {/* Reset Button */}
          <button
            type="button"
            onClick={resetFilters}
            className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
}
