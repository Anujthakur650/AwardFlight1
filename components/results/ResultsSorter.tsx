'use client';

import { ArrowUpDown } from 'lucide-react';
import { SortOption } from '@/types';

interface Props {
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
}

export default function ResultsSorter({ sortBy, onSortChange }: Props) {
  const sortOptions: { value: SortOption; label: string }[] = [
    { value: 'best-value', label: 'Best Value' },
    { value: 'fewest-points', label: 'Fewest Points' },
    { value: 'shortest-duration', label: 'Shortest Duration' },
    { value: 'fewest-stops', label: 'Fewest Stops' },
  ];

  return (
    <div className="flex items-center gap-3 bg-white rounded-lg shadow-md p-4">
      <ArrowUpDown className="w-5 h-5 text-gray-600" />
      <span className="text-sm font-medium text-gray-700">Sort by:</span>
      <div className="flex gap-2">
        {sortOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => onSortChange(option.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              sortBy === option.value
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
