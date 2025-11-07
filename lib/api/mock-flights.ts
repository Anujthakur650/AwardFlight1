import { FlightResult, SearchFormData, Alliance, LoyaltyProgram } from '@/types';
import { getAirport } from './airports';

const airlines = [
  { name: 'United Airlines', code: 'UA', alliance: 'star-alliance' },
  { name: 'American Airlines', code: 'AA', alliance: 'oneworld' },
  { name: 'Delta Air Lines', code: 'DL', alliance: 'skyteam' },
  { name: 'Air France', code: 'AF', alliance: 'skyteam' },
  { name: 'British Airways', code: 'BA', alliance: 'oneworld' },
  { name: 'Lufthansa', code: 'LH', alliance: 'star-alliance' },
  { name: 'Singapore Airlines', code: 'SQ', alliance: 'star-alliance' },
  { name: 'Emirates', code: 'EK', alliance: 'any' },
  { name: 'Cathay Pacific', code: 'CX', alliance: 'oneworld' },
  { name: 'ANA', code: 'NH', alliance: 'star-alliance' },
];

function generateMockPoints(basePoints: number): Record<LoyaltyProgram, number> {
  return {
    'chase-ur': Math.round(basePoints * 1.0),
    'amex-mr': Math.round(basePoints * 1.1),
    'capital-one': Math.round(basePoints * 0.95),
    'aa-aadvantage': Math.round(basePoints * 1.2),
    'united-mileageplus': Math.round(basePoints * 1.15),
    'delta-skymiles': Math.round(basePoints * 1.25),
    'alaska-mileage-plan': Math.round(basePoints * 1.05),
    'all': basePoints,
  };
}

function calculateDuration(distance: number, stops: number): number {
  const baseFlightTime = Math.round((distance / 500) * 60); // rough estimate
  const layoverTime = stops * 120; // 2 hours per stop
  return baseFlightTime + layoverTime;
}

function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

export async function searchFlights(
  searchData: SearchFormData
): Promise<FlightResult[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const { segments } = searchData;
  if (segments.length === 0) return [];

  const firstSegment = segments[0];
  const origin = getAirport(firstSegment.origin);
  const destination = getAirport(firstSegment.destination);

  if (!origin || !destination) return [];

  const distance = calculateDistance(
    origin.latitude,
    origin.longitude,
    destination.latitude,
    destination.longitude
  );

  const results: FlightResult[] = [];

  // Generate direct flight
  const directAirline = airlines[Math.floor(Math.random() * airlines.length)];
  const basePoints = Math.round(distance * 15);
  
  results.push({
    id: `flight-direct-${Date.now()}`,
    legs: [
      {
        airline: directAirline.name,
        flightNumber: `${directAirline.code}${Math.floor(Math.random() * 9000) + 1000}`,
        origin,
        destination,
        departure: `${firstSegment.date}T08:00:00`,
        arrival: `${firstSegment.date}T${String(8 + Math.floor(distance / 800)).padStart(2, '0')}:30:00`,
        duration: calculateDuration(distance, 0),
        aircraft: 'Boeing 787-9',
      },
    ],
    totalDuration: calculateDuration(distance, 0),
    stops: 0,
    points: generateMockPoints(basePoints),
    cashValue: basePoints * 0.015,
    alliance: directAirline.alliance as Alliance,
    bestValue: true,
    availability: 'high',
    baggageAllowance: '2 checked bags',
    amenities: ['WiFi', 'In-flight entertainment', 'Power outlets', 'Meals included'],
  });

  // Generate 1-stop flights
  const connectingAirports = ['FRA', 'CDG', 'AMS', 'DXB', 'DOH', 'ICN'];
  for (let i = 0; i < 3; i++) {
    const airline1 = airlines[Math.floor(Math.random() * airlines.length)];
    const airline2 = airlines[Math.floor(Math.random() * airlines.length)];
    const layoverAirport = getAirport(connectingAirports[i % connectingAirports.length]);
    
    if (!layoverAirport) continue;

    const oneStopPoints = Math.round(basePoints * 1.1);
    
    results.push({
      id: `flight-1stop-${i}-${Date.now()}`,
      legs: [
        {
          airline: airline1.name,
          flightNumber: `${airline1.code}${Math.floor(Math.random() * 9000) + 1000}`,
          origin,
          destination: layoverAirport,
          departure: `${firstSegment.date}T09:00:00`,
          arrival: `${firstSegment.date}T15:00:00`,
          duration: 360,
          aircraft: 'Airbus A350',
        },
        {
          airline: airline2.name,
          flightNumber: `${airline2.code}${Math.floor(Math.random() * 9000) + 1000}`,
          origin: layoverAirport,
          destination,
          departure: `${firstSegment.date}T17:30:00`,
          arrival: `${firstSegment.date}T23:45:00`,
          duration: 375,
          aircraft: 'Boeing 777-300ER',
        },
      ],
      totalDuration: 735 + 150, // including layover
      stops: 1,
      points: generateMockPoints(oneStopPoints),
      cashValue: oneStopPoints * 0.015,
      alliance: airline1.alliance as Alliance,
      bestValue: i === 1,
      availability: i === 0 ? 'high' : i === 1 ? 'medium' : 'low',
      baggageAllowance: '2 checked bags',
      amenities: ['WiFi', 'In-flight entertainment', 'Meals included'],
    });
  }

  return results.sort((a, b) => a.points.all - b.points.all);
}

export async function getFlexibleDates(
  origin: string,
  destination: string,
  centerDate: string
): Promise<{ date: string; points: number; availability: 'high' | 'medium' | 'low' }[]> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const dates: { date: string; points: number; availability: 'high' | 'medium' | 'low' }[] = [];
  const baseDate = new Date(centerDate);
  
  for (let i = -3; i <= 3; i++) {
    const date = new Date(baseDate);
    date.setDate(date.getDate() + i);
    const dateStr = date.toISOString().split('T')[0];
    
    const basePoints = 50000 + Math.random() * 30000;
    const availability: 'high' | 'medium' | 'low' = Math.random() > 0.7 ? 'high' : Math.random() > 0.4 ? 'medium' : 'low';
    
    dates.push({
      date: dateStr,
      points: Math.round(basePoints),
      availability,
    });
  }
  
  return dates;
}
