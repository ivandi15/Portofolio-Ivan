import React, { useState } from "react";
import { Award, CheckCircle2, X, ExternalLink, FileText } from "lucide-react";
import { certificates } from "../data/portfolioData";

function isPdfFile(fileUrl = "") {
  return fileUrl.toLowerCase().split("?")[0].endsWith(".pdf");
}

export default function Certificates({ darkMode, bgCard, textMuted }) {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certificates" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center space-x-2 text-indigo-500 font-semibold text-sm mb-2">
            <Award className="w-4 h-4" />
            <span>Lisensi & Penghargaan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold">Sertifikasi Profesional</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              onClick={() => setSelectedCert(cert)}
              className={`cursor-pointer p-6 rounded-2xl border flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/50 ${bgCard}`}
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 text-indigo-500 flex items-center justify-center mb-5">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-1">{cert.title}</h3>
                <p className="text-sm font-medium text-indigo-500 mb-3">{cert.issuer}</p>
                <p className={`text-sm mb-4 ${textMuted}`}>{cert.description}</p>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs pt-4 mb-4 border-t border-slate-500/10">
                  <span className={textMuted}>{cert.date}</span>
                  <span className="flex items-center space-x-1 text-emerald-500 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Terverifikasi</span>
                  </span>
                </div>

                {/* {cert.file ? (
                  <a
                    href={cert.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Lihat Sertifikat</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCert(cert);
                    }}
                    className={`w-full flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl text-sm font-semibold border transition-colors ${
                      darkMode ? "border-slate-700 text-slate-300" : "border-slate-200 text-slate-700"
                    }`}
                  >
                    <FileText className="w-4 h-4" />
                    <span>Detail Sertifikat</span>
                  </button>
                )} */}
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className={`w-full max-w-2xl rounded-2xl border p-6 shadow-2xl max-h-[90vh] overflow-y-auto ${bgCard}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-500 flex items-center justify-center">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">{selectedCert.title}</h3>
                  <p className="text-sm text-indigo-500 font-medium">
                    {selectedCert.issuer} • {selectedCert.date}
                  </p>
                </div>
              </div>
              <button onClick={() => setSelectedCert(null)} className="p-1.5 rounded-lg hover:bg-slate-500/10">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className={`text-sm mb-4 ${textMuted}`}>{selectedCert.description}</p>

            <div className={`p-3 rounded-xl text-xs font-mono mb-4 ${darkMode ? "bg-slate-800" : "bg-slate-100"}`}>
              ID Kredensial: <span className="font-bold">{selectedCert.credentialId}</span>
            </div>

            {selectedCert.file && (
              <div className={`rounded-xl border overflow-hidden mb-5 ${darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-slate-50"}`}>
                {isPdfFile(selectedCert.file) ? (
                  <iframe
                    src={selectedCert.file}
                    title={`Preview ${selectedCert.title}`}
                    className="w-full h-72"
                  />
                ) : (
                  <img
                    src={selectedCert.file}
                    alt={`Sertifikat ${selectedCert.title}`}
                    className="w-full max-h-80 object-contain mx-auto"
                  />
                )}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              {selectedCert.file && (
                <a
                  href={selectedCert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Buka di Tab Baru</span>
                </a>
              )}
              <button
                onClick={() => setSelectedCert(null)}
                className={`flex-1 py-2.5 rounded-xl font-semibold border transition-colors ${
                  darkMode ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-100"
                }`}
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
