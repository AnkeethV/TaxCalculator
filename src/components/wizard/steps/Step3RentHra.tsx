import { useTaxStore } from '../../../lib/store';
import { CurrencyInput } from '../../ui/CurrencyInput';
import { StepFAQ } from '../../ui/StepFAQ';
import { formatCurrency } from '../../../lib/utils';
import { METRO_CITIES } from '../../../lib/constants';

export function Step3RentHra() {
  const { deductions, updateDeductions, salaryComponents } = useTaxStore();
  const { isRenting = false, rentPaid = 0, metroCity = false } = deductions;

  // HRA calculation preview
  const basicSalary = salaryComponents.basicAndDa || 0;
  const hraReceived = salaryComponents.hraReceived || 0;
  const rentExceeding10PercentBasic = Math.max(0, rentPaid * 12 - 0.1 * basicSalary);
  const percentBasic = metroCity ? 0.5 * basicSalary : 0.4 * basicSalary;
  
  const hraExemption = isRenting && rentPaid > 0 && basicSalary > 0 
    ? Math.min(hraReceived, rentExceeding10PercentBasic, percentBasic)
    : 0;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="text-center md:text-left">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Rent & HRA Exemption</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Do you pay rent for your accommodation?</p>
      </div>

      <div className="mt-8 flex gap-4">
        <label className="flex-1 cursor-pointer">
          <input type="radio" className="sr-only peer" checked={isRenting} onChange={() => updateDeductions({ isRenting: true })} />
          <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-xl text-center text-gray-700 dark:text-gray-300 peer-checked:border-brand-500 dark:peer-checked:border-brand-500 peer-checked:bg-brand-50 dark:peer-checked:bg-brand-900/30 peer-checked:text-brand-700 dark:peer-checked:text-brand-300 hover:bg-gray-50 dark:hover:bg-gray-800/50 font-medium transition-all">Yes, I pay rent</div>
        </label>
        <label className="flex-1 cursor-pointer">
          <input type="radio" className="sr-only peer" checked={!isRenting} onChange={() => updateDeductions({ isRenting: false, rentPaid: 0 })} />
          <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-xl text-center text-gray-700 dark:text-gray-300 peer-checked:border-brand-500 dark:peer-checked:border-brand-500 peer-checked:bg-brand-50 dark:peer-checked:bg-brand-900/30 peer-checked:text-brand-700 dark:peer-checked:text-brand-300 hover:bg-gray-50 dark:hover:bg-gray-800/50 font-medium transition-all">No, I don't</div>
        </label>
      </div>

      {isRenting && (
        <div className="space-y-6 p-6 bg-gray-50/50 dark:bg-gray-800/30 rounded-xl border border-gray-200 dark:border-gray-800 mt-6 transition-colors">
          <CurrencyInput 
            label="Monthly Rent Paid" 
            value={rentPaid} 
            onChange={(v) => updateDeductions({ rentPaid: v })} 
          />

          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Do you live in a Metro City?</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" checked={metroCity} onChange={() => updateDeductions({ metroCity: true })} className="text-brand-600 focus:ring-brand-500 bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-600" />
                <span className="text-sm text-gray-800 dark:text-gray-200">Yes (50% Basic limit)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" checked={!metroCity} onChange={() => updateDeductions({ metroCity: false })} className="text-brand-600 focus:ring-brand-500 bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-600" />
                <span className="text-sm text-gray-800 dark:text-gray-200">No (40% Basic limit)</span>
              </label>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Metro cities: {METRO_CITIES.join(', ')}</p>
          </div>

          <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-center bg-white dark:bg-gray-900 p-4 rounded-lg shadow-sm border border-brand-100 dark:border-brand-900/50">
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Estimated HRA Exemption</span>
              <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{formatCurrency(hraExemption)}</span>
            </div>
          </div>
        </div>
      )}

      <StepFAQ items={[
        { q: "Who can claim HRA exemption?", a: "Salaried individuals who receive HRA as part of their salary and pay rent for accommodation." },
        { q: "What if I live with my parents?", a: "You can pay rent to your parents and claim HRA, provided they own the property and declare the rental income in their tax returns." },
        { q: "Is PAN of landlord required?", a: "Yes, if the annual rent paid exceeds ₹1,00,000 (i.e., more than ₹8,333 per month)." }
      ]} />
    </div>
  );
}
