import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';

interface FAQItem {
  q: string;
  a: string;
}

interface StepFAQProps {
  items: FAQItem[];
}

export function StepFAQ({ items }: StepFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (!items || items.length === 0) return null;

  return (
    <div className="mt-8 pt-8 border-t border-gray-100 dark:border-gray-800">
      <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">Frequently Asked Questions</h4>
      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={i} className="border border-gray-100 dark:border-gray-800 rounded-xl overflow-hidden bg-white dark:bg-gray-900 transition-colors">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
            >
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.q}</span>
              <ChevronDown className={cn(
                "h-4 w-4 text-gray-400 dark:text-gray-500 transition-transform",
                openIndex === i ? "rotate-180" : ""
              )} />
            </button>
            {openIndex === i && (
              <div className="p-4 pt-0 text-sm text-gray-600 dark:text-gray-400 border-t border-gray-50 dark:border-gray-800/50">
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
