export type SearchType = 'one-way' | 'round-trip' | 'multi-city';

export type Alliance = 'star-alliance' | 'skyteam' | 'oneworld' | 'any';

export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'red-eye';

export type LoyaltyProgram = 
  | 'chase-ur'
  | 'amex-mr'
  | 'capital-one'
  | 'aa-aadvantage'
  | 'united-mileageplus'
  | 'delta-skymiles'
  | 'alaska-mileage-plan'
  | 'all';

export type SortOption = 'best-value' | 'fewest-points' | 'shortest-duration' | 'fewest-stops';

export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
}

export interface FlightSegment {
  id: string;
  origin: string;
  destination: string;
  date: string;
}

export interface SearchFormData {
  searchType: SearchType;
  segments: FlightSegment[];
  passengers: number;
  cabin: 'economy' | 'premium-economy' | 'business' | 'first';
}

export interface FlightLeg {
  airline: string;
  flightNumber: string;
  origin: Airport;
  destination: Airport;
  departure: string;
  arrival: string;
  duration: number;
  aircraft: string;
}

export interface FlightResult {
  id: string;
  legs: FlightLeg[];
  totalDuration: number;
  stops: number;
  points: Record<LoyaltyProgram, number>;
  cashValue: number;
  alliance: Alliance;
  bestValue: boolean;
  availability: 'high' | 'medium' | 'low';
  baggageAllowance: string;
  amenities: string[];
}

export interface SearchFilters {
  alliance: Alliance;
  maxStops: number;
  maxLayoverDuration: number;
  preferredAirlines: string[];
  timeOfDay: TimeOfDay[];
  loyaltyProgram: LoyaltyProgram;
}

export interface DatePriceInfo {
  date: string;
  points: number;
  availability: 'high' | 'medium' | 'low';
}

export interface SavedSearch {
  id: string;
  searchData: SearchFormData;
  timestamp: number;
  label?: string;
}

export interface PriceAlert {
  id: string;
  searchData: SearchFormData;
  targetPoints: number;
  currentPoints: number;
  active: boolean;
  createdAt: number;
}
