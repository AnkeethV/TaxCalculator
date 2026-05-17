import { useTaxStore } from '../../../lib/store';
import { CurrencyInput } from '../../ui/CurrencyInput';
import { StepFAQ } from '../../ui/StepFAQ';

export function Step7NPS() {
  const { deductions, updateDeductions } = useTaxStore();

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="text-center md:text-left">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">National Pension System (NPS)</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Additional tax benefits beyond 80C.</p>
      </div>

      <div className="space-y-6 mt-8">
        <div className="p-5 bg-gray-50/50 dark:bg-gray-800/30 rounded-xl border border-gray-200 dark:border-gray-800 transition-colors">
          <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Your Contribution (Sec 80CCD 1B)</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">An extra deduction of up to ₹50,000 exclusively for NPS contributions, over and above 80C.</p>
          <CurrencyInput 
            label="Annual NPS Contribution" 
            value={deductions.sec80ccd1b_nps || 0} 
            onChange={(v) => updateDeductions({ sec80ccd1b_nps: v })} 
          />
          {deductions.sec80ccd1b_nps! > 50000 && (
             <p className="text-xs text-amber-600 dark:text-amber-500 mt-2">Maximum exclusive benefit under 80CCD(1B) is ₹50,000.</p>
          )}
        </div>

        <div className="p-5 bg-gray-50/50 dark:bg-gray-800/30 rounded-xl border border-gray-200 dark:border-gray-800 transition-colors">
          <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Employer Contribution (Sec 80CCD 2)</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">If your employer contributes to your NPS tier-1 account (usually up to 10% or 14% of Basic).</p>
          <CurrencyInput 
            label="Employer's Annual Contribution" 
            value={deductions.sec80ccd2_employerNps || 0} 
            onChange={(v) => updateDeductions({ sec80ccd2_employerNps: v })} 
          />
        </div>
      </div>

      <StepFAQ items={[
        { q: "Is employer NPS contribution tax-free in the New Regime?", a: "Yes! Section 80CCD(2) employer contributions are deductible in BOTH old and new regimes." },
        { q: "Can I claim 80CCD(1B) in the New Regime?", a: "No, the extra ₹50,000 deduction is only available in the Old Tax Regime." }
      ]} />
    </div>
  );
}
