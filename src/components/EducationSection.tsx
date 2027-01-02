import { Award, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface SemesterSummary {
  sem: string;
  term: string;
  sgpa: number;
  credits: string;
}

const semesters: SemesterSummary[] = [
  { sem: 'Semester 1', term: 'ODD 2024-25', sgpa: 7.41, credits: '20 Credits' },
  { sem: 'Semester 2', term: 'EVEN 2024-25', sgpa: 8.17, credits: '21 Credits' },
  { sem: 'Semester 3', term: 'ODD 2025-26', sgpa: 8.22, credits: '23 Credits' },
  { sem: 'Semester 4', term: 'EVEN 2025-26', sgpa: 7.8, credits: '20 Credits' },
];

export function EducationSection() {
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
              </div>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}
