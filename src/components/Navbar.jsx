import React, { useState } from "react";
import { Sun, Moon, Menu, X, FileText } from "lucide-react";
import { profileData } from "../data/portfolioData";

export default function Navbar({ darkMode, setDarkMode, navBg, onOpenCv }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    { href: "#home", label: "Beranda" },
    { href: "#about", label: "Tentang" },
    { href: "#experience", label: "Pengalaman" },
    { href: "#skills", label: "Keahlian" },
    { href: "#projects", label: "Projek" },
    { href: "#certificates", label: "Sertifikat" },
  ];

  return (
    <header className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors duration-300 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <a href="#home" className="flex items-center space-x-2 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              {profileData.brand[0]}
            </div>
            <span className="font-bold text-xl tracking-tight">
              {profileData.brand}
              <span className="text-indigo-500">{profileData.brandSuffix}</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-indigo-500 transition-colors">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={onOpenCv}
              className="hidden sm:inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-500/20 transition-all"
            >
              <FileText className="w-4 h-4" />
              <span>Lihat CV</span>
            </button>

            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle Dark Mode"
              className={`p-2.5 rounded-xl border transition-all duration-300 flex items-center justify-center ${
                darkMode
                  ? "bg-slate-900 border-slate-700 text-amber-400 hover:bg-slate-800"
                  : "bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl border border-slate-700/30"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className={`md:hidden border-b px-4 pt-2 pb-4 space-y-2 ${navBg}`}>
          {links.map((link) => (
            <a
              key={link.href}
              onClick={() => setMobileMenuOpen(false)}
              href={link.href}
              className="block py-2 text-sm font-medium hover:text-indigo-500"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenCv();
            }}
            className="w-full mt-2 flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span>Lihat CV</span>
          </button>
        </div>
      )}
    </header>
  );
}
