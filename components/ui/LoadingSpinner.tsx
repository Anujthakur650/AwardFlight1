'use client';

import { Loader2 } from 'lucide-react';

export default function LoadingSpinner({ message = 'Searching award flights...' }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
      <p className="text-gray-600 font-medium">{message}</p>
      <p className="text-gray-500 text-sm mt-2">This may take a few moments</p>
    </div>
  );
}
