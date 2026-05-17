import { useState, useEffect } from 'react';
import { cn } from '../../lib/utils';
import { IndianRupee } from 'lucide-react';

interface CurrencyInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
  value: number;
  onChange: (value: number) => void;
  error?: string;
  label?: string;
}

export function CurrencyInput({ value, onChange, error, label, className, ...props }: CurrencyInputProps) {
  const [displayValue, setDisplayValue] = useState(value ? value.toString() : '');

  useEffect(() => {
    if (value !== parseInt(displayValue.replace(/,/g, ''), 10) && !(value === 0 && displayValue === '')) {
      setDisplayValue(value ? new Intl.NumberFormat('en-IN').format(value) : '');
    }
  }, [value, displayValue]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/[^0-9]/g, '');
    if (rawValue === '') {
      setDisplayValue('');
      onChange(0);
      return;
    }
    const numValue = parseInt(rawValue, 10);
    setDisplayValue(new Intl.NumberFormat('en-IN').format(numValue));
    onChange(numValue);
  };

  return (
    <div className={cn("w-full flex flex-col gap-1.5", className)}>
      {label && <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>}
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
          <IndianRupee className="h-4 w-4 text-gray-500 dark:text-gray-400 group-focus-within:text-brand-500 transition-colors" />
        </div>
        <input
          type="text"
          value={displayValue}
          onChange={handleChange}
          className={cn(
            "block w-full pl-10 pr-4 py-3.5 bg-white dark:bg-gray-800/50 border rounded-xl text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none transition-all duration-300",
            error 
              ? "border-red-300 dark:border-red-500/50 focus:ring-4 focus:ring-red-100 dark:focus:ring-red-900/20 focus:border-red-500" 
              : "border-gray-200 dark:border-gray-700 focus:ring-4 focus:ring-brand-100 dark:focus:ring-brand-900/20 focus:border-brand-500 hover:border-gray-300 dark:hover:border-gray-600"
          )}
          {...props}
        />
      </div>
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
