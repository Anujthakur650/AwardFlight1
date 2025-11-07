'use client';

interface CabinClass {
  id: string;
  label: string;
  icon: string;
}

const cabinClasses: CabinClass[] = [
  { id: 'economy', label: 'Economy', icon: '💺' },
  { id: 'premium-economy', label: 'Premium', icon: '🎫' },
  { id: 'business', label: 'Business', icon: '✨' },
];

interface CabinClassSelectorProps {
  label: string;
  selected: string;
  onChange: (value: string) => void;
}

export default function CabinClassSelector({ label, selected, onChange }: CabinClassSelectorProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-2">
        {label}
      </label>
      <div className="grid grid-cols-3 gap-2">
        {cabinClasses.map((cabin) => (
          <button
            key={cabin.id}
            type="button"
            onClick={() => onChange(cabin.id)}
            className={`
              px-4 py-3.5 rounded-xl font-medium transition-all duration-200
              ${
                selected === cabin.id
                  ? 'bg-primary-500 text-white shadow-md scale-105'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-primary-300 hover:bg-primary-50'
              }
            `}
            aria-label={`Select ${cabin.label} class`}
            aria-pressed={selected === cabin.id}
          >
            <div className="flex flex-col items-center gap-1">
              <span className="text-xl">{cabin.icon}</span>
              <span className="text-sm">{cabin.label}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
