'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { searchFlights } from '@/lib/api/mock-flights';
import { FlightResult, SortOption } from '@/types';
import AdvancedFilters from '@/components/filters/AdvancedFilters';
import ResultsSorter from '@/components/results/ResultsSorter';
import FlightCard from '@/components/results/FlightCard';
import FlexibleDateCalendar from '@/components/calendar/FlexibleDateCalendar';
import PriceAlertModal from '@/components/alerts/PriceAlertModal';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { saveSavedSearches, savePriceAlerts } from '@/lib/utils/storage';

export default function SearchPage() {
  const router = useRouter();
  const { searchData, filters, isLoading, setIsLoading, results, setResults, savedSearches, priceAlerts, addSavedSearch } = useAppStore();
  
  const [sortBy, setSortBy] = useState<SortOption>('best-value');
  const [filteredResults, setFilteredResults] = useState<FlightResult[]>([]);
  const [alertFlight, setAlertFlight] = useState<FlightResult | null>(null);

  useEffect(() => {
    if (!searchData) {
      router.push('/');
      return;
    }

    performSearch();
    
    // Save search to recent
    const savedSearch = {
      id: Date.now().toString(),
      searchData,
      timestamp: Date.now(),
    };
    addSavedSearch(savedSearch);
  }, [searchData]);

  useEffect(() => {
    // Persist to localStorage
    saveSavedSearches(savedSearches);
  }, [savedSearches]);

  useEffect(() => {
    // Persist to localStorage
    savePriceAlerts(priceAlerts);
  }, [priceAlerts]);

  useEffect(() => {
    applyFiltersAndSort();
  }, [results, filters, sortBy]);

  const performSearch = async () => {
    if (!searchData) return;
    
    setIsLoading(true);
    try {
      const flights = await searchFlights(searchData);
      setResults(flights);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const applyFiltersAndSort = () => {
    let filtered = [...results];

    // Apply filters
    if (filters.alliance !== 'any') {
      filtered = filtered.filter((f) => f.alliance === filters.alliance);
    }

    if (filters.maxStops < 3) {
      filtered = filtered.filter((f) => f.stops <= filters.maxStops);
    }

    if (filters.preferredAirlines.length > 0) {
      filtered = filtered.filter((f) =>
        f.legs.some((leg) => filters.preferredAirlines.includes(leg.airline))
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      const programKey = filters.loyaltyProgram === 'all' ? 'all' : filters.loyaltyProgram;
      
      switch (sortBy) {
        case 'fewest-points':
          return a.points[programKey] - b.points[programKey];
        case 'shortest-duration':
          return a.totalDuration - b.totalDuration;
        case 'fewest-stops':
          return a.stops - b.stops;
        case 'best-value':
        default:
          const valueA = a.cashValue / a.points[programKey];
          const valueB = b.cashValue / b.points[programKey];
          return valueB - valueA;
      }
    });

    setFilteredResults(filtered);
  };

  if (!searchData) {
    return null;
  }

  const firstSegment = searchData.segments[0];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-6">
        <div className="container mx-auto px-4">
          <button
            onClick={() => router.push('/')}
            className="flex items-center gap-2 text-white/90 hover:text-white mb-4 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Search
          </button>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold mb-2">
                {firstSegment.origin} → {firstSegment.destination}
              </h1>
              <p className="text-white/90">
                {searchData.passengers} passenger{searchData.passengers > 1 ? 's' : ''} • {searchData.cabin.replace('-', ' ')}
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-white/80">Found</div>
              <div className="text-3xl font-bold">{filteredResults.length}</div>
              <div className="text-sm text-white/80">flights</div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Filters */}
          <div className="lg:col-span-1 space-y-6">
            <AdvancedFilters />
          </div>

          {/* Main Content - Results */}
          <div className="lg:col-span-3 space-y-6">
            {/* Flexible Date Calendar */}
            {searchData.searchType === 'one-way' && (
              <FlexibleDateCalendar
                origin={firstSegment.origin}
                destination={firstSegment.destination}
                centerDate={firstSegment.date}
                onDateSelect={(date) => {
                  // Update search date and re-search
                  console.log('Selected date:', date);
                }}
              />
            )}

            {/* Sorter */}
            {!isLoading && filteredResults.length > 0 && (
              <ResultsSorter sortBy={sortBy} onSortChange={setSortBy} />
            )}

            {/* Loading State */}
            {isLoading && (
              <div className="bg-white rounded-lg shadow-md p-12">
                <LoadingSpinner />
              </div>
            )}

            {/* No Results */}
            {!isLoading && filteredResults.length === 0 && results.length === 0 && (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No flights found</h3>
                <p className="text-gray-600 mb-6">
                  We couldn't find any award flights matching your search. Try adjusting your dates or search parameters.
                </p>
                <button
                  onClick={() => router.push('/')}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  New Search
                </button>
              </div>
            )}

            {/* No Results After Filtering */}
            {!isLoading && filteredResults.length === 0 && results.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No flights match your filters</h3>
                <p className="text-gray-600 mb-6">
                  Try adjusting or resetting your filters to see more results.
                </p>
              </div>
            )}

            {/* Results */}
            {!isLoading && filteredResults.length > 0 && (
              <div className="space-y-4">
                {filteredResults.map((flight) => (
                  <FlightCard
                    key={flight.id}
                    flight={flight}
                    onSetAlert={setAlertFlight}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Price Alert Modal */}
      {alertFlight && (
        <PriceAlertModal
          flight={alertFlight}
          onClose={() => setAlertFlight(null)}
        />
      )}
    </div>
  );
}
