import { useTaxStore } from '../../../lib/store';
import { formatCurrency } from '../../../lib/utils';
import { Laptop, Info, Calculator, CheckCircle2 } from 'lucide-react';

export function StepFreelancer() {
  const { freelancerIncome, updateFreelancerIncome } = useTaxStore();

  const handleReceiptsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value.replace(/,/g, '')) || 0;
    updateFreelancerIncome({ grossReceipts: value });
  };

  const handleExpensesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value.replace(/,/g, '')) || 0;
    updateFreelancerIncome({ businessExpenses: value });
  };

  const presumptiveIncome = Math.round((freelancerIncome.grossReceipts || 0) * 0.5);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center md:text-left">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Freelance Income</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg">Enter your gross professional receipts for the financial year.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Total Gross Receipts</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                <span className="text-gray-400 group-focus-within:text-brand-500 font-bold text-lg">₹</span>
              </div>
              <input
                type="text"
                value={(freelancerIncome.grossReceipts || 0).toLocaleString('en-IN')}
                onChange={handleReceiptsChange}
                className="block w-full pl-10 pr-5 py-4 bg-white dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 rounded-2xl text-xl font-bold text-gray-900 dark:text-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all outline-none"
                placeholder="0"
              />
            </div>
          </div>

          <div className="p-6 rounded-2xl border-2 border-brand-100 dark:border-brand-900/30 bg-brand-50/30 dark:bg-brand-900/10 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-brand-600 dark:text-brand-400" />
                <span className="font-bold text-gray-900 dark:text-white">Section 44ADA (Presumptive)</span>
              </div>
              <button 
                onClick={() => updateFreelancerIncome({ isPresumptive: !freelancerIncome.isPresumptive })}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 ${freelancerIncome.isPresumptive ? 'bg-brand-600' : 'bg-gray-200 dark:bg-gray-700'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${freelancerIncome.isPresumptive ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              Under Section 44ADA, you can opt to pay tax on only 50% of your gross receipts if they are below ₹50 Lakhs (or ₹75 Lakhs if 95% is digital). No need to maintain expense records.
            </p>
          </div>

          {!freelancerIncome.isPresumptive && (
            <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
              <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Actual Business Expenses</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <span className="text-gray-400 group-focus-within:text-brand-500 font-bold text-lg">₹</span>
                </div>
                <input
                  type="text"
                  value={(freelancerIncome.businessExpenses || 0).toLocaleString('en-IN')}
                  onChange={handleExpensesChange}
                  className="block w-full pl-10 pr-5 py-4 bg-white dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 rounded-2xl text-xl font-bold text-gray-900 dark:text-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all outline-none"
                  placeholder="0"
                />
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm flex flex-col justify-center items-center text-center h-full min-h-[300px]">
             <div className="w-16 h-16 bg-brand-50 dark:bg-brand-900/30 rounded-2xl flex items-center justify-center mb-6">
                <Laptop className="h-8 w-8 text-brand-600 dark:text-brand-400" />
             </div>
             <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Estimated Taxable Income</h3>
             <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">Based on your selection</p>
             <div className="text-4xl font-black text-brand-600 dark:text-brand-400 tracking-tight">
                {freelancerIncome.isPresumptive 
                  ? formatCurrency(presumptiveIncome)
                  : formatCurrency(Math.max(0, (freelancerIncome.grossReceipts || 0) - (freelancerIncome.businessExpenses || 0)))
                }
             </div>
             
             {freelancerIncome.isPresumptive && (
               <div className="mt-8 flex items-center gap-2 px-4 py-2 bg-emerald-50 dark:bg-emerald-500/10 rounded-full border border-emerald-100 dark:border-emerald-500/20">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">Presumptive 50% Applied</span>
               </div>
             )}
          </div>
        </div>
      </div>

      <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl flex items-start gap-3">
        <Info className="h-5 w-5 text-gray-400 dark:text-gray-500 mt-0.5" />
        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
          <strong>Pro Tip:</strong> Most freelancers prefer Section 44ADA as it simplifies filing and often results in lower tax liability than tracking every tiny expense.
        </p>
      </div>
    </div>
  );
}
