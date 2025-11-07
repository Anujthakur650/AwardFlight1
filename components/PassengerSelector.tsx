'use client';

import { Users, Minus, Plus } from 'lucide-react';

interface PassengerSelectorProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

export default function PassengerSelector({ 
  label, 
  value, 
  onChange, 
  min = 1, 
  max = 9 
}: PassengerSelectorProps) {
  const handleDecrement = () => {
    if (value > min) onChange(value - 1);
  };

  const handleIncrement = () => {
    if (value < max) onChange(value + 1);
  };

  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-2">
        {label}
      </label>
      <div className="relative flex items-center">
        <div className="absolute left-4 text-slate-400 pointer-events-none">
          <Users className="w-5 h-5" />
        </div>
        <div className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl 
                        flex items-center justify-between">
          <span className="text-slate-900 font-medium">
            {value} {value === 1 ? 'Passenger' : 'Passengers'}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDecrement}
              disabled={value <= min}
              className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-50 
                         disabled:cursor-not-allowed transition-colors flex items-center justify-center"
              aria-label="Decrease passengers"
            >
              <Minus className="w-4 h-4 text-slate-700" />
            </button>
            <button
              type="button"
              onClick={handleIncrement}
              disabled={value >= max}
              className="w-8 h-8 rounded-lg bg-primary-500 hover:bg-primary-600 disabled:opacity-50 
                         disabled:cursor-not-allowed transition-colors flex items-center justify-center"
              aria-label="Increase passengers"
            >
              <Plus className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
