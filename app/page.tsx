'use client';

import { Suspense, useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import SearchForm from '@/components/SearchForm';
import { Sparkles, Globe, TrendingUp, Info, X } from 'lucide-react';

const GlobeScene = dynamic(() => import('@/components/GlobeScene'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary-50 to-blue-50" />,
});

export default function Home() {
  const [showTip, setShowTip] = useState(false);

  useEffect(() => {
    const hasSeenTip = localStorage.getItem('hasSeenSearchTip');
    if (!hasSeenTip) {
      setShowTip(true);
    }
  }, []);

  const closeTip = () => {
    setShowTip(false);
    localStorage.setItem('hasSeenSearchTip', 'true');
  };

  return (
    <main className="min-h-screen relative">
      <Suspense fallback={null}>
        <GlobeScene />
      </Suspense>

      {showTip && (
        <div className="fixed top-4 right-4 left-4 md:left-auto md:w-96 bg-white rounded-2xl shadow-soft-lg 
                        border border-primary-200 p-6 z-50 animate-slideUp">
          <button
            onClick={closeTip}
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
            aria-label="Close tip"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
              <Info className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Quick Search Tips</h3>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Type city names or airport codes</li>
                <li>• Select your preferred cabin class</li>
                <li>• Compare points across airlines</li>
                <li>• One-way searches only</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="text-center mb-12 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm 
                          rounded-full shadow-soft mb-6 border border-slate-100">
            <Sparkles className="w-4 h-4 text-primary-500" />
            <span className="text-sm font-medium text-slate-700">
              Discover Award Flight Opportunities
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 
                         leading-tight animate-fadeIn">
            Find Your Perfect
            <br />
            <span className="bg-gradient-to-r from-primary-500 to-primary-700 
                           bg-clip-text text-transparent">
              Award Flight
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-2 animate-fadeIn">
            Search and compare award flights across multiple airlines. 
            Maximize your points and miles for unforgettable journeys.
          </p>
        </div>

        <div className="relative z-10 mb-16">
          <SearchForm />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto relative z-10">
          <div className="text-center p-6 bg-white/60 backdrop-blur-sm rounded-2xl 
                          border border-slate-100 shadow-soft animate-fadeIn">
            <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center 
                            mx-auto mb-4">
              <Globe className="w-7 h-7 text-primary-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Global Coverage
            </h3>
            <p className="text-slate-600 text-sm">
              Search flights across major airlines and loyalty programs worldwide
            </p>
          </div>

          <div className="text-center p-6 bg-white/60 backdrop-blur-sm rounded-2xl 
                          border border-slate-100 shadow-soft animate-fadeIn" 
               style={{ animationDelay: '0.1s' }}>
            <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center 
                            mx-auto mb-4">
              <TrendingUp className="w-7 h-7 text-primary-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Best Value
            </h3>
            <p className="text-slate-600 text-sm">
              Compare points requirements and find the most valuable redemptions
            </p>
          </div>

          <div className="text-center p-6 bg-white/60 backdrop-blur-sm rounded-2xl 
                          border border-slate-100 shadow-soft animate-fadeIn" 
               style={{ animationDelay: '0.2s' }}>
            <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center 
                            mx-auto mb-4">
              <Sparkles className="w-7 h-7 text-primary-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Real-time Results
            </h3>
            <p className="text-slate-600 text-sm">
              Get instant access to available award seats and current pricing
            </p>
          </div>
        </div>
      </div>

      <footer className="relative z-10 py-8 text-center text-slate-600 text-sm border-t border-slate-200">
        <p>© 2024 Award Flight Search. Maximize your miles, minimize your cost.</p>
      </footer>
    </main>
  );
}
