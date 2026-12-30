import React from "react";
import { Building2, Briefcase, MapPin } from "lucide-react";
import { experiences } from "../data/portfolioData";

export default function Experience({ bgCard, textMuted }) {
  return (
    <section id="experience" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center space-x-2 text-indigo-500 font-semibold text-sm mb-2">
            <Building2 className="w-4 h-4" />
            <span>Perjalanan Karir</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold">Pengalaman Kerja atau Magang</h2>
        </div>

        <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-indigo-500 before:via-cyan-400 before:to-transparent">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-indigo-500/30 bg-indigo-600 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Briefcase className="w-4 h-4" />
              </div>

              <div className={`w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${bgCard}`}>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-500">
                    {exp.period}
                  </span>
                  <span className={`text-xs flex items-center space-x-1 ${textMuted}`}>
                    <MapPin className="w-3 h-3" />
                    <span>{exp.location}</span>
                  </span>
                </div>
                <h3 className="font-bold text-lg">{exp.role}</h3>
                <p className="text-sm font-medium text-cyan-500 mb-3">{exp.company}</p>
                <p className={`text-sm leading-relaxed ${textMuted}`}>{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
