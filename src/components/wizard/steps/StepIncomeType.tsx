import { useTaxStore } from '../../../lib/store';
import { Briefcase, Laptop, Store } from 'lucide-react';

export function StepIncomeType() {
  const { taxpayerInfo, updateTaxpayerInfo } = useTaxStore();

  const options = [
    { 
      id: 'salaried', 
      label: 'Salaried', 
      desc: 'Monthly salary from an employer',
      icon: Briefcase,
      color: 'blue'
    },
    { 
      id: 'freelancer', 
      label: 'Freelancer', 
      desc: 'Independent professional/Gig worker',
      icon: Laptop,
      color: 'purple'
    },
    { 
      id: 'business', 
      label: 'Business', 
      desc: 'Manufacturer, trader, or shop owner',
      icon: Store,
      color: 'emerald'
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center md:text-left">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">How do you earn?</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg">Select your primary income source to customize your experience.</p>
      </div>
      
      <div className="grid grid-cols-1 gap-4 mt-8 max-w-xl mx-auto w-full">
        {options.map((type) => {
          const Icon = type.icon;
          const isSelected = taxpayerInfo.incomeType === type.id;
          
          return (
            <button 
              key={type.id}
              onClick={() => updateTaxpayerInfo({ incomeType: type.id as any })}
              className={`relative p-6 rounded-2xl border-2 text-left transition-all duration-300 group ${
                isSelected 
                  ? 'border-brand-600 bg-brand-50/30 dark:bg-brand-900/20 dark:border-brand-500 shadow-md shadow-brand-500/10' 
                  : 'border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900/50 hover:border-brand-200 dark:hover:border-brand-800 hover:shadow-lg'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl transition-colors ${
                  isSelected 
                    ? 'bg-brand-600 text-white' 
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 group-hover:bg-brand-100 dark:group-hover:bg-brand-900/40 group-hover:text-brand-600'
                }`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className={`font-bold text-lg ${isSelected ? 'text-gray-900 dark:text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                    {type.label}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-snug mt-0.5">
                    {type.desc}
                  </p>
                </div>
              </div>
              
              {isSelected && (
                <div className="absolute top-4 right-4">
                  <div className="w-5 h-5 bg-brand-600 dark:bg-brand-500 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
