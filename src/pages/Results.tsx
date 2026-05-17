import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTaxStore } from '../lib/store';
import { formatCurrency } from '../lib/utils';
import { ArrowLeft, CheckCircle2, Printer, TrendingUp, AlertCircle, Zap } from 'lucide-react';

export function Results() {
  const { results, resetAll } = useTaxStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!results) {
      navigate('/calculate');
    }
    window.scrollTo(0, 0);
  }, [results, navigate]);

  if (!results) return null;

  const betterRegime = results.newRegimeTax <= results.oldRegimeTax ? 'New Regime' : 'Old Regime';
  const savings = Math.abs(results.oldRegimeTax - results.newRegimeTax);
  const totalTax = results.totalTaxLiability.grandTotal;
  const hasCG = results.capitalGainsTax.totalCapitalGainsTax > 0;

  return (
    <div className="flex flex-col items-center flex-1 py-8 md:py-12 px-4 bg-[#FAFAFA] dark:bg-[#0B0F19] transition-colors duration-300">
      <div className="w-full max-w-[1400px] mx-auto space-y-8 animate-in slide-in-from-bottom-8 duration-500">
        
        <div className="flex items-center justify-between no-print">
          <button 
            onClick={() => navigate('/calculate')}
            className="flex items-center text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Editor
          </button>

          <div className="flex gap-2">
            <button 
              onClick={() => window.print()}
              className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-bold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
            >
              <Printer className="h-4 w-4" />
              Print Report
            </button>
          </div>
        </div>

        {/* Hero Result Section */}
        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden transition-colors">
          <div className="grid grid-cols-1 md:grid-cols-2">
            
            <div className="p-8 md:p-12 flex flex-col justify-center border-b md:border-b-0 md:border-r border-gray-100 dark:border-gray-800 bg-gradient-to-br from-brand-600 to-brand-800 dark:from-brand-800 dark:to-brand-950 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <CheckCircle2 className="h-48 w-48 text-white rotate-12" />
              </div>
              
              <h2 className="text-xl font-medium text-brand-100 dark:text-brand-200 mb-2 relative z-10">Our Recommendation</h2>
              <div className="flex items-center gap-3 mb-6 relative z-10">
                <CheckCircle2 className="h-8 w-8 text-emerald-400" />
                <h1 className="text-4xl font-bold">{betterRegime}</h1>
              </div>
              <p className="text-brand-50 mb-8 relative z-10 max-w-sm">
                Based on your profile, the {betterRegime} saves you money. We've included both Income Tax and Capital Gains in the total.
              </p>
              
              <div className="p-6 bg-white/10 dark:bg-black/20 rounded-2xl border border-white/20 dark:border-white/10 backdrop-blur-md relative z-10 shadow-2xl">
                <p className="text-sm text-brand-100 mb-1">Total Grand Liability (FY 25-26)</p>
                <p className="text-5xl font-black tracking-tight">
                  {formatCurrency(totalTax)}
                </p>
                {savings > 0 && (
                  <div className="flex items-center gap-2 mt-3 text-emerald-300">
                    <TrendingUp className="h-4 w-4" />
                    <p className="text-sm font-bold">
                      Saved {formatCurrency(savings)} with {betterRegime}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="p-8 md:p-12 space-y-8 bg-white dark:bg-gray-900 flex flex-col justify-center">
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Tax Liability Breakdown</h3>
                
                <div className="space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-gray-800">
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 dark:text-gray-100">Income Tax (Best Regime)</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Regular income from Salary/Business</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-xl text-gray-900 dark:text-white">{formatCurrency(results.totalTaxLiability.incomeTax + results.totalTaxLiability.cessOnIncome + results.totalTaxLiability.surchargeOnIncome)}</p>
                    </div>
                  </div>

                  {hasCG && (
                    <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-gray-800">
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 dark:text-gray-100">Capital Gains Tax</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Tax on sale of investments/assets</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-xl text-gray-900 dark:text-white">{formatCurrency(results.capitalGainsTax.totalCGTaxWithCess)}</p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex-1">
                      <p className="font-bold text-gray-900 dark:text-white">Effective Tax Rate</p>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-2xl text-brand-600 dark:text-brand-400">{(results.totalTaxLiability.effectiveTaxRate * 100).toFixed(1)}%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Detailed Comparison Table */}
        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden">
          <div className="p-6 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Regime Comparison Math</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50/30 dark:bg-gray-800/20 text-left border-b border-gray-100 dark:border-gray-800">
                  <th className="p-6 font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-xs">Component</th>
                  <th className="p-6 font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-xs">Old Regime</th>
                  <th className="p-6 font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-xs">New Regime</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                <tr>
                  <td className="p-6 text-gray-600 dark:text-gray-400">Gross Income (Total)</td>
                  <td className="p-6 font-medium text-gray-900 dark:text-white">{formatCurrency(results.breakdownOld.GrossIncome)}</td>
                  <td className="p-6 font-medium text-gray-900 dark:text-white">{formatCurrency(results.breakdownNew.GrossIncome)}</td>
                </tr>
                <tr>
                  <td className="p-6 text-gray-600 dark:text-gray-400">Standard Deduction</td>
                  <td className="p-6 font-medium text-emerald-600 dark:text-emerald-400">-{formatCurrency(results.breakdownOld.StandardDeduction)}</td>
                  <td className="p-6 font-medium text-emerald-600 dark:text-emerald-400">-{formatCurrency(results.breakdownNew.StandardDeduction)}</td>
                </tr>
                <tr>
                  <td className="p-6 text-gray-600 dark:text-gray-400">Investment Deductions (80C/D/etc)</td>
                  <td className="p-6 font-medium text-emerald-600 dark:text-emerald-400">-{formatCurrency(results.breakdownOld.Chapter6A)}</td>
                  <td className="p-6 font-medium text-emerald-600 dark:text-emerald-400">-{formatCurrency(results.breakdownNew.Chapter6A)}</td>
                </tr>
                <tr className="bg-gray-50/30 dark:bg-gray-800/10">
                  <td className="p-6 font-bold text-gray-900 dark:text-white">Net Taxable Income</td>
                  <td className="p-6 font-bold text-gray-900 dark:text-white">{formatCurrency(results.taxableOld)}</td>
                  <td className="p-6 font-bold text-gray-900 dark:text-white">{formatCurrency(results.taxableNew)}</td>
                </tr>
                <tr>
                  <td className="p-6 text-gray-600 dark:text-gray-400">Income Tax (incl. Surcharge)</td>
                  <td className="p-6 font-medium text-gray-900 dark:text-white">{formatCurrency(results.oldRegime.taxBeforeCess + results.oldRegime.surcharge.netSurcharge)}</td>
                  <td className="p-6 font-medium text-gray-900 dark:text-white">{formatCurrency(results.newRegime.taxBeforeCess + results.newRegime.surcharge.netSurcharge)}</td>
                </tr>
                <tr>
                  <td className="p-6 text-gray-600 dark:text-gray-400">Health & Education Cess (4%)</td>
                  <td className="p-6 font-medium text-gray-900 dark:text-white">{formatCurrency(results.oldRegime.cess)}</td>
                  <td className="p-6 font-medium text-gray-900 dark:text-white">{formatCurrency(results.newRegime.cess)}</td>
                </tr>
                <tr className="bg-brand-50/30 dark:bg-brand-900/10">
                  <td className="p-6 font-black text-gray-900 dark:text-white">Total Income Tax</td>
                  <td className={`p-6 font-black text-xl ${betterRegime === 'Old Regime' ? 'text-brand-600 dark:text-brand-400' : 'text-gray-900 dark:text-white'}`}>{formatCurrency(results.oldRegimeTax)}</td>
                  <td className={`p-6 font-black text-xl ${betterRegime === 'New Regime' ? 'text-brand-600 dark:text-brand-400' : 'text-gray-900 dark:text-white'}`}>{formatCurrency(results.newRegimeTax)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {hasCG && (
          <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-sm border border-gray-200 dark:border-gray-800 hover:shadow-md transition-all">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-brand-600" />
              Capital Gains Breakdown
            </h3>
            <div className="space-y-4">
              {results.capitalGainsTax.breakdown.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center py-4 border-b border-gray-100 dark:border-gray-800 last:border-0">
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white capitalize">{item.assetType.replace(/([A-Z])/g, ' $1')} ({item.gainType})</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Rate: {(item.taxRate * 100).toFixed(1)}% | {item.notes[0]}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900 dark:text-white">{formatCurrency(item.tax)}</p>
                    <p className="text-[10px] text-gray-500 uppercase tracking-tighter">Tax Amount</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Personalized Insights Section */}
        <div className="space-y-6 no-print">
          <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white px-2">Personalized Tax Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Insight 1: Regime Specific */}
            <div className="bg-white dark:bg-gray-900 p-6 rounded-[32px] border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-all group">
              <div className="h-12 w-12 bg-brand-50 dark:bg-brand-900/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Zap className="h-6 w-6 text-brand-600 dark:text-brand-400" />
              </div>
              <h4 className="font-bold text-gray-900 dark:text-white mb-2">Switching Regimes?</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                {betterRegime === 'New Regime' 
                  ? "The New Regime is better for you because your total deductions are low. No need to track 80C/80D investments anymore."
                  : "The Old Regime wins due to your high deductions. Ensure you have proofs for HRA, 80C, and 80D before filing."}
              </p>
            </div>

            {/* Insight 2: NPS / 80CCD */}
            <div className="bg-white dark:bg-gray-900 p-6 rounded-[32px] border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-all group">
              <div className="h-12 w-12 bg-emerald-50 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <CheckCircle2 className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h4 className="font-bold text-gray-900 dark:text-white mb-2">NPS Opportunity</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                {results.breakdownOld.Chapter6A < 200000 && betterRegime === 'Old Regime'
                  ? "You can save an additional ₹15,000 in tax by investing ₹50,000 in NPS under Section 80CCD(1B)."
                  : "Your current deductions are well-optimized. Consider corporate NPS if your employer offers it for extra benefits."}
              </p>
            </div>

            {/* Insight 3: Capital Gains */}
            <div className="bg-white dark:bg-gray-900 p-6 rounded-[32px] border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-all group">
              <div className="h-12 w-12 bg-amber-50 dark:bg-amber-900/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <AlertCircle className="h-6 w-6 text-amber-600 dark:text-amber-400" />
              </div>
              <h4 className="font-bold text-gray-900 dark:text-white mb-2">Tax Harvesting</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                {hasCG 
                  ? "Utilize the ₹1.25 Lakh LTCG exemption annually by selling and rebuying your stocks to reset your cost basis."
                  : "Next year, consider selling some stocks to utilize the ₹1.25L LTCG exemption even if you reinvest immediately."}
              </p>
            </div>
          </div>
        </div>
        
        {/* Call to action & reset */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center py-12 no-print">
          <Link 
            to="/calculate"
            className="px-8 py-4 bg-brand-600 text-white rounded-2xl font-bold hover:bg-brand-700 transition-all shadow-[0_10px_30px_rgba(124,58,237,0.3)] hover:-translate-y-1 active:scale-95"
          >
            Adjust Numbers
          </Link>
          <button 
            onClick={() => {
              resetAll();
              navigate('/calculate');
            }}
            className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-2xl font-bold hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 transition-all shadow-sm"
          >
            Start New Calculation
          </button>
        </div>

        <div className="p-10 bg-gray-100/50 dark:bg-gray-900/50 rounded-[40px] flex flex-col items-center text-center gap-4 no-print border border-gray-200 dark:border-gray-800">
          <AlertCircle className="h-8 w-8 text-gray-400" />
          <div className="max-w-3xl">
            <h5 className="text-gray-900 dark:text-white font-bold mb-2">Legal Disclaimer</h5>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              This calculator is for estimation purposes only based on the Union Budget 2024-25 and 2025-26 announcements. Actual tax liability may vary based on specific individual circumstances, residential status, and specific exemptions. Please consult a qualified tax professional (Chartered Accountant) before filing your returns or making financial decisions.
            </p>
          </div>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; }
          .animate-in { animation: none !important; }
          .shadow-sm, .shadow-md, .shadow-lg, .shadow-2xl { box-shadow: none !important; }
          .rounded-3xl, .rounded-[32px], .rounded-[40px] { border-radius: 8px !important; }
          .bg-[#FAFAFA], .dark\\:bg-[#0B0F19] { background: white !important; }
          .text-white { color: black !important; }
          .bg-brand-600, .bg-brand-800 { background: #f3f4f6 !important; color: black !important; border: 1px solid #ddd !important; }
          .text-brand-100, .text-brand-50 { color: #444 !important; }
          table { border-collapse: collapse !important; }
          th, td { border: 1px solid #eee !important; }
        }
      `}} />
    </div>
  );
}
