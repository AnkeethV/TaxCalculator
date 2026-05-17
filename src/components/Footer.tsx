export function Footer() {
  return (
    <footer className="bg-white dark:bg-[#0B0F19] border-t border-gray-200 dark:border-gray-800 py-12 px-6 mt-auto transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h2 className="font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2 justify-center md:justify-start">
            Tax Calculator
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-2 max-w-md">
            A free, privacy-first tool to help Indian salaried professionals make the right choice between the Old and New tax regimes for FY 2025-26.
          </p>
        </div>
        <div className="text-center md:text-right text-xs text-gray-400 dark:text-gray-500">
          <p className="mb-1">Disclaimer: Calculations are estimates based on standard rules.</p>
          <p>Consult a registered CA for final tax filing.</p>
          <p className="mt-4 md:mt-2">© {new Date().getFullYear()} Tax Calculator. No data is stored on our servers.</p>
        </div>
      </div>
    </footer>
  );
}
