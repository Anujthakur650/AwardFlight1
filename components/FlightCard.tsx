'use client';

import { Flight } from '@/data/mockFlights';
import { Clock, Plane, Award } from 'lucide-react';

interface FlightCardProps {
  flight: Flight;
}

export default function FlightCard({ flight }: FlightCardProps) {
  const formatPoints = (points: number) => {
    return points.toLocaleString();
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
    <div className="bg-white rounded-2xl shadow-soft border border-slate-100 p-6 
                    hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1
                    animate-fadeIn">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-3xl" aria-hidden="true">{flight.airlineLogo}</span>
            <h3 className="text-lg font-semibold text-slate-900">{flight.airline}</h3>
          </div>
          <p className="text-sm text-slate-500">{flight.program}</p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 text-primary-600 font-bold text-2xl">
            <Award className="w-6 h-6" />
            <span>{formatPoints(flight.pointsRequired)}</span>
          </div>
          <p className="text-xs text-slate-500 mt-1">points</p>
        </div>
      </div>

      <div className="border-t border-slate-100 pt-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-3xl font-bold text-slate-900 mb-1">
              {flight.departureTime}
            </div>
            <div className="text-sm text-slate-600 font-medium">
              {flight.origin}
            </div>
          </div>

          <div className="flex-1 px-4 flex flex-col items-center">
            <div className="text-xs text-slate-500 mb-1">{flight.duration}</div>
            <div className="w-full relative">
              <div className="h-0.5 bg-slate-200 w-full"></div>
              <Plane className="w-4 h-4 text-slate-400 absolute top-1/2 left-1/2 
                                -translate-x-1/2 -translate-y-1/2 rotate-90" />
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {flight.stops === 0 ? 'Nonstop' : `${flight.stops} ${flight.stops === 1 ? 'stop' : 'stops'}`}
            </div>
          </div>

          <div>
            <div className="text-3xl font-bold text-slate-900 mb-1 text-right">
              {flight.arrivalTime}
            </div>
            <div className="text-sm text-slate-600 font-medium text-right">
              {flight.destination}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <span className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full font-medium">
              {getCabinClassLabel(flight.cabinClass)}
            </span>
            <span className="text-slate-600">{flight.aircraft}</span>
          </div>
          <div className="text-slate-500">
            {flight.availability} {flight.availability === 1 ? 'seat' : 'seats'} available
          </div>
        </div>

        <button
          className="w-full mt-4 bg-slate-900 text-white py-3 rounded-xl font-semibold
                     hover:bg-slate-800 transition-colors duration-200
                     focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
        >
          View Details
        </button>
      </div>
    </div>
  );
}
