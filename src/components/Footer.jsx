import React from "react";
import { Github, Linkedin, Instagram, Mail } from "lucide-react";
import { profileData } from "../data/portfolioData";

export default function Footer({ darkMode, bgCard, textMuted }) {
  return (
    <footer id="contact" className={`border-t py-14 mt-10 ${darkMode ? "bg-slate-900/50 border-slate-800" : "bg-white border-slate-200"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center text-white font-bold">
                {profileData.brand[0]}
              </div>
              <span className="font-bold text-lg">
                {profileData.brand}
                <span className="text-indigo-500">{profileData.brandSuffix}</span>
              </span>
            </div>
            <p className={`text-sm max-w-sm ${textMuted}`}>
              Terima kasih telah mengunjungi portofolio saya. Mari terhubung untuk diskusi teknologi, desain, atau proyek menarik lainnya.
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <a href="https://github.com/ivandi15" aria-label="GitHub" className={`p-3 rounded-xl border transition-all hover:text-indigo-500 hover:border-indigo-500/50 ${bgCard}`}>
              <Github className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/ivandi-saputro-987b6624a?trk=contact-info" aria-label="LinkedIn" className={`p-3 rounded-xl border transition-all hover:text-indigo-500 hover:border-indigo-500/50 ${bgCard}`}>
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="https://www.instagram.com/masvannaja_16?igsh=b2FobmdtcDFtcXAw" aria-label="Instagram" className={`p-3 rounded-xl border transition-all hover:text-indigo-500 hover:border-indigo-500/50 ${bgCard}`}>
              <Instagram className="w-5 h-5" />
            </a>
            <a href={`mailto:${profileData.email}`} aria-label="Email" className={`p-3 rounded-xl border transition-all hover:text-indigo-500 hover:border-indigo-500/50 ${bgCard}`}>
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className={`mt-10 pt-8 border-t text-center text-xs ${darkMode ? "border-slate-800" : "border-slate-200"} ${textMuted}`}>
          © {new Date().getFullYear()} {profileData.brand}{profileData.brandSuffix} — Dibuat dengan React JS & Tailwind CSS.
        </div>
      </div>
    </footer>
  );
}
