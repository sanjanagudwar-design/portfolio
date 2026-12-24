import { ArrowUpRight, CheckCircle, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { ContourPattern } from './ContourPattern';

export function CaseStudySection() {
  const { caseStudy } = portfolioData;

  return (
    <section id="case-study" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-forest-contours p-7 text-white shadow-xl sm:p-10 lg:p-12">
        <ContourPattern className="opacity-25" />

        <div className="relative">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5CE1B8]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#5CE1B8]">
                <Layers className="h-3.5 w-3.5" />
                Featured Case Study • {caseStudy.projectName}
              </span>
              <h2 className="mt-3 max-w-3xl font-display text-2xl font-extrabold sm:text-3xl lg:text-4xl">
                {caseStudy.subtitle}
              </h2>
            </div>
            <a
              href="https://speaksmart-coach.netlify.app/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#5CE1B8] px-4 py-2.5 text-xs font-bold text-[#0D2626] hover:bg-[#47CFA5]"
            >
              Launch Live Studio
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <span className="font-mono text-xs font-bold text-[#5CE1B8]">01 • PROBLEM</span>
                <h3 className="mt-1.5 font-display text-lg font-bold">Why existing tools fall short</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{caseStudy.problem}</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <span className="font-mono text-xs font-bold text-[#5CE1B8]">02 • APPROACH</span>
                <h3 className="mt-1.5 font-display text-lg font-bold">Architecture &amp; key decisions</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{caseStudy.approach}</p>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 lg:col-span-7">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <span className="font-mono text-xs font-bold text-[#5CE1B8]">
                  03 • ENGINEERING CHALLENGES SOLVED
                </span>
                <ul className="mt-4 space-y-3">
                  {caseStudy.challenges.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-200">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#5CE1B8]/20 font-mono text-[11px] font-bold text-[#5CE1B8]">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#5CE1B8]/30 bg-[#5CE1B8]/10 p-6">
                <div className="flex items-center gap-2 text-[#5CE1B8]">
                  <CheckCircle className="h-5 w-5" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider">
                    04 • Measured Result
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-white sm:text-base">
                  {caseStudy.result}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
