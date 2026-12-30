import React, { useState } from "react";
import { Briefcase, Github, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "../data/portfolioData";

function ProjectCard({ project, darkMode, bgCard, textMuted }) {
  const [currentImage, setCurrentImage] = useState(0);
  const [failedImages, setFailedImages] = useState({});

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImage((prev) => (prev === 0 ? project.images.length - 1 : prev - 1));
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentImage((prev) => (prev === project.images.length - 1 ? 0 : prev + 1));
  };

  const markFailed = (idx) => {
    setFailedImages((prev) => ({ ...prev, [idx]: true }));
  };

  return (
    <div className={`group rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${bgCard}`}>
      <div className="relative h-48 overflow-hidden bg-slate-800 flex items-center justify-center">
        {failedImages[currentImage] ? (
          <div className="text-center px-4">
            <p className="text-xs font-semibold text-slate-300">Gambar belum ditemukan</p>
            <p className="text-[11px] text-slate-400 mt-1 break-all">{project.images[currentImage]}</p>
          </div>
        ) : (
          <img
            src={project.images[currentImage]}
            alt={`${project.title} - gambar ${currentImage + 1}`}
            className="w-full h-full object-cover transition-all duration-500"
            onError={() => markFailed(currentImage)}
          />
        )}

        <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-slate-900/75 text-white backdrop-blur-md">
          {project.category}
        </div>

        {project.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              aria-label="Gambar sebelumnya"
              className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-slate-900/70 text-white hover:bg-indigo-600 transition-colors backdrop-blur-sm"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextImage}
              aria-label="Gambar berikutnya"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-slate-900/70 text-white hover:bg-indigo-600 transition-colors backdrop-blur-sm"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex space-x-1.5 bg-slate-900/50 px-2 py-1 rounded-full backdrop-blur-sm">
              {project.images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImage(idx)}
                  aria-label={`Lihat gambar ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    currentImage === idx ? "w-4 bg-white" : "w-1.5 bg-white/50 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="p-6">
        <h3 className="font-bold text-xl mb-2 group-hover:text-indigo-500 transition-colors">{project.title}</h3>
        <p className={`text-sm mb-4 line-clamp-2 ${textMuted}`}>{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((t, i) => (
            <span key={i} className={`px-2.5 py-1 rounded-lg text-xs font-medium ${darkMode ? "bg-slate-800 text-cyan-400" : "bg-indigo-50 text-indigo-600"}`}>
              {t}
            </span>
          ))}
        </div>
        <div className="flex items-center space-x-3 pt-4 border-t border-slate-500/10">
          <a href={project.github} className={`flex-1 flex items-center justify-center space-x-2 py-2 rounded-xl text-sm font-medium border transition-colors ${darkMode ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-100"}`}>
            <Github className="w-4 h-4" />
            <span>Kode</span>
          </a>
          <a href={project.demo} className="flex-1 flex items-center justify-center space-x-2 py-2 rounded-xl text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white transition-colors">
            <ExternalLink className="w-4 h-4" />
            <span>Demo</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Projects({ darkMode, bgCard, textMuted }) {
  const [activeFilter, setActiveFilter] = useState("Semua");
  const categories = ["Semua", "Web App", "App Mobile"];
  const filteredProjects = activeFilter === "Semua" ? projects : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center space-x-2 text-indigo-500 font-semibold text-sm mb-2">
              <Briefcase className="w-4 h-4" />
              <span>Portofolio Pilihan</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold">Projek Terbaru</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeFilter === cat
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
                    : darkMode
                    ? "bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800"
                    : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              darkMode={darkMode}
              bgCard={bgCard}
              textMuted={textMuted}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
