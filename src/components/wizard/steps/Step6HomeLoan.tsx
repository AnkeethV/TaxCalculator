import { useTaxStore } from '../../../lib/store';
import { CurrencyInput } from '../../ui/CurrencyInput';
import { RadioGroup } from '../../ui/RadioGroup';
import { StepFAQ } from '../../ui/StepFAQ';

export function Step6HomeLoan() {
  const { deductions, updateDeductions } = useTaxStore();

  const loanTypes = [
    { value: 'self', label: 'Self Occupied', description: 'You live in this house (Max deduction ₹2L)' },
    { value: 'rented', label: 'Let Out / Rented', description: 'You have rented it out (No limit on interest deduction)' },
    { value: 'construction', label: 'Under Construction', description: 'Pre-construction interest applies' }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="text-center md:text-left">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Home Loan Interest (Section 24b)</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Do you have an active home loan?</p>
      </div>

      <div className="space-y-6 mt-8">
        <RadioGroup 
          options={loanTypes} 
          value={deductions.homeLoanType || ''} 
          onChange={(val) => updateDeductions({ homeLoanType: val as any })}
        />

        {deductions.homeLoanType && (
          <div className="p-6 bg-gray-50/50 dark:bg-gray-800/30 rounded-xl border border-gray-200 dark:border-gray-800 animate-in slide-in-from-top-2">
            <CurrencyInput 
              label="Total Interest Paid / Payable in FY 2025-26" 
              value={deductions.homeLoanInterest || 0} 
              onChange={(v) => updateDeductions({ homeLoanInterest: v })} 
            />
            
            {deductions.homeLoanType === 'self' && deductions.homeLoanInterest! > 200000 && (
              <p className="text-xs text-amber-600 dark:text-amber-500 mt-2">For self-occupied properties, maximum deduction allowed is ₹2,00,000.</p>
            )}
            
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <label className="flex items-center justify-between cursor-pointer group">
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-200 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">First time home buyer?</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Loan sanctioned between Apr 2019 - Mar 2022 (Section 80EEA)</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={deductions.homeLoanDate === '80eea'} 
                  onChange={(e) => updateDeductions({ homeLoanDate: e.target.checked ? '80eea' : '' })} 
                  className="w-4 h-4 text-brand-600 focus:ring-brand-500 bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-600 rounded"
                />
              </label>
            </div>
          </div>
        )}
      </div>

      <StepFAQ items={[
        { q: "Is home loan interest deductible in New Tax Regime?", a: "Only for 'Let Out' properties. For self-occupied properties, the ₹2L deduction is NOT available under the new tax regime." },
        { q: "What about the principal amount?", a: "The principal portion of your home loan EMI is claimed under Section 80C, up to the overall ₹1.5L limit." }
      ]} />
    </div>
  );
}
