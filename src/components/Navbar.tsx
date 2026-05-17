import { Link } from 'react-router-dom';
import { Calculator, ShieldCheck, Moon, Sun } from 'lucide-react';
import { useTheme } from '../lib/useTheme';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="px-6 py-4 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-[#0B0F19]/80 backdrop-blur-md sticky top-0 z-50 transition-colors duration-300 flex justify-between items-center">
      <div className="flex items-center gap-3">
        <Link to="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
          <div className="bg-brand-600 p-2 rounded-xl text-white shadow-sm shadow-brand-500/20">
            <Calculator className="h-5 w-5" />
          </div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight hidden sm:block">
            Tax Calculator
          </h1>
        </Link>
        <span className="bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 text-xs font-semibold px-2.5 py-1 rounded-full border border-brand-100 dark:border-brand-800/50 ml-2">
          FY 2025-26
        </span>
      </div>
      
      <div className="flex items-center gap-4 sm:gap-6">
        <button 
          onClick={toggleTheme}
          className="p-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-white dark:hover:bg-gray-800 transition-all shadow-sm active:scale-95 group"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? (
            <Sun className="h-5 w-5 text-amber-400 group-hover:rotate-45 transition-transform" />
          ) : (
            <Moon className="h-5 w-5 text-brand-600 group-hover:-rotate-12 transition-transform" />
          )}
        </button>

        <div className="hidden sm:flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1.5 rounded-full border border-emerald-100 dark:border-emerald-900/50">
          <ShieldCheck className="h-4 w-4" />
          <span className="text-xs font-medium">Privacy First</span>
        </div>
        <nav className="flex gap-4 sm:gap-6">
          <Link to="/" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Home</Link>
          <Link to="/calculate" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Calculate</Link>
        </nav>
      </div>
    </header>
  );
}
