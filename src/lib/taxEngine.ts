import type { TaxpayerInfo, SalaryComponents, Deductions, TaxResults, AgeCategory, FreelancerIncome, BusinessIncome, CapitalGainsTransaction } from './store';
import { SLABS_OLD, SLABS_NEW, LIMITS, CESS_RATE } from './constants';
import { calculateSurcharge } from './surcharge';
import { calculateCapitalGainsTax } from './cgEngine';

const internalCalculateTaxFromSlabs = (income: number, slabs: {limit: number, rate: number}[]) => {
  let tax = 0;
  let prevLimit = 0;
  const details = [];

  for (let i = 0; i < slabs.length; i++) {
    const slab = slabs[i];
    const taxableInThisSlab = Math.max(0, Math.min(income, slab.limit) - prevLimit);
    const taxForSlab = taxableInThisSlab * slab.rate;
    
    details.push({
      range: `${prevLimit} - ${slab.limit === Infinity ? 'Above' : slab.limit}`,
      rate: slab.rate * 100,
      tax: taxForSlab
    });

    tax += taxForSlab;
    prevLimit = slab.limit;

    if (income <= slab.limit) break;
  }
  return { tax, details };
};

const getSlabsForAge = (ageCategory: AgeCategory) => {
  if (ageCategory === '60_to_80') return SLABS_OLD['60_to_80'];
  if (ageCategory === 'above_80') return SLABS_OLD.above_80;
  return SLABS_OLD.below_60;
};

const calculateTaxFromSlabsHelper = (income: number, regime: 'old' | 'new', ageCategory: AgeCategory) => {
  const slabs = regime === 'old' ? getSlabsForAge(ageCategory) : SLABS_NEW;
  return internalCalculateTaxFromSlabs(income, slabs).tax;
};

