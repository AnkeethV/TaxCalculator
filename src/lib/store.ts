import { create } from 'zustand';

// --- NEW ENUMS & INTERFACES ---
export type AgeCategory = 'below_60' | '60_to_80' | 'above_80';
export type IncomeType = 'salaried' | 'freelancer' | 'business';

export type AssetType = 'equityShares' | 'equityMF' | 'debtMF' | 'crypto' | 'property';
export type GainType = 'STCG' | 'LTCG';

export interface SurchargeBracket {
  minIncome: number;
  maxIncome: number;
  oldRegimeRate: number;
  newRegimeRate: number;
}

export interface CapitalGainsTransaction {
  id: string;
  assetType: AssetType;
  gainType: GainType;
  saleConsideration: number;
  costOfAcquisition: number;
  holdingPeriodMonths: number;
  sttPaid: boolean;
  purchaseDate: string;
  saleDate: string;
  isResidential: boolean;
  reinvestment54F: number;
}

export interface FreelancerIncome {
  grossReceipts: number;
  businessExpenses: number;
  isPresumptive: boolean; // Section 44ADA
}

export interface BusinessIncome {
  totalTurnover: number;
  digitalTurnover: number;
  businessExpenses: number;
  isPresumptive: boolean; // Section 44AD
}

export interface TaxpayerInfo {
  incomeType: IncomeType;
  ageCategory: AgeCategory;
  monthlyInHand: number;
}

// --- EXISTING INTERFACES ---
export interface SalaryComponents {
  basicAndDa: number;
  hraReceived: number;
  specialAllowance: number;
  bonus: number;
  lta: number;
}

export interface Deductions {
  isRenting: boolean;
  rentPaid: number;
  metroCity: boolean;
  
  sec80c_epf: number;
  sec80c_ppf: number;
  sec80c_elss: number;
  sec80c_lic: number;
  sec80c_nsc: number;
  sec80c_ssy: number;
  sec80c_tuition: number;
  sec80c_hlPrincipal: number;
  sec80c_fd: number;
  sec80c_other: number;
  
  sec80d_selfFamily: number;
  sec80d_parents: number;
  sec80d_parentsSenior: boolean;
  sec80d_checkup: number;

  homeLoanInterest: number;
  homeLoanType: 'self' | 'rented' | 'construction' | null;
  homeLoanDate: string;
  
  sec80ccd1b_nps: number;
  sec80ccd2_employerNps: number;
  
  savingsInterest: number;
  fdInterest: number;
  profTax: number;
  ltaClaimed: number;
  donations80g: number;
}

export interface CGBreakdownItem {
  assetType: AssetType;
  gainType: GainType;
  gainAmount: number;
  taxableAmount: number;
  taxRate: number;
  tax: number;
  notes: string[];
}

export interface CapitalGainsTaxResult {
  transactions: CapitalGainsTransaction[];
  stcgTax: number;
  ltcgTax: number;
  cryptoTax: number;
  propertyTax: number;
  totalCapitalGainsTax: number;
  surchargeOnCG: number;
  cessOnCG: number;
  totalCGTaxWithCess: number;
  breakdown: CGBreakdownItem[];
}

export interface SurchargeResult {
  applicable: boolean;
  rate: number;
  amount: number;
  marginalRelief: number;
  netSurcharge: number;
}

export interface TotalTaxResult {
  incomeTax: number;
  surchargeOnIncome: number;
  cessOnIncome: number;
  capitalGainsTax: number;
  surchargeOnCG: number;
  cessOnCG: number;
  grandTotal: number;
  effectiveTaxRate: number;
}

export interface RegimeResult {
  taxBeforeCess: number;
  surcharge: SurchargeResult;
  cess: number;
  totalTax: number;
  taxableIncome: number;
  slabs: any[];
  breakdown: Record<string, number>;
}

export interface TaxResults {
  oldRegime: RegimeResult;
  newRegime: RegimeResult;
  recommendation: 'old' | 'new';
  savingsAmount: number;
  capitalGainsTax: CapitalGainsTaxResult;
  totalTaxLiability: TotalTaxResult;
  // Legacy fields for backward compatibility during transition
  oldRegimeTax: number;
  newRegimeTax: number;
  taxableOld: number;
  taxableNew: number;
  oldSlabs: any[];
  newSlabs: any[];
  breakdownOld: Record<string, number>;
  breakdownNew: Record<string, number>;
}

