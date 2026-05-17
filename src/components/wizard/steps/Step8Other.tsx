import { useTaxStore } from '../../../lib/store';
import { CurrencyInput } from '../../ui/CurrencyInput';
import { StepFAQ } from '../../ui/StepFAQ';

export function Step8Other() {
  const { deductions, updateDeductions, taxpayerInfo } = useTaxStore();

  const isSenior = taxpayerInfo.ageCategory !== 'below_60';

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="text-center md:text-left">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Other Income & Deductions</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Capture any final details before calculating.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 max-h-[50vh] overflow-y-auto pr-2 pb-4 scroll-smooth custom-scrollbar">
        
        <div className="p-5 bg-gray-50/50 dark:bg-gray-800/30 rounded-xl border border-gray-200 dark:border-gray-800 col-span-1 md:col-span-2 transition-colors">
          <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-4">Interest Income (Additions)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <CurrencyInput 
              label="Savings Bank Interest" 
              value={deductions.savingsInterest || 0} 
              onChange={(v) => updateDeductions({ savingsInterest: v })} 
            />
            <CurrencyInput 
              label="FD / RD / Other Interest" 
              value={deductions.fdInterest || 0} 
              onChange={(v) => updateDeductions({ fdInterest: v })} 
            />
          </div>
          {isSenior ? (
            <p className="text-xs text-emerald-600 dark:text-emerald-500 mt-2">As a senior citizen, you get up to ₹50,000 deduction (Section 80TTB) on all interest income.</p>
          ) : (
            <p className="text-xs text-emerald-600 dark:text-emerald-500 mt-2">You get up to ₹10,000 deduction (Section 80TTA) on Savings Bank interest only.</p>
          )}
        </div>

        <CurrencyInput 
          label="Professional Tax Paid (Annual)" 
          value={deductions.profTax || 0} 
          onChange={(v) => updateDeductions({ profTax: v })} 
          className="col-span-1"
        />
        
        <CurrencyInput 
          label="LTA Claimed (Tax Exempt)" 
          value={deductions.ltaClaimed || 0} 
          onChange={(v) => updateDeductions({ ltaClaimed: v })} 
          className="col-span-1"
        />
        
        <CurrencyInput 
          label="80G Donations (Eligible Amount)" 
          value={deductions.donations80g || 0} 
          onChange={(v) => updateDeductions({ donations80g: v })} 
          className="col-span-1 md:col-span-2"
        />

      </div>

      <StepFAQ items={[
        { q: "Do I have to declare savings interest?", a: "Yes, all interest income must be declared under 'Income from Other Sources'. Deductions under 80TTA/80TTB will be automatically applied by our engine." }
      ]} />
    </div>
  );
}
