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
        {/* Minimal White Document Viewer Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3 sm:px-6">
          <h2 className="font-mono text-xs font-semibold tracking-wide text-slate-700 sm:text-sm">
            Sanjana_Gudwar_Resume.pdf
          </h2>
          <div className="flex items-center gap-2">
            <a
              href={pdfHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Open
            </a>
            <a
              href={pdfHref}
              download="Sanjana_Gudwar_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D2626] px-3.5 py-1.5 text-xs font-bold text-[#5CE1B8] transition-colors hover:bg-[#134E4A]"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              aria-label="Close Resume Preview"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Crisp White Embedded PDF Resume */}
        <div className="flex-1 bg-white">
          <iframe
            src={pdfHref}
            title="Sanjana Gudwar Resume PDF"
            className="h-full w-full border-0 bg-white"
          />
        </div>
      </div>
    </div>
  );
}
