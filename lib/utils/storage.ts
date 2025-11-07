import { SavedSearch, PriceAlert } from '@/types';

const SAVED_SEARCHES_KEY = 'awardflight-saved-searches';
const PRICE_ALERTS_KEY = 'awardflight-price-alerts';

export function loadSavedSearches(): SavedSearch[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(SAVED_SEARCHES_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveSavedSearches(searches: SavedSearch[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SAVED_SEARCHES_KEY, JSON.stringify(searches));
  } catch (error) {
    console.error('Failed to save searches:', error);
  }
}

export function loadPriceAlerts(): PriceAlert[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(PRICE_ALERTS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function savePriceAlerts(alerts: PriceAlert[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(PRICE_ALERTS_KEY, JSON.stringify(alerts));
  } catch (error) {
    console.error('Failed to save alerts:', error);
  }
}
