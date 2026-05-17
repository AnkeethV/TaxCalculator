import { useState, useEffect } from 'react';
import { useTaxStore } from '../../../lib/store';
import { RadioGroup } from '../../ui/RadioGroup';
import { StepFAQ } from '../../ui/StepFAQ';
import { CurrencyInput } from '../../ui/CurrencyInput';
import { formatCurrency } from '../../../lib/utils';
import { AlertCircle, AlertTriangle } from 'lucide-react';

type Branch = 'A' | 'B' | 'C' | null;

export function Step2GrossSalary() {
  const [branch, setBranch] = useState<Branch>(null);

  const options = [
    { value: 'A', label: 'Yes, I know my annual components', description: 'I have my CTC breakdown or Form 16' },
    { value: 'B', label: 'I only have my monthly payslip', description: 'Calculate from my monthly salary slip' },
    { value: 'C', label: 'I don\'t know, help me estimate', description: 'Auto-calculate based on standard rules' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="text-center md:text-left">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Let's calculate your Gross Salary</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">How would you like to provide your salary details?</p>
      </div>

      <RadioGroup 
        options={options} 
        value={branch || ''} 
        onChange={(val) => setBranch(val as Branch)}
        className="grid-cols-1"
      />

      {branch === 'A' && <BranchA />}
      {branch === 'B' && <BranchB />}
      {branch === 'C' && <BranchC />}

      <StepFAQ items={[
        { q: "What is Gross Salary?", a: "Gross Salary is your total income before any deductions like PF, Professional Tax, or TDS." },
        { q: "Do I include bonuses?", a: "Yes, any bonus, variable pay, or special allowances received during the financial year should be included." }
      ]} />
    </div>
  );
}

function BranchA() {
  const { salaryComponents, updateSalaryComponents, taxpayerInfo } = useTaxStore();
  const annualInHand = taxpayerInfo.monthlyInHand * 12;

  const totalGross = 
    (salaryComponents.basicAndDa || 0) + 
    (salaryComponents.hraReceived || 0) + 
    (salaryComponents.specialAllowance || 0) + 
    (salaryComponents.bonus || 0) + 
    (salaryComponents.lta || 0);

  const isLow = totalGross > 0 && totalGross < annualInHand;

  return (
    <div className="space-y-6 mt-8 p-6 bg-gray-50/50 dark:bg-gray-800/30 rounded-xl border border-gray-200 dark:border-gray-800 transition-colors">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Enter Annual Components</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <CurrencyInput
          label="Basic + DA"
          value={salaryComponents.basicAndDa || 0}
          onChange={(v) => updateSalaryComponents({ basicAndDa: v })}
        />
        <CurrencyInput
          label="HRA Received"
          value={salaryComponents.hraReceived || 0}
          onChange={(v) => updateSalaryComponents({ hraReceived: v })}
        />
        <CurrencyInput
          label="Special Allowance"
          value={salaryComponents.specialAllowance || 0}
          onChange={(v) => updateSalaryComponents({ specialAllowance: v })}
        />
        <CurrencyInput
          label="Bonus / Variable Pay"
          value={salaryComponents.bonus || 0}
          onChange={(v) => updateSalaryComponents({ bonus: v })}
        />
        <CurrencyInput
          label="LTA / Others"
          value={salaryComponents.lta || 0}
          onChange={(v) => updateSalaryComponents({ lta: v })}
        />
      </div>

      <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
        <div className="flex justify-between items-center bg-white dark:bg-gray-900 p-4 rounded-lg border border-gray-100 dark:border-gray-800 shadow-sm transition-colors">
          <span className="font-medium text-gray-600 dark:text-gray-400">Estimated Gross Salary</span>
          <span className="text-xl font-bold text-brand-700 dark:text-brand-400">{formatCurrency(totalGross)}</span>
        </div>
        {isLow && (
          <div className="flex items-center gap-2 mt-3 text-sm text-amber-600 dark:text-amber-500 bg-amber-50 dark:bg-amber-900/20 p-3 rounded-lg border border-amber-100 dark:border-amber-900/30">
            <AlertTriangle className="h-4 w-4" />
            <p>Your gross salary seems lower than your annual in-hand ({formatCurrency(annualInHand)}). Please check your inputs.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function BranchB() {
  const { updateSalaryComponents, taxpayerInfo } = useTaxStore();
  
  const [monthly, setMonthly] = useState({
    basic: 0, hra: 0, other: 0,
    pf: 0, pt: 0, tds: 0
  });

  const grossMonthly = monthly.basic + monthly.hra + monthly.other;
  const netMonthly = grossMonthly - (monthly.pf + monthly.pt + monthly.tds);
  
  const expectedInHand = taxpayerInfo.monthlyInHand;
  const variance = expectedInHand ? Math.abs((netMonthly - expectedInHand) / expectedInHand) * 100 : 0;

  useEffect(() => {
    updateSalaryComponents({
      basicAndDa: monthly.basic * 12,
      hraReceived: monthly.hra * 12,
      specialAllowance: monthly.other * 12,
      bonus: 0,
      lta: 0
    });
  }, [monthly, updateSalaryComponents]);

  return (
    <div className="space-y-6 mt-8 p-6 bg-gray-50/50 dark:bg-gray-800/30 rounded-xl border border-gray-200 dark:border-gray-800 transition-colors">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Calculate from Payslip</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400">Enter details from your latest monthly payslip.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 border-b border-gray-200 dark:border-gray-700 pb-2">Monthly Earnings</h4>
          <CurrencyInput label="Basic + DA" value={monthly.basic} onChange={(v) => setMonthly(m => ({...m, basic: v}))} />
          <CurrencyInput label="HRA" value={monthly.hra} onChange={(v) => setMonthly(m => ({...m, hra: v}))} />
          <CurrencyInput label="Other Allowances" value={monthly.other} onChange={(v) => setMonthly(m => ({...m, other: v}))} />
        </div>
        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 border-b border-gray-200 dark:border-gray-700 pb-2">Monthly Deductions</h4>
          <CurrencyInput label="Employee PF" value={monthly.pf} onChange={(v) => setMonthly(m => ({...m, pf: v}))} />
          <CurrencyInput label="Professional Tax" value={monthly.pt} onChange={(v) => setMonthly(m => ({...m, pt: v}))} />
          <CurrencyInput label="TDS (Tax Deducted)" value={monthly.tds} onChange={(v) => setMonthly(m => ({...m, tds: v}))} />
        </div>
      </div>

      <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
        <div className="bg-white dark:bg-gray-900 p-4 rounded-lg border border-gray-100 dark:border-gray-800 shadow-sm space-y-2 transition-colors">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500 dark:text-gray-400">Calculated Net Monthly:</span>
            <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(netMonthly)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500 dark:text-gray-400">Your stated In-Hand:</span>
            <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(expectedInHand)}</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-gray-100 dark:border-gray-800 font-semibold">
            <span className="text-gray-700 dark:text-gray-300">Estimated Annual Gross:</span>
            <span className="text-brand-700 dark:text-brand-400 text-lg">{formatCurrency(grossMonthly * 12)}</span>
          </div>
        </div>
        
        {variance > 10 && grossMonthly > 0 && (
          <div className="flex items-center gap-2 mt-3 text-sm text-amber-600 dark:text-amber-500 bg-amber-50 dark:bg-amber-900/20 p-3 rounded-lg border border-amber-100 dark:border-amber-900/30">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <p>High variance ({variance.toFixed(1)}%) between your stated in-hand salary and payslip net. Make sure deductions are accurate.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function BranchC() {
  const { updateSalaryComponents, taxpayerInfo } = useTaxStore();
  const [hasPF, setHasPF] = useState(true);
  const [hasHRA, setHasHRA] = useState(true);
  const [hasPT, setHasPT] = useState(true);

  // Auto-calculation logic based on in-hand salary
  const inHandAnnual = taxpayerInfo.monthlyInHand * 12;
  
  // Rough reverse calculation
  // Gross - PF(12% of Basic) - PT = InHand (Ignoring TDS for estimation)
  // Assuming Basic is 50% of Gross
  // Gross - (0.12 * 0.5 * Gross) - PT = InHand
  // Gross * 0.94 = InHand + PT
  
  const estimatedGross = Math.round((inHandAnnual + (hasPT ? 2400 : 0)) / (1 - (hasPF ? 0.06 : 0)));
  const estimatedBasic = Math.round(estimatedGross * 0.5);
  const estimatedHra = hasHRA ? Math.round(estimatedBasic * 0.4) : 0;
  const estimatedOther = estimatedGross - estimatedBasic - estimatedHra;

  useEffect(() => {
    updateSalaryComponents({
      basicAndDa: estimatedBasic,
      hraReceived: estimatedHra,
      specialAllowance: estimatedOther,
      bonus: 0,
      lta: 0
    });
  }, [estimatedBasic, estimatedHra, estimatedOther, updateSalaryComponents]);

  return (
    <div className="space-y-6 mt-8 p-6 bg-gray-50/50 dark:bg-gray-800/30 rounded-xl border border-gray-200 dark:border-gray-800 transition-colors">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Reverse Estimate</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400">We'll use standard industry rules to estimate your gross salary based on your in-hand amount of <strong className="text-gray-900 dark:text-white">{formatCurrency(taxpayerInfo.monthlyInHand)}</strong>/mo.</p>

      <div className="space-y-4">
        <label className="flex items-center justify-between p-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
          <div className="space-y-1">
            <p className="font-medium text-gray-900 dark:text-gray-100 text-sm">Provident Fund (PF) Deducted?</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Usually 12% of Basic</p>
          </div>
          <input type="checkbox" checked={hasPF} onChange={(e) => setHasPF(e.target.checked)} className="h-4 w-4 text-brand-600 rounded" />
        </label>
        
        <label className="flex items-center justify-between p-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
          <div className="space-y-1">
            <p className="font-medium text-gray-900 dark:text-gray-100 text-sm">Do you receive HRA?</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">House Rent Allowance</p>
          </div>
          <input type="checkbox" checked={hasHRA} onChange={(e) => setHasHRA(e.target.checked)} className="h-4 w-4 text-brand-600 rounded" />
        </label>
        
        <label className="flex items-center justify-between p-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
          <div className="space-y-1">
            <p className="font-medium text-gray-900 dark:text-gray-100 text-sm">Professional Tax (PT) Deducted?</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Usually ₹200/mo in most states</p>
          </div>
          <input type="checkbox" checked={hasPT} onChange={(e) => setHasPT(e.target.checked)} className="h-4 w-4 text-brand-600 rounded" />
        </label>
      </div>

      <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
        <div className="flex justify-between items-center bg-white dark:bg-gray-900 p-4 rounded-lg border border-gray-100 dark:border-gray-800 shadow-sm mb-3 transition-colors">
          <span className="font-medium text-gray-600 dark:text-gray-400">Estimated Gross Salary</span>
          <span className="text-xl font-bold text-brand-700 dark:text-brand-400">{formatCurrency(estimatedGross)}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg border border-blue-100 dark:border-blue-900/30">
          <AlertCircle className="h-4 w-4" />
          <p>Confidence: <span className="font-bold">Medium</span>. This is an approximation. For exact tax calculations, Branch A or B is recommended.</p>
        </div>
      </div>
    </div>
  );
}
