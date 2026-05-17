import type { SurchargeResult, AgeCategory } from './store';
import { SURCHARGE_BRACKETS, CG_RATES, CG_SURCHARGE_CAP } from './constants';

export interface SurchargeInput {
  taxableIncome: number;
  regime: 'old' | 'new';
  ageCategory: AgeCategory;
  taxOnIncome: number; // Tax calculated on the income before cess
  capitalGains111A: number;
  capitalGains112: number;
  capitalGains112A: number;
  dividendIncome: number;
  // Passing the slab tax calculation function so we don't cause circular dependencies
  calculateTaxFromSlabs: (income: number, regime: 'old' | 'new', ageCategory: AgeCategory) => number;
}

export function calculateSurcharge(input: SurchargeInput): SurchargeResult {
  const { taxableIncome, regime, ageCategory, taxOnIncome, calculateTaxFromSlabs } = input;

  let rate = 0;
  for (const bracket of SURCHARGE_BRACKETS) {
    if (taxableIncome > bracket.min && taxableIncome <= bracket.max) {
      rate = regime === 'old' ? bracket.oldRate : bracket.newRate;
      break;
    }
  }

  if (rate === 0) {
    return { applicable: false, rate: 0, amount: 0, marginalRelief: 0, netSurcharge: 0 };
  }

  // Calculate tax on special rate CG
  const cgTax111A = input.capitalGains111A * CG_RATES.equitySTCG;
  const cgTax112 = input.capitalGains112 * CG_RATES.propertyLTCG;
  const cgTax112A = Math.max(0, input.capitalGains112A - CG_RATES.equityLTCGExemption) * CG_RATES.equityLTCG;
  
  // Note: Dividend is taxed at slab rates, but for surcharge cap, it's considered.
  // We approximate the dividend tax by applying average tax rate to it
  const averageTaxRate = taxableIncome > 0 ? taxOnIncome / taxableIncome : 0;
  const dividendTax = input.dividendIncome * averageTaxRate;

  const totalSpecialCGTax = cgTax111A + cgTax112 + cgTax112A + dividendTax;
  
  // Normal tax is total tax minus the special tax
  const normalTax = Math.max(0, taxOnIncome - totalSpecialCGTax);

  // Surcharge on normal income at full rate
  const surchargeOnNormal = normalTax * rate;

  // Surcharge on special CG at capped rate
  const surchargeOnCG = totalSpecialCGTax * Math.min(rate, CG_SURCHARGE_CAP);

  const totalSurcharge = surchargeOnNormal + surchargeOnCG;

  // Marginal relief calculation
  // Find the threshold that triggered surcharge
  let threshold = 0;
  for (let i = SURCHARGE_BRACKETS.length - 1; i >= 0; i--) {
    if (taxableIncome > SURCHARGE_BRACKETS[i].min) {
      threshold = SURCHARGE_BRACKETS[i].min;
      break;
    }
  }

  // Calculate tax and surcharge if income was exactly at threshold
  const taxAtThreshold = calculateTaxFromSlabs(threshold, regime, ageCategory);
  
  // Threshold surcharge rate
  let thresholdRate = 0;
  for (const bracket of SURCHARGE_BRACKETS) {
    if (threshold >= bracket.min && threshold <= bracket.max) {
      thresholdRate = regime === 'old' ? bracket.oldRate : bracket.newRate;
      break;
    }
  }
  
  const surchargeAtThreshold = taxAtThreshold * thresholdRate;
  const totalTaxAtThreshold = taxAtThreshold + surchargeAtThreshold;

  const totalTaxCurrent = taxOnIncome + totalSurcharge;
  const incomeExcess = taxableIncome - threshold;

  let marginalRelief = 0;
  if (totalTaxCurrent > totalTaxAtThreshold + incomeExcess) {
    marginalRelief = totalTaxCurrent - (totalTaxAtThreshold + incomeExcess);
  }

  const netSurcharge = Math.max(0, totalSurcharge - marginalRelief);

  return {
    applicable: true,
    rate,
    amount: totalSurcharge,
    marginalRelief,
    netSurcharge,
  };
}
