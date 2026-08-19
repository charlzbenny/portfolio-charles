// Reusable Footer component present across all pages.
// Includes branding, quick social links, and copyright notice.

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#030712] border-t border-blue-900/20 text-slate-400 py-10 mt-auto relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand & Tagline */}
        <div className="text-center md:text-left space-y-1">
          <p className="text-white font-bold text-lg tracking-tight">
            Charles Benny
          </p>
          <p className="text-xs text-slate-400">
            MCA Student | Aspiring Software Engineer
          </p>
        </div>

        {/* Social Links */}
        <div className="flex items-center space-x-6 text-xs sm:text-sm font-medium">
          <a
            href="https://github.com/charlzbenny"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-1.5"
          >
            <span>GitHub</span>
          </a>
          <a
            href="https://linkedin.com/in/charlesbenny14"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-1.5"
          >
            <span>LinkedIn</span>
          </a>
          <Link href="/contact" className="text-slate-400 hover:text-blue-400 transition-colors">
            Contact
          </Link>
        </div>

        {/* Copyright */}
        <div className="text-xs text-slate-500 font-mono text-center md:text-right">
          © {new Date().getFullYear()} Charles Benny. All rights reserved.
        </div>
      </div>
    </footer>
  );
}



