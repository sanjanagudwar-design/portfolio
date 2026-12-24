import { Download, ExternalLink, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  if (!open) return null;

  const { profile } = portfolioData;
  const pdfHref = profile.resumePdfUrl || '/Sanjana_Gudwar_Resume.pdf';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Resume Preview"
      onClick={onClose}
    >
      <div
        className="relative flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5 sm:px-6">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0D2626]">
              Sanjana Gudwar — Resume
            </h2>
            <p className="text-xs text-slate-500">
              Single-page ATS resume with clickable GitHub, LinkedIn, LeetCode &amp; Zenodo links.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={pdfHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-[#0D2626] transition-colors hover:bg-slate-50"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Open
            </a>
            <a
              href={pdfHref}
              download="Sanjana_Gudwar_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#5CE1B8] px-4 py-2 text-xs font-bold text-[#0D2626] transition-colors hover:bg-[#47CFA5]"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              aria-label="Close Resume Preview"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Embedded Actual PDF Resume */}
        <div className="flex-1 bg-slate-100">
          <iframe
            src={pdfHref}
            title="Sanjana Gudwar Resume PDF"
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
