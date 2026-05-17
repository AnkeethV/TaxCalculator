export const METRO_CITIES = ['Mumbai', 'Delhi', 'Kolkata', 'Chennai'];

export const SLABS_OLD = {
  below_60: [
    { limit: 250000, rate: 0 },
    { limit: 500000, rate: 0.05 },
    { limit: 1000000, rate: 0.20 },
    { limit: Infinity, rate: 0.30 },
  ],
  '60_to_80': [
    { limit: 300000, rate: 0 },
    { limit: 500000, rate: 0.05 },
    { limit: 1000000, rate: 0.20 },
    { limit: Infinity, rate: 0.30 },
  ],
  above_80: [
    { limit: 500000, rate: 0 },
    { limit: 1000000, rate: 0.20 },
    { limit: Infinity, rate: 0.30 },
  ]
};

export const SLABS_NEW = [
  { limit: 400000, rate: 0 },
  { limit: 800000, rate: 0.05 },
  { limit: 1200000, rate: 0.10 },
  { limit: 1600000, rate: 0.15 },
  { limit: 2000000, rate: 0.20 },
  { limit: 2400000, rate: 0.25 },
  { limit: Infinity, rate: 0.30 },
];

export const LIMITS = {
  SEC_80C: 150000,
  SEC_80D_SELF: 25000,
  SEC_80D_SENIOR: 50000,
  SEC_80CCD1B: 50000,
  STANDARD_DEDUCTION_OLD: 50000,
  STANDARD_DEDUCTION_NEW: 75000,
  REBATE_87A_OLD_LIMIT: 500000,
  REBATE_87A_NEW_LIMIT: 1200000,
  REBATE_87A_NEW_MAX: 60000,
};

// Surcharge brackets FY 2025-26
export const SURCHARGE_BRACKETS = [
  { min: 0, max: 5000000, oldRate: 0, newRate: 0 },
  { min: 5000001, max: 10000000, oldRate: 0.10, newRate: 0.10 },
  { min: 10000001, max: 20000000, oldRate: 0.15, newRate: 0.15 },
  { min: 20000001, max: 50000000, oldRate: 0.25, newRate: 0.25 },
  { min: 50000001, max: Infinity, oldRate: 0.37, newRate: 0.25 },
];

// Capital gains rates FY 2025-26
export const CG_RATES = {
  equitySTCG: 0.20,           // Section 111A
  equityLTCG: 0.125,          // Section 112A
  equityLTCGExemption: 125000, // ₹1.25L exemption
  debtMF_STCG_Slab: true,     // Taxed at slab rates
  debtMF_LTCG_Pre2023: 0.125, // Purchased before 1 Apr 2023
  debtMF_HoldingPeriod: 24,   // months
  crypto: 0.30,               // Section 115BBH - flat for both STCG & LTCG
  propertySTCG_Slab: true,    // Taxed at slab rates
  propertyLTCG: 0.125,        // Section 112
  propertyHoldingPeriod: 24,  // months
};

// Surcharge cap for specified capital gains
export const CG_SURCHARGE_CAP = 0.15; // 15% max on 111A, 112, 112A

// Presumptive taxation
export const PRESUMPTIVE_LIMITS = {
  freelancer_44ADA: {
    normal: 5000000,
    digital: 7500000,         // 95% digital receipts
    rate: 0.50,
  },
  business_44AD: {
    normal: 20000000,
    digital: 30000000,        // 95% digital receipts
    rate: 0.08,
    digitalRate: 0.06,
  },
};

// Cess rate
export const CESS_RATE = 0.04;
