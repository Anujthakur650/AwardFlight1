'use client';

import { Suspense, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Plane, Award, TrendingDown, Clock } from 'lucide-react';
import SearchForm from '@/components/search/SearchForm';
import { useAppStore } from '@/lib/store';
import { loadSavedSearches, loadPriceAlerts } from '@/lib/utils/storage';

const Globe = dynamic(() => import('@/components/globe/Globe'), {
  ssr: false,
  loading: () => <div className="w-full h-[500px] bg-gradient-to-b from-blue-900/20 to-transparent rounded-lg animate-pulse" />,
});

export default function Home() {
  const { savedSearches, priceAlerts } = useAppStore();

  useEffect(() => {
    // Load saved data from localStorage
    const searches = loadSavedSearches();
    const alerts = loadPriceAlerts();
    
    searches.forEach((search) => useAppStore.getState().addSavedSearch(search));
    alerts.forEach((alert) => useAppStore.getState().addPriceAlert(alert));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900">
      {/* Hero Section with Globe */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Suspense fallback={null}>
            <Globe />
          </Suspense>
        </div>
        
        <div className="relative z-10 container mx-auto px-4 py-16">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Award className="w-12 h-12 text-white" />
              <h1 className="text-5xl font-bold text-white">
                AwardFlight<span className="text-blue-300">1</span>
              </h1>
            </div>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Find the best award flight deals using your points and miles. 
              Search across multiple loyalty programs and save thousands.
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
              <Plane className="w-8 h-8 text-white mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">Multi-City Search</h3>
              <p className="text-white/80 text-sm">Plan complex trips with up to 5 flight segments</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
              <TrendingDown className="w-8 h-8 text-white mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">Price Alerts</h3>
              <p className="text-white/80 text-sm">Get notified when award prices drop</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
              <Clock className="w-8 h-8 text-white mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">Flexible Dates</h3>
              <p className="text-white/80 text-sm">View prices across multiple dates at once</p>
            </div>
          </div>

          {/* Search Form */}
          <SearchForm />

          {/* Saved Searches */}
          {savedSearches.length > 0 && (
            <div className="mt-12 bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h2 className="text-white font-semibold text-lg mb-4">Recent Searches</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savedSearches.slice(0, 4).map((search) => (
                  <button
                    key={search.id}
                    className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition-all"
                  >
                    <div className="text-white font-medium">
                      {search.searchData.segments[0]?.origin} → {search.searchData.segments[0]?.destination}
                    </div>
                    <div className="text-white/70 text-sm mt-1">
                      {new Date(search.timestamp).toLocaleDateString()}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black/20 backdrop-blur-sm border-t border-white/10 py-8 mt-16">
        <div className="container mx-auto px-4">
          <div className="text-center text-white/70 text-sm">
            <p>© 2025 AwardFlight1. Find the best award flight deals.</p>
            <p className="mt-2">Built with Next.js, Three.js, and TypeScript</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
