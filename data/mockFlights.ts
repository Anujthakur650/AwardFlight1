export interface Flight {
  id: string;
  airline: string;
  airlineLogo: string;
  program: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  stops: number;
  cabinClass: 'economy' | 'premium-economy' | 'business';
  pointsRequired: number;
  availability: number;
  aircraft: string;
}

export const generateMockFlights = (
  origin: string,
  destination: string,
  cabinClass: string,
  passengers: number
): Flight[] => {
  const airlines = [
    { name: 'United Airlines', logo: '🛫', program: 'United MileagePlus' },
    { name: 'American Airlines', logo: '✈️', program: 'AAdvantage' },
    { name: 'Delta Air Lines', logo: '🛩️', program: 'SkyMiles' },
    { name: 'British Airways', logo: '🇬🇧', program: 'Executive Club' },
    { name: 'Air France', logo: '🇫🇷', program: 'Flying Blue' },
    { name: 'Lufthansa', logo: '🇩🇪', program: 'Miles & More' },
    { name: 'Singapore Airlines', logo: '🇸🇬', program: 'KrisFlyer' },
    { name: 'Emirates', logo: '🇦🇪', program: 'Skywards' },
  ];

  const cabinMultiplier: Record<string, number> = {
    economy: 1,
    'premium-economy': 1.5,
    business: 2.5,
  };

  const basePoints = 25000;
  const multiplier = cabinMultiplier[cabinClass] || 1;

  const flights: Flight[] = [];

  for (let i = 0; i < 12; i++) {
    const airline = airlines[i % airlines.length];
    const stops = Math.floor(Math.random() * 3);
    const basePrice = basePoints + Math.floor(Math.random() * 20000);
    const points = Math.floor(basePrice * multiplier);
    
    const departureHour = 6 + Math.floor(Math.random() * 16);
    const durationHours = stops === 0 ? 8 + Math.floor(Math.random() * 4) : 12 + Math.floor(Math.random() * 8);
    const arrivalHour = (departureHour + durationHours) % 24;

    flights.push({
      id: `FL${i + 1}`,
      airline: airline.name,
      airlineLogo: airline.logo,
      program: airline.program,
      origin,
      destination,
      departureTime: `${String(departureHour).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
      arrivalTime: `${String(arrivalHour).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
      duration: `${durationHours}h ${Math.floor(Math.random() * 60)}m`,
      stops,
      cabinClass: cabinClass as Flight['cabinClass'],
      pointsRequired: points,
      availability: Math.floor(Math.random() * 5) + 1,
      aircraft: stops === 0 ? 'Boeing 787' : 'Airbus A350',
    });
  }

  return flights.sort((a, b) => a.pointsRequired - b.pointsRequired);
};
