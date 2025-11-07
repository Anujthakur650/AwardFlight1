'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import FlightCard from '@/components/FlightCard';
import { generateMockFlights, Flight } from '@/data/mockFlights';
import { ArrowLeft, SlidersHorizontal, Loader2 } from 'lucide-react';

function ResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<'points' | 'duration' | 'stops'>('points');

  const origin = searchParams.get('origin') || '';
  const destination = searchParams.get('destination') || '';
  const date = searchParams.get('date') || '';
  const passengers = parseInt(searchParams.get('passengers') || '1');
  const cabinClass = searchParams.get('cabinClass') || 'economy';

  useEffect(() => {
    if (origin && destination) {
      setLoading(true);
      setTimeout(() => {
        const mockFlights = generateMockFlights(origin, destination, cabinClass, passengers);
        setFlights(mockFlights);
        setLoading(false);
      }, 800);
    }
  }, [origin, destination, cabinClass, passengers]);

  const sortedFlights = [...flights].sort((a, b) => {
    switch (sortBy) {
      case 'points':
        return a.pointsRequired - b.pointsRequired;
      case 'duration':
        const durationA = parseInt(a.duration.split('h')[0]);
        const durationB = parseInt(b.duration.split('h')[0]);
        return durationA - durationB;
      case 'stops':
        return a.stops - b.stops;
      default:
        return 0;
    }
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getCabinClassLabel = (cabin: string) => {
    const labels: Record<string, string> = {
      'economy': 'Economy',
      'premium-economy': 'Premium Economy',
      'business': 'Business',
    };
    return labels[cabin] || cabin;
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 
                         transition-colors font-medium"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">Back to Search</span>
            </button>
            <div className="text-center flex-1 px-4">
              <h1 className="text-xl md:text-2xl font-bold text-slate-900">
                {origin} → {destination}
              </h1>
              <p className="text-sm text-slate-600">
                {formatDate(date)} • {passengers} {passengers === 1 ? 'Passenger' : 'Passengers'} • {getCabinClassLabel(cabinClass)}
              </p>
            </div>
            <div className="w-24"></div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-primary-500 animate-spin mb-4" />
            <p className="text-slate-600 text-lg">Searching for award flights...</p>
            <p className="text-slate-500 text-sm mt-2">This may take a moment</p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  {flights.length} Flights Found
                </h2>
                <p className="text-slate-600 text-sm mt-1">
                  Showing available award flights
                </p>
              </div>
              
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-slate-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-4 py-2 bg-white border border-slate-200 rounded-lg
                             focus:outline-none focus:ring-2 focus:ring-primary-500
                             text-slate-700 font-medium cursor-pointer"
                  aria-label="Sort flights by"
                >
                  <option value="points">Sort by Points</option>
                  <option value="duration">Sort by Duration</option>
                  <option value="stops">Sort by Stops</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {sortedFlights.map((flight, index) => (
                <div
                  key={flight.id}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <FlightCard flight={flight} />
                </div>
              ))}
            </div>

            {flights.length === 0 && (
              <div className="text-center py-20">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center 
                                mx-auto mb-4">
                  <span className="text-4xl">✈️</span>
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  No flights found
                </h3>
                <p className="text-slate-600">
                  Try adjusting your search criteria
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary-500 animate-spin" />
      </div>
    }>
      <ResultsContent />
    </Suspense>
  );
}
