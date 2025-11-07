'use client';

import { useEffect, useState } from 'react';
import { Calendar as CalendarIcon } from 'lucide-react';
import { format, addDays, subDays } from 'date-fns';
import { getFlexibleDates } from '@/lib/api/mock-flights';
import { formatPoints } from '@/lib/utils/format';

interface Props {
  origin: string;
  destination: string;
  centerDate: string;
  onDateSelect: (date: string) => void;
}

export default function FlexibleDateCalendar({ origin, destination, centerDate, onDateSelect }: Props) {
  const [dates, setDates] = useState<Array<{ date: string; points: number; availability: string }>>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(centerDate);

  useEffect(() => {
    loadDates();
  }, [origin, destination, centerDate]);

  const loadDates = async () => {
    setLoading(true);
    try {
      const data = await getFlexibleDates(origin, destination, centerDate);
      setDates(data);
    } catch (error) {
      console.error('Failed to load flexible dates:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDateClick = (date: string) => {
    setSelectedDate(date);
    onDateSelect(date);
  };

  const minPoints = Math.min(...dates.map(d => d.points));

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center gap-2 mb-4">
        <CalendarIcon className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-900">Flexible Dates</h3>
      </div>

      {loading ? (
        <div className="grid grid-cols-7 gap-2">
          {[...Array(7)].map((_, i) => (
            <div key={i} className="h-20 bg-gray-100 rounded-lg animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-7 gap-2">
          {dates.map((dateInfo) => {
            const date = new Date(dateInfo.date);
            const isSelected = dateInfo.date === selectedDate;
            const isLowest = dateInfo.points === minPoints;
            
            return (
              <button
                key={dateInfo.date}
                onClick={() => handleDateClick(dateInfo.date)}
                className={`p-3 rounded-lg transition-all border-2 ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50'
                    : isLowest
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-xs text-gray-600 mb-1">
                  {format(date, 'EEE')}
                </div>
                <div className="text-lg font-bold text-gray-900 mb-1">
                  {format(date, 'd')}
                </div>
                <div className={`text-xs font-semibold ${
                  isLowest ? 'text-green-600' : 'text-gray-700'
                }`}>
                  {formatPoints(dateInfo.points)}
                </div>
                <div className="mt-1">
                  <div className={`h-1.5 w-full rounded-full ${
                    dateInfo.availability === 'high' ? 'bg-green-500' :
                    dateInfo.availability === 'medium' ? 'bg-yellow-500' :
                    'bg-red-500'
                  }`} />
                </div>
              </button>
            );
          })}
        </div>
      )}

      <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between text-sm">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-green-500" />
            <span className="text-gray-600">High</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-yellow-500" />
            <span className="text-gray-600">Medium</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-red-500" />
            <span className="text-gray-600">Low</span>
          </div>
        </div>
        <div className="text-gray-600">
          <span className="font-semibold text-green-600">Green border</span> = Lowest price
        </div>
      </div>
    </div>
  );
}
