import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTaxStore } from '../../lib/store';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { Step0Age } from './steps/Step0Age';
import { Step1InHand } from './steps/Step1InHand';
import { Step2GrossSalary } from './steps/Step2GrossSalary';
import { Step3RentHra } from './steps/Step3RentHra';
import { Step4Sec80C } from './steps/Step4Sec80C';
import { Step5Sec80D } from './steps/Step5Sec80D';
import { Step6HomeLoan } from './steps/Step6HomeLoan';
import { Step7NPS } from './steps/Step7NPS';
import { Step8Other } from './steps/Step8Other';
import { Step9Review } from './steps/Step9Review';

import { StepIncomeType } from './steps/StepIncomeType';
import { StepCapitalGains } from './steps/StepCapitalGains';
import { StepFreelancer } from './steps/StepFreelancer';
import { StepBusiness } from './steps/StepBusiness';

export const getWizardSteps = (incomeType: string) => {
  if (incomeType === 'salaried') {
    return [
      { id: 'type', title: 'Income Type', component: StepIncomeType },
      { id: 0, title: 'Age Category', component: Step0Age },
      { id: 1, title: 'In-Hand Salary', component: Step1InHand },
      { id: 2, title: 'Gross Salary', component: Step2GrossSalary },
      { id: 3, title: 'Rent & HRA', component: Step3RentHra },
      { id: 4, title: '80C Investments', component: Step4Sec80C },
      { id: 5, title: '80D Health Insurance', component: Step5Sec80D },
      { id: 6, title: 'Home Loan', component: Step6HomeLoan },
      { id: 7, title: 'NPS', component: Step7NPS },
      { id: 8, title: 'Other Deductions', component: Step8Other },
      { id: 'cg', title: 'Capital Gains', component: StepCapitalGains },
      { id: 9, title: 'Review', component: Step9Review },
    ];
  } else if (incomeType === 'freelancer') {
    return [
      { id: 'type', title: 'Income Type', component: StepIncomeType },
      { id: 'freelancer', title: 'Freelance Details', component: StepFreelancer },
      { id: 4, title: '80C Investments', component: Step4Sec80C },
      { id: 5, title: '80D Health Insurance', component: Step5Sec80D },
      { id: 7, title: 'NPS', component: Step7NPS },
      { id: 8, title: 'Other Deductions', component: Step8Other },
      { id: 'cg', title: 'Capital Gains', component: StepCapitalGains },
      { id: 9, title: 'Review', component: Step9Review },
    ];
  } else {
    return [
      { id: 'type', title: 'Income Type', component: StepIncomeType },
      { id: 'business', title: 'Business Details', component: StepBusiness },
      { id: 4, title: '80C Investments', component: Step4Sec80C },
      { id: 5, title: '80D Health Insurance', component: Step5Sec80D },
      { id: 7, title: 'NPS', component: Step7NPS },
      { id: 8, title: 'Other Deductions', component: Step8Other },
      { id: 'cg', title: 'Capital Gains', component: StepCapitalGains },
      { id: 9, title: 'Review', component: Step9Review },
    ];
  }
};

export function WizardContainer() {
  const { currentStepIndex, nextStep, prevStep, taxpayerInfo } = useTaxStore();

  // Keyboard navigation (Enter to next)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        const activeElement = document.activeElement;
        // Don't auto-advance if user is clicking a button or link
        if (activeElement?.tagName === 'BUTTON' || activeElement?.tagName === 'A') return;
        
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentStepIndex, taxpayerInfo]);

  const STEPS = getWizardSteps(taxpayerInfo.incomeType);
  const CurrentStepComponent = STEPS[currentStepIndex]?.component || STEPS[0].component;
  const isFirstStep = currentStepIndex === 0;
  const isFinalStep = currentStepIndex === STEPS.length - 1;

  const handleNext = () => {
    const currentStep = STEPS[currentStepIndex];
    if (currentStep?.title === 'In-Hand Salary') {
      if (taxpayerInfo.monthlyInHand < 1000 || taxpayerInfo.monthlyInHand > 5000000) {
        return; // Prevent next if invalid
      }
    }
    nextStep();
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden flex flex-col min-h-[600px] transition-colors duration-300">
      
      {/* Progress Header */}
      <div className="px-8 py-6 border-b border-gray-100 dark:border-gray-800 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <span className="text-sm font-bold text-gray-500 dark:text-gray-400">Step {currentStepIndex + 1} of {STEPS.length}</span>
          <span className="text-sm font-bold text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/30 px-3 py-1 rounded-full">{STEPS[currentStepIndex]?.title}</span>
        </div>
        <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2 overflow-hidden">
          <div 
            className="bg-brand-600 dark:bg-brand-500 h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${((currentStepIndex + 1) / STEPS.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Step Content with Animation */}
      <div className="p-8 md:p-10 flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStepIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="w-full h-full"
          >
            <CurrentStepComponent />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Footer */}
      <div className="px-8 py-5 border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/20 flex justify-between items-center mt-auto">
        <button
          onClick={prevStep}
          disabled={isFirstStep}
          className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-white dark:hover:bg-gray-800 border border-transparent hover:border-gray-200 dark:hover:border-gray-700 rounded-xl disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:border-transparent disabled:cursor-not-allowed transition-all shadow-sm shadow-transparent hover:shadow-gray-200/50 dark:hover:shadow-gray-900/50"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </button>
        
        {!isFinalStep && (
          <button
            onClick={handleNext}
            className="flex items-center gap-2 px-8 py-3 bg-brand-600 hover:bg-brand-700 dark:bg-brand-600 dark:hover:bg-brand-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-brand-500/30 hover:shadow-brand-500/40 transition-all hover:-translate-y-0.5 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
          >
            Continue
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
