import { Link } from 'react-router-dom';
import { ArrowRight, IndianRupee, TrendingUp, Briefcase, UserCheck, FileText } from 'lucide-react';

export function Home() {
  return (
    <div className="flex-1 w-full bg-[#FAFAFA] dark:bg-[#0B0F19] overflow-hidden transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column - Copy & CTA */}
          <div className="flex flex-col items-start text-left space-y-8 z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-50 dark:bg-brand-900/30 border border-brand-100 dark:border-brand-800/50 rounded-full">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
              </span>
              <span className="text-[10px] font-bold text-brand-700 dark:text-brand-300 uppercase tracking-wider">Updated for FY 2025-26</span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-gray-900 dark:text-white tracking-tight leading-[1.1]">
              Your Total <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-brand-400">Tax Liability</span>, Calculated Instantly.
            </h2>
            
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-xl leading-relaxed">
              The only calculator you need for Salary, Freelance, Business, and Capital Gains. Compare regimes and download your full report in seconds.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link 
                to="/calculate" 
                className="group relative inline-flex items-center justify-center gap-2 px-8 py-5 bg-brand-600 text-white rounded-2xl font-bold shadow-[0_20px_40px_rgba(124,58,237,0.3)] hover:shadow-[0_25px_50px_rgba(124,58,237,0.5)] dark:hover:shadow-[0_20px_40px_rgba(167,139,250,0.2)] hover:bg-brand-700 transition-all duration-300 hover:-translate-y-1 active:scale-95"
              >
                <span>Calculate My Tax</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-gray-200 dark:border-gray-800 w-full">
               <div className="space-y-2">
                  <div className="flex items-center gap-2 text-brand-600 dark:text-brand-400">
                    <Briefcase className="h-4 w-4" />
                    <span className="text-xs font-bold uppercase tracking-widest">Salaried</span>
                  </div>
                  <p className="text-[10px] text-gray-500">HRA, 80C, 80D, NPS</p>
               </div>
               <div className="space-y-2">
                  <div className="flex items-center gap-2 text-brand-600 dark:text-brand-400">
                    <UserCheck className="h-4 w-4" />
                    <span className="text-xs font-bold uppercase tracking-widest">Freelance</span>
                  </div>
                  <p className="text-[10px] text-gray-500">Sec 44ADA Support</p>
               </div>
               <div className="space-y-2">
                  <div className="flex items-center gap-2 text-brand-600 dark:text-brand-400">
                    <TrendingUp className="h-4 w-4" />
                    <span className="text-xs font-bold uppercase tracking-widest">Cap Gains</span>
                  </div>
                  <p className="text-[10px] text-gray-500">Equity, Crypto, Property</p>
               </div>
               <div className="space-y-2">
                  <div className="flex items-center gap-2 text-brand-600 dark:text-brand-400">
                    <FileText className="h-4 w-4" />
                    <span className="text-xs font-bold uppercase tracking-widest">Reports</span>
                    <span className="bg-emerald-500 text-white text-[8px] px-1 rounded">New</span>
                  </div>
                  <p className="text-[10px] text-gray-500">Print & PDF Export</p>
               </div>
            </div>
          </div>

          {/* Right Column - Illustration / Mock Result Card */}
          <div className="relative w-full aspect-square md:aspect-[4/3] lg:aspect-square flex items-center justify-center">
            {/* Background decorative blobs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-brand-100/40 via-brand-50 to-transparent dark:from-brand-900/20 dark:via-brand-950/10 rounded-full blur-3xl -z-10 transition-colors duration-300"></div>
            
            {/* Static Mock Result Card */}
            <div className="relative z-10 w-full max-w-sm bg-gradient-to-br from-brand-800 to-brand-950 dark:from-gray-800 dark:to-gray-900 rounded-[40px] shadow-2xl p-8 md:p-10 transform md:rotate-2 hover:rotate-0 transition-transform duration-500 border border-brand-700/50 dark:border-gray-700 group overflow-hidden">
              <div className="absolute -top-12 -left-12 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-colors"></div>
              
              <div className="absolute top-8 right-8 bg-emerald-500 text-white p-4 rounded-2xl shadow-xl animate-bounce duration-[3000ms]">
                <IndianRupee className="h-6 w-6" />
              </div>
              
              <div className="mb-8">
                <p className="text-brand-200 dark:text-gray-400 text-sm font-bold uppercase tracking-widest mb-2">Recommended</p>
                <h3 className="text-white text-3xl font-black">New Regime</h3>
                <div className="mt-6 bg-white/10 dark:bg-gray-700/50 rounded-3xl p-6 backdrop-blur-md border border-white/10 dark:border-gray-600 shadow-inner">
                  <p className="text-brand-100 dark:text-gray-300 text-xs font-medium uppercase tracking-wider mb-1">Annual Savings</p>
                  <p className="text-emerald-400 text-4xl font-black mt-1">₹ 64,250</p>
                </div>
              </div>
              
              <div className="space-y-5">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold tracking-wider uppercase">
                    <span className="text-brand-100 dark:text-gray-400">Old Tax</span>
                    <span className="text-white">₹ 1,85,000</span>
                  </div>
                  <div className="w-full bg-brand-900/50 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
                    <div className="bg-brand-400 dark:bg-brand-500 h-full rounded-full transition-all duration-1000" style={{ width: '85%' }}></div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold tracking-wider uppercase">
                    <span className="text-brand-100 dark:text-gray-400">New Tax</span>
                    <span className="text-white">₹ 1,20,750</span>
                  </div>
                  <div className="w-full bg-brand-900/50 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
                    <div className="bg-emerald-400 h-full rounded-full transition-all duration-1000" style={{ width: '55%' }}></div>
                  </div>
                </div>
              </div>
              
              <div className="mt-10 flex justify-between items-center opacity-40">
                 <div className="h-1 w-12 bg-white/20 dark:bg-gray-600 rounded-full"></div>
                 <div className="h-1 w-6 bg-white/20 dark:bg-gray-600 rounded-full"></div>
                 <div className="h-1 w-20 bg-white/20 dark:bg-gray-600 rounded-full"></div>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
