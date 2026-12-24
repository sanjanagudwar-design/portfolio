import { Briefcase, Calendar, FileText, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function InternshipsSection() {
  return (
    <section id="internships" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <span className="inline-flex rounded-full bg-[#D9F9EE] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0D2626]">
          Internships &amp; Applied Experience
        </span>
        <h2 className="mt-3 font-display text-3xl font-extrabold text-[#0D2626] sm:text-4xl">
          Hands-On Industry &amp; Cohort Experience
        </h2>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Real-world engineering internships, collaborative product cohorts, and applied builds.
        </p>
      </div>

      <div
        className={`mt-8 grid grid-cols-1 gap-6 ${
          portfolioData.internships.length > 1 ? 'lg:grid-cols-2' : ''
        }`}
      >
        {portfolioData.internships.map((item) => (
          <article
            key={item.role}
            className={`rounded-3xl border p-6 shadow-sm sm:p-7 ${
              item.isTemplateSlot
                ? 'border-dashed border-slate-300 bg-white/80'
                : 'border-slate-200 bg-white'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D2626] px-3 py-1 text-[11px] font-bold text-[#5CE1B8]">
                <Briefcase className="h-3.5 w-3.5" />
                {item.type}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-slate-500">
                <Calendar className="h-3.5 w-3.5" />
                {item.period}
              </span>
            </div>

            <h3 className="mt-4 font-display text-xl font-bold text-[#0D2626]">{item.role}</h3>
            <div className="mt-1 flex flex-wrap items-center gap-3 text-xs font-semibold text-emerald-700">
              <span>{item.company}</span>
              <span className="inline-flex items-center gap-1 text-slate-500">
                <MapPin className="h-3.5 w-3.5" />
                {item.location}
              </span>
            </div>

            <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
              {item.highlights.map((hl) => (
                <li key={hl} className="leading-relaxed">
                  • {hl}
                </li>
              ))}
            </ul>

            {item.letterUrl && (
              <div className="mt-5 flex flex-wrap gap-2.5 border-t border-slate-100 pt-4">
                <a
                  href={item.letterUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D2626] px-4 py-2 text-xs font-bold text-[#5CE1B8] transition-colors hover:bg-[#123333]"
                >
                  <FileText className="h-4 w-4" />
                  View Appointment Letter
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
