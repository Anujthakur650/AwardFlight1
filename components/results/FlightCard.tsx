'use client';

import { useState } from 'react';
import { Plane, Clock, Award, DollarSign, ChevronDown, ChevronUp, Luggage } from 'lucide-react';
import { FlightResult } from '@/types';
import { formatDuration, formatTime, formatPoints, formatCurrency, formatDate, calculateLayover } from '@/lib/utils/format';
import { useAppStore } from '@/lib/store';

interface Props {
  flight: FlightResult;
  onSetAlert: (flight: FlightResult) => void;
}

export default function FlightCard({ flight, onSetAlert }: Props) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { filters } = useAppStore();
  
  const displayPoints = filters.loyaltyProgram === 'all' 
    ? flight.points.all 
    : flight.points[filters.loyaltyProgram];

  const firstLeg = flight.legs[0];
  const lastLeg = flight.legs[flight.legs.length - 1];

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-6">
        {/* Header with Best Value Badge */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-2">
            <Plane className="w-5 h-5 text-blue-600" />
            <span className="text-sm text-gray-600">{flight.legs[0].airline}</span>
          </div>
          {flight.bestValue && (
            <span className="px-3 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-semibold rounded-full">
              Best Value
            </span>
          )}
        </div>

        {/* Flight Route Summary */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div>
            <div className="text-2xl font-bold text-gray-900">{formatTime(firstLeg.departure)}</div>
            <div className="text-sm text-gray-600">{firstLeg.origin.code}</div>
            <div className="text-xs text-gray-500">{formatDate(firstLeg.departure)}</div>
          </div>
          
          <div className="flex flex-col items-center justify-center">
            <div className="text-xs text-gray-500 mb-1">
              {flight.stops === 0 ? 'Non-stop' : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`}
            </div>
            <div className="w-full h-px bg-gray-300 relative">
              <Plane className="w-4 h-4 text-blue-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white" />
            </div>
            <div className="text-xs text-gray-500 mt-1 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {formatDuration(flight.totalDuration)}
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-2xl font-bold text-gray-900">{formatTime(lastLeg.arrival)}</div>
            <div className="text-sm text-gray-600">{lastLeg.destination.code}</div>
            <div className="text-xs text-gray-500">{formatDate(lastLeg.arrival)}</div>
          </div>
        </div>

        {/* Points and Price */}
        <div className="flex items-center justify-between py-4 border-t border-gray-200">
          <div>
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-purple-600" />
              <span className="text-2xl font-bold text-gray-900">
                {formatPoints(displayPoints)}
              </span>
              <span className="text-gray-600">pts</span>
            </div>
            <div className="text-sm text-gray-500 flex items-center gap-1 mt-1">
              <DollarSign className="w-4 h-4" />
              {formatCurrency(flight.cashValue)} value
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <button
              onClick={() => onSetAlert(flight)}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Set Alert
            </button>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium text-gray-700 flex items-center gap-2"
            >
              Details
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Availability Indicator */}
        <div className="flex items-center gap-2 text-sm">
          <span className="text-gray-600">Availability:</span>
          <span className={`font-medium ${
            flight.availability === 'high' ? 'text-green-600' :
            flight.availability === 'medium' ? 'text-yellow-600' :
            'text-red-600'
          }`}>
            {flight.availability.charAt(0).toUpperCase() + flight.availability.slice(1)}
          </span>
        </div>
      </div>

      {/* Expanded Details */}
      {isExpanded && (
        <div className="border-t border-gray-200 bg-gray-50 p-6">
          <div className="space-y-6">
            {/* Flight Timeline */}
            {flight.legs.map((leg, index) => (
              <div key={index} className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-24">
                    <div className="font-semibold text-gray-900">{formatTime(leg.departure)}</div>
                    <div className="text-sm text-gray-600">{leg.origin.code}</div>
                  </div>
                  
                  <div className="flex-1 pt-2">
                    <div className="flex items-center gap-2 mb-2">
                      <Plane className="w-4 h-4 text-gray-400" />
                      <span className="font-medium text-gray-900">{leg.airline}</span>
                      <span className="text-sm text-gray-600">{leg.flightNumber}</span>
                    </div>
                    <div className="text-sm text-gray-600">{leg.aircraft}</div>
                    <div className="text-sm text-gray-500">Duration: {formatDuration(leg.duration)}</div>
                  </div>
                  
                  <div className="flex-shrink-0 w-24 text-right">
                    <div className="font-semibold text-gray-900">{formatTime(leg.arrival)}</div>
                    <div className="text-sm text-gray-600">{leg.destination.code}</div>
                  </div>
                </div>

                {/* Layover */}
                {index < flight.legs.length - 1 && (
                  <div className="ml-28 pl-4 border-l-2 border-dashed border-gray-300 py-2">
                    <div className="text-sm text-gray-600">
                      Layover in {leg.destination.city}: {formatDuration(calculateLayover(leg.arrival, flight.legs[index + 1].departure))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Amenities & Baggage */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <Luggage className="w-4 h-4" />
                  Baggage
                </h4>
                <p className="text-sm text-gray-600">{flight.baggageAllowance}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Amenities</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  {flight.amenities.map((amenity, i) => (
                    <li key={i}>• {amenity}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Points by Program */}
            {filters.loyaltyProgram === 'all' && (
              <div className="pt-4 border-t border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-3">Points Required by Program</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="text-sm">
                    <span className="text-gray-600">Chase UR:</span>
                    <span className="font-medium text-gray-900 ml-2">{formatPoints(flight.points['chase-ur'])}</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-gray-600">Amex MR:</span>
                    <span className="font-medium text-gray-900 ml-2">{formatPoints(flight.points['amex-mr'])}</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-gray-600">Capital One:</span>
                    <span className="font-medium text-gray-900 ml-2">{formatPoints(flight.points['capital-one'])}</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-gray-600">AA Miles:</span>
                    <span className="font-medium text-gray-900 ml-2">{formatPoints(flight.points['aa-aadvantage'])}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
