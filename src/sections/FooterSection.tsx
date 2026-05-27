export default function FooterSection() {
  const solutions = ["Core Banking CB7", "Digital Banking N7", "Open Banking", "Loan Origination"];
  const company = ["About Us", "Careers", "Insights", "Contact"];
  const resources = ["Documentation", "Case Studies", "Blog", "Partners"];
  const legal = ["Privacy Policy", "Terms of Service", "Cookie Policy", "Security"];

  return (
    <footer className="bg-black text-white pt-24 pb-10 border-t border-white/[0.05]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-5 gap-12">
          {/* Brand column */}
          <div className="md:col-span-2">
            <div className="font-display text-4xl font-bold text-white tracking-tight">
              N7
            </div>
            <p className="text-gray-400 mt-5 text-sm leading-relaxed max-w-xs">
              The new foundation of modern banking. We drive innovation and
              growth for financial institutions worldwide.
            </p>
            {/* Social icons */}
            <div className="flex gap-3 mt-8">
              {["in", "𝕏", "ig", "fb"].map((s) => (
                <button
                  key={s}
                  className="w-9 h-9 rounded-full border border-white/10 hover:border-blue-500 hover:bg-blue-600/10 transition-all duration-200 text-xs text-gray-400 hover:text-white flex items-center justify-center"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-300 mb-5">
              Solutions
            </h4>
            <ul className="space-y-3">
              {solutions.map((l) => (
                <li key={l}>
                  <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-300 mb-5">
              Company
            </h4>
            <ul className="space-y-3">
              {company.map((l) => (
                <li key={l}>
                  <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-300 mb-5">
              Resources
            </h4>
            <ul className="space-y-3">
              {resources.map((l) => (
                <li key={l}>
                  <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.05] mt-20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-600 text-xs">
          <p>© 2026 N7 Banking Technologies. All rights reserved.</p>
          <div className="flex gap-6">
            {legal.map((l) => (
              <a key={l} href="#" className="hover:text-gray-400 transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
