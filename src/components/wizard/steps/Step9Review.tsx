import { useNavigate } from 'react-router-dom';
import { useTaxStore } from '../../../lib/store';
import { calculateTaxes } from '../../../lib/taxEngine';
import { formatCurrency } from '../../../lib/utils';
import { CheckCircle2 } from 'lucide-react';

export function Step9Review() {
  const store = useTaxStore();
  const navigate = useNavigate();

  const handleCalculate = () => {
    const results = calculateTaxes(
      store.taxpayerInfo, 
      store.salaryComponents, 
      store.deductions,
      store.freelancerIncome as any,
      store.businessIncome as any,
      store.capitalGainsTransactions
    );
    store.setResults(results);
    navigate('/results');
  };

  const totalCGGain = store.capitalGainsTransactions.reduce((acc, tx) => acc + (tx.saleConsideration - tx.costOfAcquisition), 0);

  const totalSalaryGross = 
    (store.salaryComponents.basicAndDa || 0) + 
    (store.salaryComponents.hraReceived || 0) + 
    (store.salaryComponents.specialAllowance || 0) + 
    (store.salaryComponents.bonus || 0) + 
    (store.salaryComponents.lta || 0);

  const netFreelancerIncome = store.freelancerIncome.isPresumptive
    ? (store.freelancerIncome.grossReceipts || 0) * 0.5
    : Math.max(0, (store.freelancerIncome.grossReceipts || 0) - (store.freelancerIncome.businessExpenses || 0));

  const netBusinessIncome = store.businessIncome.isPresumptive
    ? ((Math.max(0, (store.businessIncome.totalTurnover || 0) - (store.businessIncome.digitalTurnover || 0)) * 0.08) + ((store.businessIncome.digitalTurnover || 0) * 0.06))
    : Math.max(0, (store.businessIncome.totalTurnover || 0) - (store.businessIncome.businessExpenses || 0));

  return (
    <div className="space-y-6 animate-in fade-in duration-300 flex flex-col h-full min-h-[400px]">
      <div className="text-center md:text-left">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Review & Calculate</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Make sure everything looks correct before we crunch the numbers.</p>
      </div>

      <div className="mt-8 space-y-4 flex-1">
        
        {store.taxpayerInfo.incomeType === 'salaried' && (
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800 rounded-xl">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Gross Salary</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">Basic, HRA, and Allowances</p>
            </div>
            <span className="font-bold text-brand-700 dark:text-brand-400">{formatCurrency(totalSalaryGross)}</span>
          </div>
        )}

        {store.taxpayerInfo.incomeType === 'freelancer' && (
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800 rounded-xl">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Professional Income (Net)</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">After deductions / Presumptive 44ADA</p>
            </div>
            <span className="font-bold text-brand-700 dark:text-brand-400">{formatCurrency(netFreelancerIncome)}</span>
          </div>
        )}

        {store.taxpayerInfo.incomeType === 'business' && (
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800 rounded-xl">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Business Income (Net)</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">After deductions / Presumptive 44AD</p>
            </div>
            <span className="font-bold text-brand-700 dark:text-brand-400">{formatCurrency(netBusinessIncome)}</span>
          </div>
        )}
        
        {store.capitalGainsTransactions.length > 0 && (
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800 rounded-xl">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Capital Gains (Total)</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">{store.capitalGainsTransactions.length} transactions added</p>
            </div>
            <span className="font-bold text-brand-700 dark:text-brand-400">{formatCurrency(totalCGGain)}</span>
          </div>
        )}

        <div className="p-4 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20 rounded-xl flex items-start gap-3">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
          <p className="text-sm text-emerald-800">
            All set! Our engine will automatically apply Standard Deduction (₹75k for New, ₹50k for Old), Marginal Relief, and calculate HRA exemptions.
          </p>
        </div>

      </div>

      <div className="mt-8">
        <button 
          onClick={handleCalculate}
          className="w-full py-4 bg-brand-600 text-white rounded-xl text-lg font-bold hover:bg-brand-700 shadow-lg shadow-brand-500/30 transition-all hover:-translate-y-1 active:scale-95"
        >
          Calculate My Tax
        </button>
      </div>
    </div>
  );
}
