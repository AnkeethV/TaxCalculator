import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WizardContainer } from '../components/wizard/WizardContainer';
import { LivePreviewPanel } from '../components/wizard/LivePreviewPanel';
import { Shield, CheckCircle2, BarChart3, X } from 'lucide-react';

export function Calculate() {
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);

  return (
    <div className="flex flex-col items-center flex-1 py-6 md:py-8 px-4 w-full bg-[#FAFAFA] dark:bg-[#0B0F19] transition-colors duration-300">
      <div className="w-full max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start relative">
        
        {/* Left Side: Info Panel (Desktop) */}
        <div className="hidden xl:block xl:col-span-3 sticky top-24 space-y-8 p-8 rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white leading-tight mb-4">
              Make the <span className="text-brand-600 dark:text-brand-400">Smarter</span> Tax Choice
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Compare Old vs New regime instantly and optimize your savings for FY 2025-26.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-brand-50 dark:bg-brand-900/30 p-2.5 rounded-xl border border-brand-100 dark:border-brand-800/50">
                <CheckCircle2 className="h-5 w-5 text-brand-600 dark:text-brand-400" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 text-sm">100% Accurate</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Latest tax laws applied</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-brand-50 dark:bg-brand-900/30 p-2.5 rounded-xl border border-brand-100 dark:border-brand-800/50">
                <Shield className="h-5 w-5 text-brand-600 dark:text-brand-400" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 text-sm">Privacy First</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">All data stays in your browser</p>
              </div>
            </div>
          </div>
        </div>

        {/* Center: Wizard Container */}
        <div className="w-full col-span-1 lg:col-span-7 xl:col-span-5">
          <WizardContainer />
        </div>
        
        {/* Right Side: Live Preview Panel (Desktop) */}
        <div className="hidden lg:block w-full lg:col-span-5 xl:col-span-4 shrink-0 lg:sticky lg:top-24">
          <LivePreviewPanel />
        </div>

        {/* Mobile Summary Sheet Toggle */}
        <div className="lg:hidden fixed bottom-6 right-6 z-50">
          <button
            onClick={() => setIsSummaryOpen(true)}
            className="flex items-center gap-2 px-6 py-4 bg-brand-600 text-white rounded-full font-bold shadow-2xl shadow-brand-600/40 hover:scale-105 transition-transform active:scale-95"
          >
            <BarChart3 className="h-5 w-5" />
            Live Preview
          </button>
        </div>

        {/* Mobile Summary Bottom Sheet Overlay */}
        <AnimatePresence>
          {isSummaryOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsSummaryOpen(false)}
                className="lg:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
              />
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="lg:hidden fixed inset-x-0 bottom-0 bg-white dark:bg-gray-900 rounded-t-[40px] z-[70] max-h-[85vh] overflow-y-auto shadow-[0_-20px_50px_rgba(0,0,0,0.15)] border-t border-gray-100 dark:border-gray-800"
              >
                <div className="sticky top-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md px-8 py-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center z-10">
                  <h3 className="text-xl font-black text-gray-900 dark:text-white">Live Summary</h3>
                  <button 
                    onClick={() => setIsSummaryOpen(false)}
                    className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full text-gray-500 hover:bg-gray-200"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>
                <div className="p-4">
                  <LivePreviewPanel />
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
        
      </div>
    </div>
  );
}
