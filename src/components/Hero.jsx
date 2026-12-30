import React from "react";
import { Sparkles, ChevronRight, Mail } from "lucide-react";

export default function Hero({ darkMode, textMuted }) {
  return (
    <section id="home" className="relative overflow-hidden py-20 sm:py-28">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div
          className={`inline-flex items-center space-x-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6 border ${
            darkMode
              ? "bg-indigo-500/10 border-indigo-500/30 text-indigo-400"
              : "bg-indigo-50 border-indigo-200 text-indigo-600"
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Tersedia untuk Kolaborasi & Projek Baru</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
          Membangun Pengalaman Web <br className="hidden sm:block" />
          yang{" "}
          <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
            Modern & Interaktif
          </span>
        </h1>

        <p className={`max-w-2xl mx-auto text-base sm:text-lg mb-10 ${textMuted}`}>
          Halo! Saya seorang Programmer Frontend maupun Backend yang membangun aplikasi web responsif, cepat, dan estetis menggunakan React JS dan Tailwind CSS, serta mahir dalam pengolahan data.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#projects"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-semibold shadow-lg shadow-indigo-500/25 transition-all flex items-center justify-center space-x-2"
          >
            <span>Lihat Projek</span>
            <ChevronRight className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className={`w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold border transition-all flex items-center justify-center space-x-2 ${
              darkMode
                ? "border-slate-700 hover:bg-slate-800 text-slate-200"
                : "border-slate-300 hover:bg-slate-100 text-slate-800"
            }`}
          >
            <Mail className="w-4 h-4" />
            <span>Hubungi Saya</span>
          </a>
        </div>
      </div>
    </section>
  );
}
