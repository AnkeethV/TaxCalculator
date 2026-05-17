import { useState } from 'react';
import { useTaxStore } from '../../../lib/store';
import type { AssetType, GainType } from '../../../lib/store';
import { calculateCapitalGainsTax } from '../../../lib/cgEngine';
import { formatCurrency } from '../../../lib/utils';
import { Plus, Trash2, TrendingUp, Home, Coins, BarChart2, Briefcase, AlertCircle } from 'lucide-react';

export function StepCapitalGains() {
  const { capitalGainsTransactions, addCapitalGainsTransaction, removeCapitalGainsTransaction } = useTaxStore();
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTx, setNewTx] = useState({
    assetType: 'equityShares' as AssetType,
    gainType: 'LTCG' as GainType,
    saleConsideration: 0,
    costOfAcquisition: 0,
    reinvestment54F: 0
  });

  const handleAdd = () => {
    if (newTx.saleConsideration <= 0) return;
    
    addCapitalGainsTransaction({
      id: Math.random().toString(36).substr(2, 9),
      ...newTx,
      holdingPeriodMonths: newTx.gainType === 'LTCG' ? 24 : 11, // simplified
      sttPaid: true,
      purchaseDate: '',
      saleDate: '',
      isResidential: newTx.assetType === 'property',
    });
    
    setShowAddForm(false);
    setNewTx({
      assetType: 'equityShares',
      gainType: 'LTCG',
      saleConsideration: 0,
      costOfAcquisition: 0,
      reinvestment54F: 0
    });
  };

  const results = calculateCapitalGainsTax(capitalGainsTransactions);

  const assetIcons: Record<AssetType, any> = {
    equityShares: TrendingUp,
    equityMF: BarChart2,
    debtMF: Briefcase,
    crypto: Coins,
    property: Home
  };

  const assetLabels: Record<AssetType, string> = {
    equityShares: 'Equity Shares',
    equityMF: 'Equity MF',
    debtMF: 'Debt MF',
    crypto: 'Crypto/VDA',
    property: 'Property'
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center md:text-left">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Capital Gains</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg">Report gains from sale of shares, property, or crypto.</p>
      </div>

      <div className="space-y-6">
        {/* Transaction List */}
        <div className="space-y-4" role="list" aria-label="Added transactions">
          {capitalGainsTransactions.length === 0 ? (
            <div className="text-center py-12 bg-gray-50/50 dark:bg-gray-900/30 rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-800">
              <BarChart2 className="h-12 w-12 text-gray-300 dark:text-gray-700 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400 font-medium">No transactions added yet</p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Add your equity, crypto, or property gains above</p>
            </div>
          ) : (
            capitalGainsTransactions.map((tx) => {
              const Icon = assetIcons[tx.assetType] || TrendingUp;
              const gain = tx.saleConsideration - tx.costOfAcquisition;
              
              return (
                <div 
                  key={tx.id} 
                  role="listitem"
                  className="p-5 bg-white dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800 rounded-3xl shadow-sm hover:shadow-md transition-all group flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-2xl group-hover:bg-brand-50 dark:group-hover:bg-brand-900/30 transition-colors">
                      <Icon className="h-6 w-6 text-gray-600 dark:text-gray-400 group-hover:text-brand-600 dark:group-hover:text-brand-400" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-gray-900 dark:text-white">{assetLabels[tx.assetType]}</span>
                        <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${tx.gainType === 'LTCG' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' : 'bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-400'}`}>
                          {tx.gainType}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        Sale: {formatCurrency(tx.saleConsideration)} | Cost: {formatCurrency(tx.costOfAcquisition)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-lg font-black text-gray-900 dark:text-white">{formatCurrency(gain)}</p>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 uppercase font-bold tracking-tighter">Gain Amount</p>
                    </div>
                    <button 
                      onClick={() => removeCapitalGainsTransaction(tx.id)}
                      className="p-3 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-all"
                      title="Delete transaction"
                      aria-label={`Remove ${assetLabels[tx.assetType]} transaction`}
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Add Form */}
        {showAddForm ? (
          <div className="p-8 bg-gray-50 dark:bg-gray-800/60 border border-brand-100 dark:border-brand-900/30 rounded-[32px] space-y-6 animate-in zoom-in-95 duration-300">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider ml-1">Asset Type</label>
                  <select 
                    value={newTx.assetType}
                    onChange={(e) => setNewTx({...newTx, assetType: e.target.value as AssetType})}
                    className="w-full p-4 bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-700 rounded-2xl font-semibold text-gray-900 dark:text-white focus:border-brand-500 outline-none transition-all appearance-none cursor-pointer shadow-sm"
                  >
                    <option value="equityShares">Equity Shares</option>
                    <option value="equityMF">Equity Mutual Funds</option>
                    <option value="debtMF">Debt Mutual Funds</option>
                    <option value="property">Real Estate / Property</option>
                    <option value="crypto">Crypto / VDA</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider ml-1">Gain Type</label>
                  <select 
                    value={newTx.gainType}
                    onChange={(e) => setNewTx({...newTx, gainType: e.target.value as GainType})}
                    className="w-full p-4 bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-700 rounded-2xl font-semibold text-gray-900 dark:text-white focus:border-brand-500 outline-none transition-all appearance-none cursor-pointer shadow-sm"
                  >
                    <option value="LTCG">Long Term (LTCG)</option>
                    <option value="STCG">Short Term (STCG)</option>
                  </select>
                </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider ml-1">Sale Value</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-gray-400">₹</span>
                    <input 
                      type="number"
                      value={newTx.saleConsideration || ''}
                      onChange={(e) => setNewTx({...newTx, saleConsideration: parseInt(e.target.value) || 0})}
                      className="w-full pl-8 pr-4 py-4 bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-700 rounded-2xl font-bold text-gray-900 dark:text-white focus:border-brand-500 outline-none transition-all shadow-sm"
                      placeholder="0"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider ml-1">Purchase Cost</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-gray-400">₹</span>
                    <input 
                      type="number"
                      value={newTx.costOfAcquisition || ''}
                      onChange={(e) => setNewTx({...newTx, costOfAcquisition: parseInt(e.target.value) || 0})}
                      className="w-full pl-8 pr-4 py-4 bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-700 rounded-2xl font-bold text-gray-900 dark:text-white focus:border-brand-500 outline-none transition-all shadow-sm"
                      placeholder="0"
                    />
                  </div>
                </div>
             </div>

             <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button 
                  onClick={handleAdd}
                  className="flex-1 py-4 bg-brand-600 text-white rounded-2xl font-bold hover:bg-brand-700 transition-all shadow-lg shadow-brand-500/25 active:scale-95"
                >
                  Add Transaction
                </button>
                <button 
                  onClick={() => setShowAddForm(false)}
                  className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 rounded-2xl font-bold hover:bg-gray-100 dark:hover:bg-gray-700 transition-all shadow-sm"
                >
                  Cancel
                </button>
             </div>
          </div>
        ) : (
          <button 
            onClick={() => setShowAddForm(true)}
            className="w-full py-6 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-3xl text-gray-500 dark:text-gray-400 font-bold hover:border-brand-300 dark:hover:border-brand-700 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-50/30 dark:hover:bg-brand-900/10 transition-all flex items-center justify-center gap-3 group"
          >
            <div className="p-2 bg-gray-50 dark:bg-gray-800 rounded-xl group-hover:bg-brand-100 dark:group-hover:bg-brand-900/40 transition-colors">
              <Plus className="h-5 w-5" />
            </div>
            {capitalGainsTransactions.length === 0 ? 'Add your first transaction' : 'Add another asset sale'}
          </button>
        )}
      </div>

      {/* Summary & Rules (Bottom Section) */}
      <div className="flex flex-col gap-8 pt-8 border-t border-gray-100 dark:border-gray-800">
        
        {/* Horizontal Professional Summary - Centered and Wider */}
        <div className="max-w-2xl mx-auto w-full bg-gradient-to-br from-brand-600 to-brand-700 text-white p-8 rounded-[32px] shadow-xl shadow-brand-500/20">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-brand-100 text-xs font-bold uppercase tracking-widest mb-1">Total CG Tax Liability</h3>
              <p className="text-5xl font-black">{formatCurrency(results.totalCGTaxWithCess)}</p>
            </div>
            <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-md">
              <TrendingUp className="h-8 w-8" />
            </div>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-white/10">
            <div className="space-y-1">
              <p className="text-[10px] text-brand-200 font-bold uppercase tracking-tight">STCG Tax</p>
              <p className="font-bold text-base truncate">{formatCurrency(results.stcgTax)}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] text-brand-200 font-bold uppercase tracking-tight">LTCG Tax</p>
              <p className="font-bold text-base truncate">{formatCurrency(results.ltcgTax)}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] text-brand-200 font-bold uppercase tracking-tight">Crypto Tax</p>
              <p className="font-bold text-base truncate">{formatCurrency(results.cryptoTax)}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] text-brand-200 font-bold uppercase tracking-tight">Cess (4%)</p>
              <p className="font-bold text-base truncate">{formatCurrency(results.cessOnCG)}</p>
            </div>
          </div>
        </div>

        {/* Rules Card - Centered and Clean */}
        <div className="max-w-2xl mx-auto w-full p-8 bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30 rounded-[32px]">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-amber-100 dark:bg-amber-900/40 rounded-lg">
              <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-500" />
            </div>
            <h4 className="font-bold text-amber-900 dark:text-amber-400">Tax Compliance Rules</h4>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <p className="text-[10px] font-black text-amber-600 dark:text-amber-500 uppercase">Equity LTCG</p>
              <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed font-medium">Exemption increased to ₹1.25L. Unified rate of 12.5% applied.</p>
            </div>
            <div className="space-y-2">
              <p className="text-[10px] font-black text-amber-600 dark:text-amber-500 uppercase">Property/Others</p>
              <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed font-medium">LTCG now flat 12.5% without indexation benefits.</p>
            </div>
            <div className="space-y-2">
              <p className="text-[10px] font-black text-amber-600 dark:text-amber-500 uppercase">Crypto/VDA</p>
              <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed font-medium">Flat 30% tax on gains. No losses allowed to be offset.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