export function calculateTaxes(
  taxpayerInfo: TaxpayerInfo, 
  salaryComponents: Partial<SalaryComponents>, 
  deductions: Partial<Deductions>,
  freelancerIncome?: FreelancerIncome,
  businessIncome?: BusinessIncome,
  cgTransactions?: CapitalGainsTransaction[]
): TaxResults {
  // 1. Calculate Salary Income
  const grossSalary = 
    (salaryComponents.basicAndDa || 0) + 
    (salaryComponents.hraReceived || 0) + 
    (salaryComponents.specialAllowance || 0) + 
    (salaryComponents.bonus || 0) + 
    (salaryComponents.lta || 0);

  // 2. Calculate Professional Income (Freelancer/Consultant)
  let netProfessionalIncome = 0;
  if (freelancerIncome && taxpayerInfo.incomeType === 'freelancer') {
    if (freelancerIncome.isPresumptive) {
      netProfessionalIncome = freelancerIncome.grossReceipts * 0.5;
    } else {
      netProfessionalIncome = Math.max(0, freelancerIncome.grossReceipts - freelancerIncome.businessExpenses);
    }
  }

  // 3. Calculate Business Income
  let netBusinessIncome = 0;
  if (businessIncome && taxpayerInfo.incomeType === 'business') {
    if (businessIncome.isPresumptive) {
      const digital = businessIncome.digitalTurnover;
      const cash = Math.max(0, businessIncome.totalTurnover - digital);
      netBusinessIncome = (cash * 0.08) + (digital * 0.06);
    } else {
      netBusinessIncome = Math.max(0, businessIncome.totalTurnover - businessIncome.businessExpenses);
    }
  }

  const interestIncome = (deductions.savingsInterest || 0) + (deductions.fdInterest || 0);
  
  // Total Gross Income includes all sources
  const totalGrossIncome = grossSalary + netProfessionalIncome + netBusinessIncome + interestIncome;

  // 2. Determine HRA Exemption (Old Regime)
  let hraExemption = 0;
  if (deductions.isRenting && (deductions.rentPaid || 0) > 0) {
    const basic = salaryComponents.basicAndDa || 0;
    const hraRecv = salaryComponents.hraReceived || 0;
    const rentPaid = (deductions.rentPaid || 0) * 12;
    const rentExceeding10PercentBasic = Math.max(0, rentPaid - 0.1 * basic);
    const percentBasic = deductions.metroCity ? 0.5 * basic : 0.4 * basic;
    hraExemption = Math.min(hraRecv, rentExceeding10PercentBasic, percentBasic);
  }

  // 3. Other Salary Exemptions
  const ltaExemption = deductions.ltaClaimed || 0;
  
  // 4. Standard Deduction
  const stdDeductionOld = LIMITS.STANDARD_DEDUCTION_OLD;
  const stdDeductionNew = LIMITS.STANDARD_DEDUCTION_NEW;

  // 5. Professional Tax
  const profTax = deductions.profTax || 0;

  // 6. Section 24b - Home Loan Interest
  let homeLoanOld = 0;
  if (deductions.homeLoanType) {
    if (deductions.homeLoanType === 'self') {
      homeLoanOld = Math.min(deductions.homeLoanInterest || 0, 200000);
    } else {
      homeLoanOld = Math.min(deductions.homeLoanInterest || 0, 200000); // simplified capped loss to 2L
    }
  }

  // 7. Chapter VI-A Deductions (Only Old Regime)
  const sec80cTotal = 
    (deductions.sec80c_epf || 0) + (deductions.sec80c_ppf || 0) + (deductions.sec80c_elss || 0) + 
    (deductions.sec80c_lic || 0) + (deductions.sec80c_nsc || 0) + (deductions.sec80c_ssy || 0) + 
    (deductions.sec80c_tuition || 0) + (deductions.sec80c_hlPrincipal || 0) + 
    (deductions.sec80c_fd || 0) + (deductions.sec80c_other || 0);
  const sec80cAllowed = Math.min(sec80cTotal, LIMITS.SEC_80C);

  // 80D
  const maxSelfFamily = LIMITS.SEC_80D_SELF;
  const maxParents = deductions.sec80d_parentsSenior ? LIMITS.SEC_80D_SENIOR : LIMITS.SEC_80D_SELF;
  const selfPremium = deductions.sec80d_selfFamily || 0;
  const parentsPremium = deductions.sec80d_parents || 0;
  const checkup = deductions.sec80d_checkup || 0;
  const selfEligible = Math.min(selfPremium + checkup, maxSelfFamily);
  const remainingCheckupForParents = Math.max(0, checkup - (selfEligible - selfPremium));
  const parentsEligible = Math.min(parentsPremium + remainingCheckupForParents, maxParents);
  const sec80dAllowed = selfEligible + parentsEligible;

  // 80CCD(1B) - NPS Extra
  const nps1BAllowed = Math.min(deductions.sec80ccd1b_nps || 0, 50000);

  // 80CCD(2) - Employer NPS (Allowed in BOTH)
  const basicSalaryForNPS = salaryComponents.basicAndDa || 0;
  const employerNpsAllowed = Math.min(deductions.sec80ccd2_employerNps || 0, basicSalaryForNPS * 0.10); // Capped at 10%

  // 80TTA / 80TTB
  const isSenior = taxpayerInfo.ageCategory !== 'below_60';
  let interestDeduction = 0;
  if (isSenior) {
    interestDeduction = Math.min(interestIncome, 50000);
  } else {
    interestDeduction = Math.min(deductions.savingsInterest || 0, 10000);
  }

  // 80G
  const sec80gAllowed = deductions.donations80g || 0;

  const totalChapter6AOld = sec80cAllowed + sec80dAllowed + nps1BAllowed + employerNpsAllowed + interestDeduction + sec80gAllowed;
  const totalChapter6ANew = employerNpsAllowed; // Only 80CCD(2) allowed in New Regime

  // 8. Taxable Income Calculation
  const netIncomeOld = totalGrossIncome - hraExemption - ltaExemption - stdDeductionOld - profTax - homeLoanOld - totalChapter6AOld;
  const netIncomeNew = totalGrossIncome - stdDeductionNew - totalChapter6ANew;

  const taxableOld = Math.max(0, Math.round(netIncomeOld / 10) * 10);
  const taxableNew = Math.max(0, Math.round(netIncomeNew / 10) * 10);

  // 9. Calculate Tax from Slabs
  const oldSlabs = getSlabsForAge(taxpayerInfo.ageCategory);

  const { tax: rawTaxOld, details: oldSlabDetails } = internalCalculateTaxFromSlabs(taxableOld, oldSlabs);
  const { tax: rawTaxNew, details: newSlabDetails } = internalCalculateTaxFromSlabs(taxableNew, SLABS_NEW);

  // 10. Rebate 87A
  let rebateOld = 0;
  if (taxableOld <= LIMITS.REBATE_87A_OLD_LIMIT) {
    rebateOld = Math.min(rawTaxOld, 12500);
  }

  let rebateNew = 0;
  if (taxableNew <= LIMITS.REBATE_87A_NEW_LIMIT) {
    rebateNew = Math.min(rawTaxNew, LIMITS.REBATE_87A_NEW_MAX);
  } else {
    // Marginal relief for New Regime
    const incomeAboveLimit = taxableNew - LIMITS.REBATE_87A_NEW_LIMIT;
    if (incomeAboveLimit > 0 && rawTaxNew > incomeAboveLimit) {
      const relief = rawTaxNew - incomeAboveLimit;
      rebateNew = relief;
    }
  }

  const taxAfterRebateOld = rawTaxOld - rebateOld;
  const taxAfterRebateNew = rawTaxNew - rebateNew;

  // 11. Calculate Surcharge & Marginal Relief
  // Note: For now we pass 0 for CG/Dividends as those steps aren't built yet, but the engine is ready.
  const surchargeResultOld = calculateSurcharge({
    taxableIncome: taxableOld,
    regime: 'old',
    ageCategory: taxpayerInfo.ageCategory,
    taxOnIncome: taxAfterRebateOld,
    capitalGains111A: 0,
    capitalGains112: 0,
    capitalGains112A: 0,
    dividendIncome: 0,
    calculateTaxFromSlabs: calculateTaxFromSlabsHelper
  });

  const surchargeResultNew = calculateSurcharge({
    taxableIncome: taxableNew,
    regime: 'new',
    ageCategory: taxpayerInfo.ageCategory,
    taxOnIncome: taxAfterRebateNew,
    capitalGains111A: 0,
    capitalGains112: 0,
    capitalGains112A: 0,
    dividendIncome: 0,
    calculateTaxFromSlabs: calculateTaxFromSlabsHelper
  });

  // 12. Health & Education Cess (4%)
  const cessOld = (taxAfterRebateOld + surchargeResultOld.netSurcharge) * CESS_RATE;
  const cessNew = (taxAfterRebateNew + surchargeResultNew.netSurcharge) * CESS_RATE;

  const finalTaxOld = taxAfterRebateOld + surchargeResultOld.netSurcharge + cessOld;
  const finalTaxNew = taxAfterRebateNew + surchargeResultNew.netSurcharge + cessNew;

  // 13. Calculate Capital Gains Tax
  const cgResult = calculateCapitalGainsTax(cgTransactions || []);

  const chosenRegime = finalTaxNew <= finalTaxOld ? 'new' : 'old';
  const chosenFinalTax = chosenRegime === 'new' ? finalTaxNew : finalTaxOld;
  const chosenCess = chosenRegime === 'new' ? cessNew : cessOld;
  const chosenSurcharge = chosenRegime === 'new' ? surchargeResultNew.netSurcharge : surchargeResultOld.netSurcharge;
  const chosenIncomeTax = chosenRegime === 'new' ? taxAfterRebateNew : taxAfterRebateOld;

  return {
    oldRegimeTax: Math.round(finalTaxOld),
    newRegimeTax: Math.round(finalTaxNew),
    taxableOld,
    taxableNew,
    oldSlabs: oldSlabDetails,
    newSlabs: newSlabDetails,
    breakdownOld: {
      GrossIncome: totalGrossIncome,
      Exemptions: hraExemption + ltaExemption,
      StandardDeduction: stdDeductionOld,
      Chapter6A: totalChapter6AOld,
      HomeLoan: homeLoanOld,
      TaxableIncome: taxableOld,
      TaxBeforeCess: taxAfterRebateOld,
      Cess: cessOld,
      FinalTax: Math.round(finalTaxOld)
    },
    breakdownNew: {
      GrossIncome: totalGrossIncome,
      StandardDeduction: stdDeductionNew,
      Chapter6A: totalChapter6ANew,
      TaxableIncome: taxableNew,
      TaxBeforeCess: taxAfterRebateNew,
      Surcharge: surchargeResultNew.netSurcharge,
      Cess: cessNew,
      FinalTax: Math.round(finalTaxNew)
    },
    oldRegime: {
      taxBeforeCess: taxAfterRebateOld,
      surcharge: surchargeResultOld,
      cess: cessOld,
      totalTax: Math.round(finalTaxOld),
      taxableIncome: taxableOld,
      slabs: oldSlabDetails,
      breakdown: {
        GrossIncome: totalGrossIncome,
        Exemptions: hraExemption + ltaExemption,
        StandardDeduction: stdDeductionOld,
        Chapter6A: totalChapter6AOld,
        HomeLoan: homeLoanOld,
      }
    },
    newRegime: {
      taxBeforeCess: taxAfterRebateNew,
      surcharge: surchargeResultNew,
      cess: cessNew,
      totalTax: Math.round(finalTaxNew),
      taxableIncome: taxableNew,
      slabs: newSlabDetails,
      breakdown: {
        GrossIncome: totalGrossIncome,
        StandardDeduction: stdDeductionNew,
        Chapter6A: totalChapter6ANew,
      }
    },
    recommendation: chosenRegime,
    savingsAmount: Math.abs(finalTaxOld - finalTaxNew),
    capitalGainsTax: cgResult,
    totalTaxLiability: {
      incomeTax: Math.round(chosenIncomeTax),
      surchargeOnIncome: Math.round(chosenSurcharge),
      cessOnIncome: Math.round(chosenCess),
      capitalGainsTax: Math.round(cgResult.totalCapitalGainsTax),
      surchargeOnCG: Math.round(cgResult.surchargeOnCG),
      cessOnCG: Math.round(cgResult.cessOnCG),
      grandTotal: Math.round(chosenFinalTax + cgResult.totalCGTaxWithCess),
      effectiveTaxRate: (chosenFinalTax + cgResult.totalCGTaxWithCess) / (totalGrossIncome + (cgResult.breakdown.reduce((acc, b) => acc + b.gainAmount, 0)))
    }
  };
}
