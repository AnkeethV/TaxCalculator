import { useTaxStore, type AgeCategory } from '../../../lib/store';
import { RadioGroup } from '../../ui/RadioGroup';
import { StepFAQ } from '../../ui/StepFAQ';
import { User, Crown } from 'lucide-react';

export function Step0Age() {
  const taxpayerInfo = useTaxStore((state) => state.taxpayerInfo);
  const updateTaxpayerInfo = useTaxStore((state) => state.updateTaxpayerInfo);

  const options = [
    { 
      value: 'below_60', 
      label: 'Below 60 years', 
      description: 'Standard tax slabs apply',
      icon: <User className="h-5 w-5" />
    },
    { 
      value: '60_to_80', 
      label: '60 to 80 years', 
      description: 'Senior citizen tax slabs apply',
      icon: <User className="h-5 w-5" />
    },
    { 
      value: 'above_80', 
      label: 'Above 80 years', 
      description: 'Super senior citizen tax slabs apply',
      icon: <Crown className="h-5 w-5 text-yellow-500" />
    },
  ];

  const faqs = [
    {
      q: "Why do you need my age?",
      a: "The Income Tax Department provides different basic exemption limits for regular individuals (₹2.5L/3L), senior citizens (₹3L), and super senior citizens (₹5L) under the old regime."
    },
    {
      q: "Does age matter in the New Tax Regime?",
      a: "No, under the new tax regime, the tax slabs are the same for all age groups. However, we still need it to accurately calculate your old regime tax for comparison."
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center md:text-left">
        <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">What is your age category?</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg">Select your age as on March 31, 2026.</p>
      </div>
      
      <div className="mt-8">
        <RadioGroup 
          options={options} 
          value={taxpayerInfo.ageCategory} 
          onChange={(val) => updateTaxpayerInfo({ ageCategory: val as AgeCategory })}
          className="grid-cols-1 md:grid-cols-3"
        />
      </div>

      <StepFAQ items={faqs} />
    </div>
  );
}
