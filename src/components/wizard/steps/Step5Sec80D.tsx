import { useTaxStore } from '../../../lib/store';
import { CurrencyInput } from '../../ui/CurrencyInput';
import { StepFAQ } from '../../ui/StepFAQ';
import { LIMITS } from '../../../lib/constants';

export function Step5Sec80D() {
  const { deductions, updateDeductions } = useTaxStore();

  const maxSelfFamily = LIMITS.SEC_80D_SELF; // 25,000
  const maxParents = deductions.sec80d_parentsSenior ? LIMITS.SEC_80D_SENIOR : LIMITS.SEC_80D_SELF; // 50k or 25k
  
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="text-center md:text-left">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Section 80D - Health Insurance</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Premiums paid for medical insurance.</p>
      </div>

      <div className="space-y-6 mt-8">
        <div className="p-5 bg-gray-50/50 dark:bg-gray-800/30 rounded-xl border border-gray-200 dark:border-gray-800 transition-colors">
          <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-4">Self, Spouse & Children</h3>
          <CurrencyInput 
            label="Annual Premium Paid" 
            value={deductions.sec80d_selfFamily || 0} 
            onChange={(v) => updateDeductions({ sec80d_selfFamily: v })} 
            error={deductions.sec80d_selfFamily! > maxSelfFamily ? `Max eligible limit is ₹${maxSelfFamily.toLocaleString()}` : undefined}
          />
        </div>

        <div className="p-5 bg-gray-50/50 dark:bg-gray-800/30 rounded-xl border border-gray-200 dark:border-gray-800 transition-colors">
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-semibold text-gray-800 dark:text-gray-200">Parents</h3>
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="checkbox" 
                checked={deductions.sec80d_parentsSenior || false} 
                onChange={(e) => updateDeductions({ sec80d_parentsSenior: e.target.checked })} 
                className="text-brand-600 rounded focus:ring-brand-500 bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-600"
              />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Any parent is 60+ yrs?</span>
            </label>
          </div>
          <CurrencyInput 
            label="Annual Premium Paid" 
            value={deductions.sec80d_parents || 0} 
            onChange={(v) => updateDeductions({ sec80d_parents: v })} 
            error={deductions.sec80d_parents! > maxParents ? `Max eligible limit is ₹${maxParents.toLocaleString()}` : undefined}
          />
        </div>

        <div className="p-5 bg-gray-50/50 dark:bg-gray-800/30 rounded-xl border border-gray-200 dark:border-gray-800 transition-colors">
          <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-4">Preventive Health Checkup</h3>
          <CurrencyInput 
            label="Cost of Checkup (Max ₹5,000 overall)" 
            value={deductions.sec80d_checkup || 0} 
            onChange={(v) => updateDeductions({ sec80d_checkup: v })} 
          />
        </div>
      </div>

      <StepFAQ items={[
        { q: "Is preventive health checkup limit extra?", a: "No, the ₹5,000 limit for checkups is included within the overall limits of ₹25,000 or ₹50,000." },
        { q: "Can I claim cash payments?", a: "Premiums must be paid by any mode other than cash. However, cash payments for preventive health checkups are allowed." }
      ]} />
    </div>
  );
}
