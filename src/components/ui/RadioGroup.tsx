import React from 'react';
import { cn } from '../../lib/utils';

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
}

interface RadioGroupProps {
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function RadioGroup({ options, value, onChange, className }: RadioGroupProps) {
  return (
    <div className={cn("grid gap-4 w-full", className)}>
      {options.map((option) => {
        const isSelected = value === option.value;
        return (
          <label
            key={option.value}
            className={cn(
              "relative flex flex-col cursor-pointer rounded-2xl border p-5 transition-all duration-300",
              isSelected 
                ? "border-brand-500 bg-brand-50/30 dark:bg-brand-900/10 shadow-[0_0_0_1px_rgba(139,92,246,1)] dark:shadow-[0_0_0_1px_rgba(167,139,250,1)] scale-[1.02]" 
                : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-md"
            )}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={cn(
                "p-2.5 rounded-xl transition-colors",
                isSelected ? "bg-brand-100 text-brand-600 dark:bg-brand-900/50 dark:text-brand-400" : "bg-gray-50 text-gray-500 dark:bg-gray-800/50 dark:text-gray-400"
              )}>
                {option.icon}
              </div>
              <div className={cn(
                "h-5 w-5 rounded-full border flex items-center justify-center transition-colors",
                isSelected ? "border-brand-600 dark:border-brand-400" : "border-gray-300 dark:border-gray-600"
              )}>
                {isSelected && <div className="h-2.5 w-2.5 rounded-full bg-brand-600 dark:bg-brand-400" />}
              </div>
            </div>
            
            <input
              type="radio"
              name="radio-group"
              value={option.value}
              checked={isSelected}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            
            <div className="flex flex-col">
              <span className={cn(
                "text-base font-bold mb-1 transition-colors",
                isSelected ? "text-brand-900 dark:text-brand-100" : "text-gray-900 dark:text-gray-100"
              )}>
                {option.label}
              </span>
              {option.description && (
                <span className={cn(
                  "text-sm transition-colors",
                  isSelected ? "text-brand-700/80 dark:text-brand-300/80" : "text-gray-500 dark:text-gray-400"
                )}>
                  {option.description}
                </span>
              )}
            </div>
          </label>
        );
      })}
    </div>
  );
}
