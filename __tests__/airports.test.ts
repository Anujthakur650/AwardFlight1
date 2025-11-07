import { searchAirports, getAirport } from '@/lib/api/airports';

describe('Airport API', () => {
  test('searchAirports finds airports by code', () => {
    const results = searchAirports('JFK');
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].code).toBe('JFK');
  });

  test('searchAirports finds airports by city', () => {
    const results = searchAirports('New York');
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].city).toBe('New York');
  });

  test('getAirport returns correct airport', () => {
    const airport = getAirport('LAX');
    expect(airport).toBeDefined();
    expect(airport?.code).toBe('LAX');
    expect(airport?.city).toBe('Los Angeles');
  });

  test('getAirport returns undefined for invalid code', () => {
    const airport = getAirport('INVALID');
    expect(airport).toBeUndefined();
  });
});
