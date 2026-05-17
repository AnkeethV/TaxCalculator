import { useTaxStore } from '../../lib/store';
import { calculateTaxes } from '../../lib/taxEngine';
import { formatCurrency } from '../../lib/utils';
import { BarChart3, Trophy, Asterisk, Activity } from 'lucide-react';

export function LivePreviewPanel() {
  const { taxpayerInfo, salaryComponents, deductions, freelancerIncome, businessIncome, capitalGainsTransactions } = useTaxStore();
  const results = calculateTaxes(
    taxpayerInfo, 
    salaryComponents, 
    deductions, 
    freelancerIncome as any, 
    businessIncome as any,
    capitalGainsTransactions
  );

  const betterRegime = results.newRegimeTax <= results.oldRegimeTax ? 'New Regime is Better' : 'Old Regime is Better';
  const savings = Math.abs(results.oldRegimeTax - results.newRegimeTax);
  const isNewBetter = results.newRegimeTax <= results.oldRegimeTax;

  const totalGrossIncome = 
    ((salaryComponents.basicAndDa || 0) + 
    (salaryComponents.hraReceived || 0) + 
    (salaryComponents.specialAllowance || 0) + 
    (salaryComponents.bonus || 0) + 
    (salaryComponents.lta || 0)) +
    (freelancerIncome.grossReceipts || 0) +
    (businessIncome.totalTurnover || 0) +
    capitalGainsTransactions.reduce((acc, tx) => acc + (tx.saleConsideration - tx.costOfAcquisition), 0);

  if (totalGrossIncome === 0) {
    return (
      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 p-8 flex flex-col items-center justify-center text-center h-[500px]">
        <div className="w-16 h-16 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mb-6 border border-gray-100 dark:border-gray-700">
          <BarChart3 className="h-8 w-8 text-gray-400 dark:text-gray-500" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Live Tax Preview</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-[240px]">
          Enter your income details in the next steps to see an instant comparison table.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden flex flex-col transition-colors duration-300">
      
      {/* Header */}
      <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between bg-gray-50/50 dark:bg-gray-800/20">
        <div className="flex items-center gap-3">
          <div className="bg-white dark:bg-gray-800 p-2 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
            <BarChart3 className="h-5 w-5 text-brand-600 dark:text-brand-400" />
          </div>
          <h3 className="font-bold text-gray-900 dark:text-white text-lg">Live Tax Preview</h3>
        </div>
        <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 dark:text-emerald-400 px-2 py-1 rounded-full">
          Real-time estimation
        </span>
      </div>

      <div className="p-6">
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Enter your income details in the next steps to see instant comparison</p>

        {/* Comparison Table */}
        <div className="w-full text-sm border border-gray-100 dark:border-gray-800 rounded-2xl overflow-hidden bg-white dark:bg-gray-900 shadow-sm">
          
          {/* Table Header */}
          <div className="grid grid-cols-12 bg-gray-50/80 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800">
            <div className="col-span-4 p-4"></div>
            <div className={`col-span-4 p-4 text-center font-semibold border-x border-gray-100 dark:border-gray-800 flex items-center justify-center gap-2 ${!isNewBetter ? 'text-brand-700 dark:text-brand-400 bg-brand-50/50 dark:bg-brand-900/20' : 'text-gray-600 dark:text-gray-400'}`}>
              <Asterisk className="h-4 w-4" />
              <span>Old Tax Regime</span>
            </div>
            <div className={`col-span-4 p-4 text-center font-semibold flex items-center justify-center gap-2 ${isNewBetter ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50/50 dark:bg-emerald-900/20' : 'text-gray-600 dark:text-gray-400'}`}>
              <Activity className="h-4 w-4" />
              <span>New Tax Regime</span>
            </div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-gray-100 dark:divide-gray-800">
            
            {/* Gross Income */}
            <div className="grid grid-cols-12 hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
              <div className="col-span-4 p-4 text-gray-500 dark:text-gray-400">Gross Income</div>
              <div className="col-span-4 p-4 text-right font-medium text-gray-900 dark:text-gray-200 border-x border-gray-100 dark:border-gray-800">{formatCurrency(results.breakdownOld.GrossIncome)}</div>
              <div className="col-span-4 p-4 text-right font-medium text-gray-900 dark:text-gray-200">{formatCurrency(results.breakdownNew.GrossIncome)}</div>
            </div>

            {/* Deductions */}
            <div className="grid grid-cols-12 hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
              <div className="col-span-4 p-4 text-gray-500 dark:text-gray-400">Deductions</div>
              <div className="col-span-4 p-4 text-right font-medium text-gray-900 dark:text-gray-200 border-x border-gray-100 dark:border-gray-800">
                {formatCurrency(results.breakdownOld.StandardDeduction + results.breakdownOld.Chapter6A + results.breakdownOld.Exemptions + results.breakdownOld.HomeLoan)}
              </div>
              <div className="col-span-4 p-4 text-right font-medium text-gray-900 dark:text-gray-200">
                {formatCurrency(results.breakdownNew.StandardDeduction + results.breakdownNew.Chapter6A)}
              </div>
            </div>

            {/* Taxable Income */}
            <div className="grid grid-cols-12 hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
              <div className="col-span-4 p-4 text-gray-500 dark:text-gray-400">Taxable Income</div>
              <div className="col-span-4 p-4 text-right font-medium text-gray-900 dark:text-gray-200 border-x border-gray-100 dark:border-gray-800">{formatCurrency(results.taxableOld)}</div>
              <div className="col-span-4 p-4 text-right font-medium text-gray-900 dark:text-gray-200">{formatCurrency(results.taxableNew)}</div>
            </div>

            {/* Total Tax (Tax before surcharge) */}
            <div className="grid grid-cols-12 hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
              <div className="col-span-4 p-4 text-gray-500 dark:text-gray-400">Income Tax</div>
              <div className="col-span-4 p-4 text-right font-medium text-gray-900 dark:text-gray-200 border-x border-gray-100 dark:border-gray-800">{formatCurrency(results.oldRegime.taxBeforeCess)}</div>
              <div className="col-span-4 p-4 text-right font-medium text-gray-900 dark:text-gray-200">{formatCurrency(results.newRegime.taxBeforeCess)}</div>
            </div>

            {/* Surcharge (if applicable) */}
            {(results.oldRegime.surcharge.applicable || results.newRegime.surcharge.applicable) && (
              <div className="grid grid-cols-12 hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
                <div className="col-span-4 p-4 text-gray-500 dark:text-gray-400">Surcharge (net)</div>
                <div className="col-span-4 p-4 text-right font-medium text-gray-900 dark:text-gray-200 border-x border-gray-100 dark:border-gray-800">
                  {results.oldRegime.surcharge.applicable ? formatCurrency(results.oldRegime.surcharge.netSurcharge) : "-"}
                </div>
                <div className="col-span-4 p-4 text-right font-medium text-gray-900 dark:text-gray-200">
                  {results.newRegime.surcharge.applicable ? formatCurrency(results.newRegime.surcharge.netSurcharge) : "-"}
                </div>
              </div>
            )}

            {/* Cess */}
            <div className="grid grid-cols-12 hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
              <div className="col-span-4 p-4 text-gray-500 dark:text-gray-400">Cess (4%)</div>
              <div className="col-span-4 p-4 text-right font-medium text-gray-900 dark:text-gray-200 border-x border-gray-100 dark:border-gray-800">{formatCurrency(results.oldRegime.cess)}</div>
              <div className="col-span-4 p-4 text-right font-medium text-gray-900 dark:text-gray-200">{formatCurrency(results.newRegime.cess)}</div>
            </div>

            {/* Total Payable (Highlighted row) */}
            <div className="grid grid-cols-12 bg-gray-50/80 dark:bg-gray-800/50">
              <div className="col-span-4 p-5 font-semibold text-gray-700 dark:text-gray-300">Total Payable</div>
              <div className={`col-span-4 p-5 text-right border-x border-gray-100 dark:border-gray-800 ${!isNewBetter ? 'bg-brand-50/50 dark:bg-brand-900/20' : ''}`}>
                <div className={`text-lg font-bold ${!isNewBetter ? 'text-brand-700 dark:text-brand-400' : 'text-gray-900 dark:text-gray-100'}`}>
                  {formatCurrency(results.oldRegimeTax)}
                </div>
              </div>
              <div className={`col-span-4 p-5 text-right ${isNewBetter ? 'bg-emerald-50/50 dark:bg-emerald-900/20' : ''}`}>
                <div className={`text-lg font-bold ${isNewBetter ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-900 dark:text-gray-100'}`}>
                  {formatCurrency(results.newRegimeTax)}
                </div>
              </div>
            </div>
            
          </div>
        </div>

        {/* Savings Card */}
        <div className={`mt-6 p-5 rounded-2xl flex items-center justify-between border ${isNewBetter ? 'bg-emerald-50/50 border-emerald-100 dark:bg-emerald-500/10 dark:border-emerald-500/20' : 'bg-brand-50/50 border-brand-100 dark:bg-brand-500/10 dark:border-brand-500/20'}`}>
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-full ${isNewBetter ? 'bg-emerald-100 dark:bg-emerald-500/20' : 'bg-brand-100 dark:bg-brand-500/20'}`}>
              <Trophy className={`h-6 w-6 ${isNewBetter ? 'text-emerald-600 dark:text-emerald-400' : 'text-brand-600 dark:text-brand-400'}`} />
            </div>
            <div>
              <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${isNewBetter ? 'text-emerald-800 dark:text-emerald-300' : 'text-brand-800 dark:text-brand-300'}`}>
                You Save
              </p>
              <p className={`text-2xl font-bold leading-none ${isNewBetter ? 'text-emerald-600 dark:text-emerald-400' : 'text-brand-600 dark:text-brand-400'}`}>
                {formatCurrency(savings)}
              </p>
            </div>
          </div>
          
          <div className={`px-4 py-2 rounded-xl text-sm font-bold ${isNewBetter ? 'bg-emerald-100/50 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300' : 'bg-brand-100/50 text-brand-700 dark:bg-brand-500/20 dark:text-brand-300'}`}>
            {betterRegime}
          </div>
        </div>

        <p className="text-[10px] text-gray-400 dark:text-gray-500 text-center mt-6">
          * Calculations are estimates based on standard rules and may vary.
        </p>

      </div>
    </div>
  );
}
