import { useState } from 'react';
import { Award, ExternalLink, FileText, GraduationCap, MapPin, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface SemesterReport {
  sem: string;
  term: string;
  sgpa: number;
  credits: string;
  reportUrl: string;
}

const semesters: SemesterReport[] = [
  {
    sem: 'Semester 1',
    term: 'ODD 2024-25',
    sgpa: 7.41,
    credits: '20 Credits',
    reportUrl: '/report-cards/sem-1.jpg',
  },
  {
    sem: 'Semester 2',
    term: 'EVEN 2024-25',
    sgpa: 8.17,
    credits: '21 Credits',
    reportUrl: '/report-cards/sem-2.jpg',
  },
  {
    sem: 'Semester 3',
    term: 'ODD 2025-26',
    sgpa: 8.22,
    credits: '23 Credits',
    reportUrl: '/report-cards/sem-3.jpg',
  },
  {
    sem: 'Semester 4',
    term: 'EVEN 2025-26',
    sgpa: 7.8,
    credits: '20 Credits',
    reportUrl: '/report-cards/sem-4.jpg',
  },
];

export function EducationSection() {
  const [activeReport, setActiveReport] = useState<SemesterReport | null>(null);
  const edu = portfolioData.education[0];

  return (
    <section id="education" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <span className="h-[2px] w-7 bg-[#0D2626]" />
          <span className="font-mono text-sm font-extrabold uppercase tracking-[0.2em] text-[#0D2626]">
            Education
          </span>
          <span className="h-[2px] w-7 bg-[#0D2626]" />
        </div>
        <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
          Academic <span className="text-emerald-700">Background</span>
        </h2>
      </div>

      {/* Unified Single Executive Card */}
      <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
        {/* Degree Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0D2626] text-[#5CE1B8]">
              <GraduationCap className="h-6 w-6" />
            </span>
            <div>
              <h3 className="font-display text-xl font-extrabold text-[#0D2626] sm:text-2xl">
                {edu.degree}
              </h3>
              <p className="mt-0.5 text-sm font-semibold text-emerald-700">{edu.institution}</p>
              <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-500">
                <MapPin className="h-3.5 w-3.5" />
                {edu.location}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D2626] px-4 py-1.5 font-mono text-xs font-bold text-[#5CE1B8]">
              <Award className="h-3.5 w-3.5" />
              CGPA 7.92 / 10
            </span>
            <span className="inline-flex rounded-full bg-[#EAF5F1] px-4 py-1.5 font-mono text-xs font-bold text-[#0D2626]">
              {edu.period}
            </span>
          </div>
        </div>

        {/* 4 Clean Horizontal Semester Rows */}
        <div className="divide-y divide-slate-100 px-6 sm:px-8">
          {semesters.map((s) => (
            <div
              key={s.sem}
              className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-3 sm:w-56">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF5F1] font-mono text-xs font-extrabold text-[#0D2626]">
                  {s.sem.replace('Semester ', 'S')}
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-[#0D2626]">{s.sem}</p>
                  <p className="font-mono text-[11px] text-slate-500">{s.term}</p>
                </div>
              </div>

              <div className="flex flex-1 items-center gap-4 sm:max-w-xs">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#EAF5F1]">
                  <div
                    className="h-full rounded-full bg-[#0D2626]"
                    style={{ width: `${s.sgpa * 10}%` }}
                  />
                </div>
                <span className="w-20 shrink-0 text-right font-mono text-sm font-extrabold text-[#0D2626]">
                  {s.sgpa.toFixed(2)} SGPA
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <span className="font-mono text-xs font-medium text-slate-500">{s.credits}</span>
                <span className="rounded-md bg-[#EAF5F1] px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-700">
                  PASS
                </span>
                <button
                  type="button"
                  onClick={() => setActiveReport(s)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D2626] px-3.5 py-2 text-xs font-bold text-[#5CE1B8] transition-colors hover:bg-[#123333]"
                >
                  <FileText className="h-3.5 w-3.5" />
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      </article>

      {/* Individual Report Card Lightbox Viewer */}
      {activeReport && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeReport.sem} grade report`}
        >
          <div className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white">
            <div className="flex items-center justify-between bg-[#0D2626] px-5 py-3.5 text-white">
              <div>
                <h3 className="font-display text-base font-bold">
                  {activeReport.sem} Grade Report
                </h3>
                <p className="font-mono text-[11px] text-[#5CE1B8]">
                  {activeReport.term} • SGPA {activeReport.sgpa.toFixed(2)} • {activeReport.credits}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={activeReport.reportUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg bg-[#5CE1B8] px-3 py-1.5 text-xs font-bold text-[#0D2626] hover:bg-[#47CFA5]"
                >
                  Open Full
                  <ExternalLink className="h-3 w-3" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveReport(null)}
                  aria-label="Close report card viewer"
                  className="rounded-lg border border-white/20 p-1.5 text-white hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto bg-[#F6F8F8] p-4 sm:p-6">
              <div className="mx-auto overflow-hidden rounded-2xl border border-slate-200 bg-white p-2">
                <img
                  src={activeReport.reportUrl}
                  alt={`${activeReport.sem} official grade report`}
                  className="h-auto w-full rounded-xl object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
