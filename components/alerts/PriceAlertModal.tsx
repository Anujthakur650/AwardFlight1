'use client';

import { useState } from 'react';
import { X, Bell } from 'lucide-react';
import { FlightResult, PriceAlert } from '@/types';
import { useAppStore } from '@/lib/store';
import { formatPoints } from '@/lib/utils/format';

interface Props {
  flight: FlightResult;
  onClose: () => void;
}

export default function PriceAlertModal({ flight, onClose }: Props) {
  const { searchData, filters, addPriceAlert } = useAppStore();
  const [targetPoints, setTargetPoints] = useState(
    Math.floor(flight.points[filters.loyaltyProgram === 'all' ? 'all' : filters.loyaltyProgram] * 0.9)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!searchData) return;

    const priceAlert: PriceAlert = {
      id: Date.now().toString(),
      searchData,
      targetPoints,
      currentPoints: flight.points[filters.loyaltyProgram === 'all' ? 'all' : filters.loyaltyProgram],
      active: true,
      createdAt: Date.now(),
    };

    addPriceAlert(priceAlert);
    
    // Show success message
    window.alert('Price alert set! We\'ll notify you when the price drops to ' + formatPoints(targetPoints) + ' points or below.');
    
    onClose();
  };

  const currentPoints = flight.points[filters.loyaltyProgram === 'all' ? 'all' : filters.loyaltyProgram];
  const savings = currentPoints - targetPoints;
  const savingsPercent = Math.round((savings / currentPoints) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-blue-600" />
            <h2 className="text-xl font-semibold text-gray-900">Set Price Alert</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Current Price */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm text-gray-600 mb-1">Current Price</div>
            <div className="text-2xl font-bold text-gray-900">
              {formatPoints(currentPoints)} points
            </div>
          </div>

          {/* Target Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Alert me when price drops to:
            </label>
            <div className="relative">
              <input
                type="number"
                value={targetPoints}
                onChange={(e) => setTargetPoints(Number(e.target.value))}
                min={0}
                max={currentPoints}
                step={100}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <span className="absolute right-4 top-3 text-gray-500">points</span>
            </div>
            
            <input
              type="range"
              value={targetPoints}
              onChange={(e) => setTargetPoints(Number(e.target.value))}
              min={Math.floor(currentPoints * 0.5)}
              max={currentPoints}
              step={100}
              className="w-full mt-3 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            
            {targetPoints < currentPoints && (
              <div className="mt-2 text-sm text-green-600 font-medium">
                Save {formatPoints(savings)} points ({savingsPercent}% off)
              </div>
            )}
          </div>

          {/* Flight Summary */}
          <div className="border-t border-gray-200 pt-4">
            <div className="text-sm text-gray-600 mb-2">Monitoring:</div>
            <div className="font-medium text-gray-900">
              {flight.legs[0].origin.code} → {flight.legs[flight.legs.length - 1].destination.code}
            </div>
            <div className="text-sm text-gray-600">
              {flight.legs[0].airline} • {flight.stops === 0 ? 'Non-stop' : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`}
            </div>
          </div>

          {/* Info Message */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              This alert will be saved in your browser. You'll see a notification banner when we detect the price has dropped.
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Set Alert
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
