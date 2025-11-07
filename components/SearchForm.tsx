'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Airport, searchAirports } from '@/data/airports';
import AutocompleteInput from './AutocompleteInput';
import DatePickerInput from './DatePickerInput';
import PassengerSelector from './PassengerSelector';
import CabinClassSelector from './CabinClassSelector';
import { Search, ArrowRightLeft } from 'lucide-react';

export default function SearchForm() {
  const router = useRouter();
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [departureDate, setDepartureDate] = useState<Date | null>(null);
  const [passengers, setPassengers] = useState(1);
  const [cabinClass, setCabinClass] = useState('economy');
  const [selectedOrigin, setSelectedOrigin] = useState<Airport | null>(null);
  const [selectedDestination, setSelectedDestination] = useState<Airport | null>(null);

  const handleOriginChange = (value: string, airport?: Airport) => {
    setOrigin(value);
    if (airport) setSelectedOrigin(airport);
  };

  const handleDestinationChange = (value: string, airport?: Airport) => {
    setDestination(value);
    if (airport) setSelectedDestination(airport);
  };

  const handleSwapLocations = () => {
    setOrigin(destination);
    setDestination(origin);
    setSelectedOrigin(selectedDestination);
    setSelectedDestination(selectedOrigin);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedOrigin || !selectedDestination || !departureDate) {
      alert('Please fill in all required fields');
      return;
    }

    const params = new URLSearchParams({
      origin: selectedOrigin.code,
      destination: selectedDestination.code,
      date: departureDate.toISOString(),
      passengers: passengers.toString(),
      cabinClass: cabinClass,
    });

    router.push(`/results?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSearch} className="w-full max-w-5xl mx-auto">
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-soft-lg p-8 border border-slate-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="relative">
            <AutocompleteInput
              label="From"
              placeholder="City or airport"
              value={origin}
              onChange={handleOriginChange}
              onSearch={searchAirports}
            />
            <button
              type="button"
              onClick={handleSwapLocations}
              className="absolute right-0 top-1/2 translate-x-1/2 md:translate-x-1/2 -translate-y-2
                         w-10 h-10 bg-white rounded-full shadow-md border border-slate-200
                         hover:bg-primary-50 hover:border-primary-300 transition-all duration-200
                         flex items-center justify-center z-10 group"
              aria-label="Swap origin and destination"
            >
              <ArrowRightLeft className="w-5 h-5 text-slate-600 group-hover:text-primary-600 
                                         transition-colors md:rotate-90" />
            </button>
          </div>

          <AutocompleteInput
            label="To"
            placeholder="City or airport"
            value={destination}
            onChange={handleDestinationChange}
            onSearch={searchAirports}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <DatePickerInput
            label="Departure Date"
            selected={departureDate}
            onChange={setDepartureDate}
          />

          <PassengerSelector
            label="Passengers"
            value={passengers}
            onChange={setPassengers}
          />

          <CabinClassSelector
            label="Cabin Class"
            selected={cabinClass}
            onChange={setCabinClass}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white 
                     py-4 rounded-xl font-semibold text-lg shadow-md
                     hover:shadow-lg hover:from-primary-600 hover:to-primary-700
                     transition-all duration-200 flex items-center justify-center gap-2
                     focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
        >
          <Search className="w-5 h-5" />
          Search Award Flights
        </button>
      </div>
    </form>
  );
}
