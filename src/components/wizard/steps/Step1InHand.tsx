import { useState } from 'react';
import { useTaxStore } from '../../../lib/store';
import { CurrencyInput } from '../../ui/CurrencyInput';
import { StepFAQ } from '../../ui/StepFAQ';

export function Step1InHand() {
  const taxpayerInfo = useTaxStore((state) => state.taxpayerInfo);
  const updateTaxpayerInfo = useTaxStore((state) => state.updateTaxpayerInfo);
  const [error, setError] = useState<string | undefined>();

  const handleChange = (val: number) => {
    updateTaxpayerInfo({ monthlyInHand: val });
    if (val > 0 && val < 1000) {
      setError("Please enter a valid monthly salary (min ₹1,000).");
    } else if (val > 5000000) {
      setError("Value too high. Please enter your monthly, not annual, in-hand salary.");
    } else {
      setError(undefined);
    }
  };

  const faqs = [
    {
      q: "What is monthly in-hand salary?",
      a: "It's the actual amount credited to your bank account every month after all deductions (PF, PT, TDS, etc.)."
    },
    {
      q: "Why do you need my in-hand salary instead of CTC?",
      a: "CTC includes employer contributions and variable pay which can be confusing. Your in-hand salary helps us estimate your base income more accurately."
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center md:text-left">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">What is your monthly in-hand salary?</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">The amount you actually receive in your bank account each month.</p>
      </div>
      
      <div className="mt-8 max-w-md mx-auto md:mx-0">
        <CurrencyInput
          value={taxpayerInfo.monthlyInHand}
          onChange={handleChange}
          error={error}
          placeholder="e.g. 50,000"
          autoFocus
        />
      </div>

      <StepFAQ items={faqs} />
    </div>
  );
}
