import { useTaxStore } from '../../../lib/store';
import { CurrencyInput } from '../../ui/CurrencyInput';
import { StepFAQ } from '../../ui/StepFAQ';
import { formatCurrency } from '../../../lib/utils';
import { LIMITS } from '../../../lib/constants';

export function Step4Sec80C() {
  const { deductions, updateDeductions } = useTaxStore();

  const total80c = 
    (deductions.sec80c_epf || 0) +
    (deductions.sec80c_ppf || 0) +
    (deductions.sec80c_elss || 0) +
    (deductions.sec80c_lic || 0) +
    (deductions.sec80c_nsc || 0) +
    (deductions.sec80c_ssy || 0) +
    (deductions.sec80c_tuition || 0) +
    (deductions.sec80c_hlPrincipal || 0) +
    (deductions.sec80c_fd || 0) +
    (deductions.sec80c_other || 0);

  const percentage = Math.min((total80c / LIMITS.SEC_80C) * 100, 100);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="text-center md:text-left">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Section 80C Investments</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Maximum deduction limit is ₹1,50,000.</p>
      </div>

      <div className="sticky top-0 z-10 bg-white dark:bg-gray-900 pt-2 pb-4 border-b border-gray-100 dark:border-gray-800 transition-colors">
        <div className="flex justify-between text-sm mb-2">
          <span className="font-medium text-gray-700 dark:text-gray-300">Total Utilized</span>
          <span className="font-bold text-brand-700 dark:text-brand-400">{formatCurrency(Math.min(total80c, LIMITS.SEC_80C))} / {formatCurrency(LIMITS.SEC_80C)}</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div 
            className="h-2 rounded-full transition-all duration-300"
            style={{ 
              width: `${percentage}%`,
              backgroundColor: percentage >= 100 ? '#10b981' : '#7c3aed' 
            }}
          />
        </div>
        {total80c > LIMITS.SEC_80C && (
          <p className="text-xs text-amber-600 dark:text-amber-500 mt-2">You've invested {formatCurrency(total80c - LIMITS.SEC_80C)} more than the limit. Only ₹1.5L will be considered.</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 max-h-[40vh] overflow-y-auto pr-2 pb-4 scroll-smooth">
        <CurrencyInput label="Employee PF (EPF)" value={deductions.sec80c_epf || 0} onChange={(v) => updateDeductions({ sec80c_epf: v })} />
        <CurrencyInput label="Public Provident Fund (PPF)" value={deductions.sec80c_ppf || 0} onChange={(v) => updateDeductions({ sec80c_ppf: v })} />
        <CurrencyInput label="ELSS Mutual Funds" value={deductions.sec80c_elss || 0} onChange={(v) => updateDeductions({ sec80c_elss: v })} />
        <CurrencyInput label="Life Insurance Premium" value={deductions.sec80c_lic || 0} onChange={(v) => updateDeductions({ sec80c_lic: v })} />
        <CurrencyInput label="National Savings Cert. (NSC)" value={deductions.sec80c_nsc || 0} onChange={(v) => updateDeductions({ sec80c_nsc: v })} />
        <CurrencyInput label="Sukanya Samriddhi Yojana" value={deductions.sec80c_ssy || 0} onChange={(v) => updateDeductions({ sec80c_ssy: v })} />
        <CurrencyInput label="Children Tuition Fees" value={deductions.sec80c_tuition || 0} onChange={(v) => updateDeductions({ sec80c_tuition: v })} />
        <CurrencyInput label="Home Loan Principal" value={deductions.sec80c_hlPrincipal || 0} onChange={(v) => updateDeductions({ sec80c_hlPrincipal: v })} />
        <CurrencyInput label="5-Year Tax Saving FD" value={deductions.sec80c_fd || 0} onChange={(v) => updateDeductions({ sec80c_fd: v })} />
        <CurrencyInput label="Other 80C Investments" value={deductions.sec80c_other || 0} onChange={(v) => updateDeductions({ sec80c_other: v })} />
      </div>

      <StepFAQ items={[
        { q: "Is 80C applicable in the New Regime?", a: "No, Section 80C deductions are only available in the Old Tax Regime." },
        { q: "Does EPF automatically count towards 80C?", a: "Yes, your employee share of EPF contribution counts towards the 1.5L limit." }
      ]} />
    </div>
  );
}
