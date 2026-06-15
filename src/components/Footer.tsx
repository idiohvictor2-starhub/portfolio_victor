"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-900 bg-slate-950 py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Logo and Tagline */}
        <div className="flex flex-col items-center md:items-start space-y-2">
          <a href="#" className="flex items-center space-x-2">
            <span className="text-sm font-bold tracking-tight text-white">
              VICTOR<span className="text-cyber-cyan">PETER</span>
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-cyber-indigo"></span>
          </a>
          <p className="text-xs text-slate-500 font-medium">
            Optimizing operations, scaling codebases.
          </p>
        </div>

        {/* Text stack details */}
        <div className="text-xs text-slate-500 text-center md:text-right font-mono">
          <p>© {currentYear} Victor Peter. All rights reserved.</p>
          <p className="mt-1 text-[10px] text-slate-600">
            Engineered with Next.js &amp; Tailwind CSS
          </p>
        </div>

      </div>
    </footer>
  );
}
