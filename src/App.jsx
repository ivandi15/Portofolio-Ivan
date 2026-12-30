import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Footer from "./components/Footer";
import CvModal from "./components/CvModal";

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const bgMain = darkMode ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900";
  const bgCard = darkMode ? "bg-slate-900/80 border-slate-800" : "bg-white border-slate-200 shadow-sm";
  const textMuted = darkMode ? "text-slate-400" : "text-slate-600";
  const navBg = darkMode ? "bg-slate-950/80 border-slate-800" : "bg-white/80 border-slate-200";

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans ${bgMain}`}>
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        navBg={navBg}
        onOpenCv={() => setCvModalOpen(true)}
      />
      <Hero darkMode={darkMode} textMuted={textMuted} />
      <About darkMode={darkMode} bgCard={bgCard} textMuted={textMuted} />
      <Experience bgCard={bgCard} textMuted={textMuted} />
      <Skills darkMode={darkMode} bgCard={bgCard} textMuted={textMuted} />
      <Projects darkMode={darkMode} bgCard={bgCard} textMuted={textMuted} />
      <Certificates darkMode={darkMode} bgCard={bgCard} textMuted={textMuted} />
      <Footer darkMode={darkMode} bgCard={bgCard} textMuted={textMuted} />

      <CvModal
        open={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        bgCard={bgCard}
        textMuted={textMuted}
      />
    </div>
  );
}