// --- STORE STATE & ACTIONS ---
export interface TaxState {
  currentStepIndex: number;
  taxpayerInfo: TaxpayerInfo;
  salaryComponents: Partial<SalaryComponents>;
  deductions: Partial<Deductions>;
  capitalGainsTransactions: CapitalGainsTransaction[];
  freelancerIncome: Partial<FreelancerIncome>;
  businessIncome: Partial<BusinessIncome>;
  results: TaxResults | null;
  
  // Actions
  setStepIndex: (index: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  updateTaxpayerInfo: (info: Partial<TaxpayerInfo>) => void;
  updateSalaryComponents: (components: Partial<SalaryComponents>) => void;
  updateDeductions: (deductions: Partial<Deductions>) => void;
  addCapitalGainsTransaction: (tx: CapitalGainsTransaction) => void;
  removeCapitalGainsTransaction: (id: string) => void;
  updateCapitalGainsTransaction: (id: string, tx: Partial<CapitalGainsTransaction>) => void;
  updateFreelancerIncome: (data: Partial<FreelancerIncome>) => void;
  updateBusinessIncome: (data: Partial<BusinessIncome>) => void;
  setResults: (results: TaxResults) => void;
  resetAll: () => void;
}

export const useTaxStore = create<TaxState>((set) => ({
  currentStepIndex: 0,
  taxpayerInfo: {
    incomeType: 'salaried',
    ageCategory: 'below_60',
    monthlyInHand: 0,
  },
  salaryComponents: {},
  deductions: {},
  capitalGainsTransactions: [],
  freelancerIncome: {
    grossReceipts: 0,
    businessExpenses: 0,
    isPresumptive: true,
  },
  businessIncome: {
    totalTurnover: 0,
    digitalTurnover: 0,
    businessExpenses: 0,
    isPresumptive: true,
  },
  results: null,
  
  setStepIndex: (index) => set({ currentStepIndex: index }),
  nextStep: () => set((state) => ({ currentStepIndex: state.currentStepIndex + 1 })),
  prevStep: () => set((state) => ({ currentStepIndex: Math.max(state.currentStepIndex - 1, 0) })),
  
  updateTaxpayerInfo: (info) => set((state) => ({ 
    taxpayerInfo: { ...state.taxpayerInfo, ...info } 
  })),
  updateSalaryComponents: (components) => set((state) => ({ 
    salaryComponents: { ...state.salaryComponents, ...components } 
  })),
  updateDeductions: (deductions) => set((state) => ({ 
    deductions: { ...state.deductions, ...deductions } 
  })),
  
  addCapitalGainsTransaction: (tx) => set((state) => ({
    capitalGainsTransactions: [...state.capitalGainsTransactions, tx]
  })),
  removeCapitalGainsTransaction: (id) => set((state) => ({
    capitalGainsTransactions: state.capitalGainsTransactions.filter(t => t.id !== id)
  })),
  updateCapitalGainsTransaction: (id, tx) => set((state) => ({
    capitalGainsTransactions: state.capitalGainsTransactions.map(t => t.id === id ? { ...t, ...tx } : t)
  })),
  
  updateFreelancerIncome: (data) => set((state) => ({
    freelancerIncome: { ...state.freelancerIncome, ...data }
  })),
  updateBusinessIncome: (data) => set((state) => ({
    businessIncome: { ...state.businessIncome, ...data }
  })),
  
  setResults: (results) => set({ results }),
  resetAll: () => set({ 
    currentStepIndex: 0, 
    taxpayerInfo: { incomeType: 'salaried', ageCategory: 'below_60', monthlyInHand: 0 }, 
    salaryComponents: {}, 
    deductions: {}, 
    capitalGainsTransactions: [],
    freelancerIncome: { grossReceipts: 0, businessExpenses: 0, isPresumptive: true },
    businessIncome: { totalTurnover: 0, digitalTurnover: 0, businessExpenses: 0, isPresumptive: true },
    results: null 
  })
}));
