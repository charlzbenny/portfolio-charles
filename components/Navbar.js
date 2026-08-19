"use client";

// "use client" marks this as a Client Component to manage mobile menu toggle state (useState)
// and detect the active route URL (usePathname).
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  // useState controls the mobile navigation menu dropdown state
  const [isOpen, setIsOpen] = useState(false);
  
  // usePathname gets current URL path to highlight active nav button
  const pathname = usePathname();

  // Navigation menu routes required for CHRIST University lab exercise
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Skills", href: "/skills" },
    { name: "Projects", href: "/projects" },
    { name: "Achievements", href: "/achievements" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-4 z-50 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full transition-all duration-300">
      <nav className="bg-[#0b132b]/80 backdrop-blur-xl border border-blue-900/30 rounded-2xl shadow-xl shadow-blue-950/40 px-4 py-2.5">
        <div className="flex items-center justify-between md:justify-center relative">
          
          {/* Desktop Centered Navigation Links */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2 justify-center w-full">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 relative ${
                    isActive
                      ? "text-blue-400 bg-blue-950/80 border border-blue-500/40 shadow-sm shadow-blue-500/20 font-semibold"
                      : "text-slate-300 hover:text-white hover:bg-slate-900/60"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-blue-400 shadow-[0_0_8px_#3b82f6]"></span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Mobile Bar Header */}
          <div className="md:hidden flex items-center justify-between w-full">
            <span className="text-xs font-bold tracking-widest text-blue-400 uppercase font-mono">
              PORTFOLIO
            </span>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-900/80 border border-slate-800 focus:outline-none transition"
              aria-label="Toggle navigation menu"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation Menu */}
        {isOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-slate-800 space-y-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? "text-blue-400 bg-blue-950/80 border border-blue-600/40"
                      : "text-slate-300 hover:text-white hover:bg-slate-900/60"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        )}
      </nav>
    </header>
  );
}



