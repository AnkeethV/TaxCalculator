import type { CapitalGainsTransaction, CapitalGainsTaxResult, CGBreakdownItem } from './store';
import { CG_RATES, CESS_RATE } from './constants';

export function calculateCapitalGainsTax(transactions: CapitalGainsTransaction[]): CapitalGainsTaxResult {
  let totalEquityLTCG = 0;
  let totalEquitySTCG = 0;
  let totalDebtTaxable = 0;
  let totalCryptoGains = 0;
  let totalPropertyLTCG = 0;
  let totalPropertySTCG = 0;

  const breakdown: CGBreakdownItem[] = [];

  transactions.forEach(tx => {
    const gain = tx.saleConsideration - tx.costOfAcquisition - (tx.reinvestment54F || 0);
    if (gain <= 0) return;

    let rate = 0;
    let taxableAmount = gain;
    let notes: string[] = [];

    switch (tx.assetType) {
      case 'equityShares':
      case 'equityMF':
        if (tx.gainType === 'LTCG') {
          totalEquityLTCG += gain;
          rate = CG_RATES.equityLTCG;
          notes.push('12.5% rate applied');
        } else {
          totalEquitySTCG += gain;
          rate = CG_RATES.equitySTCG;
          notes.push('20% rate applied');
        }
        break;
      
      case 'debtMF':
        totalDebtTaxable += gain;
        rate = 0.20; // Simplified
        notes.push('Taxed at 20%');
        break;

      case 'crypto':
        totalCryptoGains += gain;
        rate = CG_RATES.crypto;
        notes.push('Flat 30% tax on virtual digital assets');
        break;

      case 'property':
        if (tx.gainType === 'LTCG') {
          totalPropertyLTCG += gain;
          rate = CG_RATES.propertyLTCG;
          notes.push('12.5% rate (without indexation) as per new rules');
        } else {
          totalPropertySTCG += gain;
          rate = 0.30; // Slab rate usually, simplified to 30% for high earners
          notes.push('Taxed at slab rates (approx 30%)');
        }
        break;
    }

    breakdown.push({
      assetType: tx.assetType,
      gainType: tx.gainType,
      gainAmount: gain,
      taxableAmount: taxableAmount,
      taxRate: rate,
      tax: gain * rate,
      notes
    });
  });

  // Apply Equity LTCG Exemption (1.25L)
  // We apply it to the total equity LTCG
  const equityLTCGExemptionUsed = Math.min(totalEquityLTCG, CG_RATES.equityLTCGExemption);
  const taxableEquityLTCG = Math.max(0, totalEquityLTCG - equityLTCGExemptionUsed);
  const equityLTCGTax = taxableEquityLTCG * CG_RATES.equityLTCG;
  
  const equitySTCGTax = totalEquitySTCG * CG_RATES.equitySTCG;
  const cryptoTax = totalCryptoGains * CG_RATES.crypto;
  const debtTax = totalDebtTaxable * 0.20;
  const propertyTax = (totalPropertyLTCG * CG_RATES.propertyLTCG) + (totalPropertySTCG * 0.30);

  const totalCGTax = equityLTCGTax + equitySTCGTax + cryptoTax + debtTax + propertyTax;
  const cess = totalCGTax * CESS_RATE;

  return {
    transactions,
    stcgTax: equitySTCGTax,
    ltcgTax: equityLTCGTax,
    cryptoTax: cryptoTax,
    propertyTax: propertyTax,
    totalCapitalGainsTax: totalCGTax,
    surchargeOnCG: 0,
    cessOnCG: cess,
    totalCGTaxWithCess: totalCGTax + cess,
    breakdown
  };
}
