import { useTaxStore } from '../../../lib/store';
import { formatCurrency } from '../../../lib/utils';
import { Store, Info, Calculator, CheckCircle2, Zap } from 'lucide-react';

export function StepBusiness() {
  const { businessIncome, updateBusinessIncome } = useTaxStore();

  const handleTurnoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value.replace(/,/g, '')) || 0;
    updateBusinessIncome({ totalTurnover: value });
  };

  const handleDigitalTurnoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value.replace(/,/g, '')) || 0;
    // Cap digital turnover at total turnover
    const cappedValue = Math.min(value, businessIncome.totalTurnover || 0);
    updateBusinessIncome({ digitalTurnover: cappedValue });
  };

  const handleExpensesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value.replace(/,/g, '')) || 0;
    updateBusinessIncome({ businessExpenses: value });
  };

  const nonDigitalTurnover = Math.max(0, (businessIncome.totalTurnover || 0) - (businessIncome.digitalTurnover || 0));
  const presumptiveIncome = Math.round((nonDigitalTurnover * 0.08) + ((businessIncome.digitalTurnover || 0) * 0.06));

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center md:text-left">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Business Income</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg">Enter your total turnover or sales for the financial year.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Total Turnover / Gross Sales</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                <span className="text-gray-400 group-focus-within:text-brand-500 font-bold text-lg">₹</span>
              </div>
              <input
                type="text"
                value={(businessIncome.totalTurnover || 0).toLocaleString('en-IN')}
                onChange={handleTurnoverChange}
                className="block w-full pl-10 pr-5 py-4 bg-white dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 rounded-2xl text-xl font-bold text-gray-900 dark:text-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all outline-none"
                placeholder="0"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1 flex items-center gap-2">
              <Zap className="h-4 w-4 text-amber-500 fill-amber-500" />
              Digital Turnover (UPI, Bank, etc.)
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                <span className="text-gray-400 group-focus-within:text-brand-500 font-bold text-lg">₹</span>
              </div>
              <input
                type="text"
                value={(businessIncome.digitalTurnover || 0).toLocaleString('en-IN')}
                onChange={handleDigitalTurnoverChange}
                className="block w-full pl-10 pr-5 py-4 bg-white dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 rounded-2xl text-xl font-bold text-gray-900 dark:text-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all outline-none"
                placeholder="0"
              />
            </div>
            <p className="text-[10px] text-gray-500 dark:text-gray-400 ml-1">Digital payments get a lower tax rate of 6% instead of 8%.</p>
          </div>

          <div className="p-6 rounded-2xl border-2 border-brand-100 dark:border-brand-900/30 bg-brand-50/30 dark:bg-brand-900/10 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-brand-600 dark:text-brand-400" />
                <span className="font-bold text-gray-900 dark:text-white">Section 44AD (Presumptive)</span>
              </div>
              <button 
                onClick={() => updateBusinessIncome({ isPresumptive: !businessIncome.isPresumptive })}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 ${businessIncome.isPresumptive ? 'bg-brand-600' : 'bg-gray-200 dark:bg-gray-700'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${businessIncome.isPresumptive ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              Opting for 44AD means you don't need to maintain books. Your taxable income is fixed at 8% of cash turnover and 6% of digital turnover.
            </p>
          </div>

          {!businessIncome.isPresumptive && (
            <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
              <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Actual Business Expenses</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <span className="text-gray-400 group-focus-within:text-brand-500 font-bold text-lg">₹</span>
                </div>
                <input
                  type="text"
                  value={(businessIncome.businessExpenses || 0).toLocaleString('en-IN')}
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
                <Store className="h-8 w-8 text-brand-600 dark:text-brand-400" />
             </div>
             <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Estimated Taxable Income</h3>
             <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">Based on your selection</p>
             <div className="text-4xl font-black text-brand-600 dark:text-brand-400 tracking-tight">
                {businessIncome.isPresumptive 
                  ? formatCurrency(presumptiveIncome)
                  : formatCurrency(Math.max(0, (businessIncome.totalTurnover || 0) - (businessIncome.businessExpenses || 0)))
                }
             </div>
             
             {businessIncome.isPresumptive && (
               <div className="mt-8 flex items-center gap-2 px-4 py-2 bg-emerald-50 dark:bg-emerald-500/10 rounded-full border border-emerald-100 dark:border-emerald-500/20">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">Presumptive Rates Applied</span>
               </div>
             )}
          </div>
        </div>
      </div>

      <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl flex items-start gap-3">
        <Info className="h-5 w-5 text-gray-400 dark:text-gray-500 mt-0.5" />
        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
          <strong>Note:</strong> Presumptive taxation is available for turnovers up to ₹2 Crore (or ₹3 Crore if 95% is digital).
        </p>
      </div>
    </div>
  );
}
