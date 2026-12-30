import React from "react";
import { X, Download, ExternalLink, FileText } from "lucide-react";
import { profileData } from "../data/portfolioData";

function isPdfFile(fileUrl = "") {
  return fileUrl.toLowerCase().split("?")[0].endsWith(".pdf");
}

export default function CvModal({ open, onClose, bgCard, textMuted }) {
  if (!open) return null;

  const cvUrl = profileData.cvFile;
  const downloadName = profileData.cvDownloadName || "CV.pdf";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className={`w-full max-w-3xl rounded-2xl border p-6 shadow-2xl max-h-[90vh] flex flex-col ${bgCard}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-500 flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Curriculum Vitae — {profileData.name}</h3>
              <p className={`text-xs ${textMuted}`}>
                Pratinjau dokumen dari <span className="font-mono">{cvUrl}</span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal CV"
            className="p-1.5 rounded-lg hover:bg-slate-500/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 min-h-[340px] rounded-xl border border-slate-500/20 overflow-hidden bg-slate-900/40 mb-5">
          {cvUrl ? (
            isPdfFile(cvUrl) ? (
              <iframe src={cvUrl} title={`Preview CV ${profileData.name}`} className="w-full h-[420px]" />
            ) : (
              <img
                src={cvUrl}
                alt={`CV ${profileData.name}`}
                className="w-full max-h-[420px] object-contain mx-auto"
              />
            )
          ) : (
            <div className="h-full flex items-center justify-center p-6 text-center text-sm text-slate-400">
              File CV belum diatur di `portfolioData.js`.
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          {cvUrl && (
            <>
              <a
                href={cvUrl}
                download={downloadName}
                className="flex-1 flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </a>
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl border border-indigo-500/40 text-indigo-400 hover:bg-indigo-500/10 font-semibold transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Buka di Tab Baru</span>
              </a>
            </>
          )}
          <button
            type="button"
            onClick={onClose}
            className={`py-2.5 px-5 rounded-xl font-semibold border transition-colors ${textMuted}`}
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
