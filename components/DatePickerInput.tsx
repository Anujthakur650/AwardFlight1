'use client';

import { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { Calendar } from 'lucide-react';

interface DatePickerInputProps {
  label: string;
  selected: Date | null;
  onChange: (date: Date | null) => void;
}

export default function DatePickerInput({ label, selected, onChange }: DatePickerInputProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-2">
        {label}
      </label>
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none z-10">
          <Calendar className="w-5 h-5" />
        </div>
        <DatePicker
          selected={selected}
          onChange={onChange}
          minDate={new Date()}
          dateFormat="MMM d, yyyy"
          placeholderText="Select date"
          className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl 
                     focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                     transition-all duration-200 text-slate-900 placeholder:text-slate-400"
          calendarClassName="modern-datepicker"
          aria-label={label}
        />
      </div>
    </div>
  );
}
