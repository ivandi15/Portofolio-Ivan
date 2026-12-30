import React, { useState } from "react";
import { skills } from "../data/portfolioData";

function SkillLogo({ skill }) {
  const [failed, setFailed] = useState(false);

  if (failed || !skill.logo) {
    return (
      <span className="text-xs font-extrabold tracking-tight text-indigo-400">
        {skill.name.slice(0, 3).toUpperCase()}
      </span>
    );
  }

  return (
    <img
      src={skill.logo}
      alt={`Logo ${skill.name}`}
      className="w-7 h-7 object-contain"
      onError={() => setFailed(true)}
    />
  );
}

export default function Skills({ darkMode, bgCard, textMuted }) {
  return (
    <section id="skills" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">Tools & Keahlian</h2>
          <p className={`max-w-xl mx-auto ${textMuted}`}>
            Teknologi dan perangkat yang saya gunakan sehari-hari untuk mengubah ide menjadi produk digital.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${bgCard}`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div
                    className={`p-2.5 rounded-xl flex items-center justify-center w-12 h-12 ${
                      darkMode ? "bg-slate-800" : "bg-slate-100"
                    }`}
                  >
                    <SkillLogo skill={skill} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{skill.name}</h3>
                    <span className={`text-xs font-medium ${textMuted}`}>{skill.category}</span>
                  </div>
                </div>
                <span className="text-sm font-bold text-indigo-500">{skill.level}</span>
              </div>
              <div className={`w-full h-2.5 rounded-full overflow-hidden ${darkMode ? "bg-slate-800" : "bg-slate-200"}`}>
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-700"
                  style={{ width: skill.level }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
