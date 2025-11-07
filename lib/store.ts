import { create } from 'zustand';
import { SearchFormData, SearchFilters, FlightResult, SavedSearch, PriceAlert } from '@/types';

interface AppState {
  searchData: SearchFormData | null;
  setSearchData: (data: SearchFormData) => void;
  
  filters: SearchFilters;
  setFilters: (filters: Partial<SearchFilters>) => void;
  resetFilters: () => void;
  
  results: FlightResult[];
  setResults: (results: FlightResult[]) => void;
  
  savedSearches: SavedSearch[];
  addSavedSearch: (search: SavedSearch) => void;
  removeSavedSearch: (id: string) => void;
  
  priceAlerts: PriceAlert[];
  addPriceAlert: (alert: PriceAlert) => void;
  removePriceAlert: (id: string) => void;
  updatePriceAlert: (id: string, updates: Partial<PriceAlert>) => void;
  
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

const defaultFilters: SearchFilters = {
  alliance: 'any',
  maxStops: 3,
  maxLayoverDuration: 720, // 12 hours in minutes
  preferredAirlines: [],
  timeOfDay: [],
  loyaltyProgram: 'all',
};

export const useAppStore = create<AppState>((set) => ({
  searchData: null,
  setSearchData: (data) => set({ searchData: data }),
  
  filters: defaultFilters,
  setFilters: (newFilters) =>
    set((state) => ({ filters: { ...state.filters, ...newFilters } })),
  resetFilters: () => set({ filters: defaultFilters }),
  
  results: [],
  setResults: (results) => set({ results }),
  
  savedSearches: [],
  addSavedSearch: (search) =>
    set((state) => ({
      savedSearches: [search, ...state.savedSearches].slice(0, 10),
    })),
  removeSavedSearch: (id) =>
    set((state) => ({
      savedSearches: state.savedSearches.filter((s) => s.id !== id),
    })),
  
  priceAlerts: [],
  addPriceAlert: (alert) =>
    set((state) => ({ priceAlerts: [...state.priceAlerts, alert] })),
  removePriceAlert: (id) =>
    set((state) => ({
      priceAlerts: state.priceAlerts.filter((a) => a.id !== id),
    })),
  updatePriceAlert: (id, updates) =>
    set((state) => ({
      priceAlerts: state.priceAlerts.map((a) =>
        a.id === id ? { ...a, ...updates } : a
      ),
    })),
  
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),
}));
