import { useState } from 'react';
import { Award, ExternalLink, FileText, ShieldCheck } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

type CertFilter = 'All' | 'IBM' | 'Simplilearn' | 'AI & Cloud' | 'Design';

const filters: CertFilter[] = ['All', 'IBM', 'Simplilearn', 'AI & Cloud', 'Design'];

function matchesFilter(issuer: string, title: string, filter: CertFilter): boolean {
  if (filter === 'All') return true;
  if (filter === 'IBM') return issuer.toLowerCase().includes('ibm');
  if (filter === 'Simplilearn') return issuer.toLowerCase().includes('simplilearn');
  if (filter === 'AI & Cloud') {
    const s = `${issuer} ${title}`.toLowerCase();
    return s.includes('aws') || s.includes('openai') || s.includes('tata') || s.includes('ai');
  }
  if (filter === 'Design') return issuer.toLowerCase().includes('canva');
  return true;
}

export function CertificationsSection() {
  const [activeFilter, setActiveFilter] = useState<CertFilter>('All');
  const visibleCerts = portfolioData.certifications.filter((cert) =>
    matchesFilter(cert.issuer, cert.title, activeFilter)
  );

  return (
    <section id="certifications" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Header + Filter Pills */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-7 bg-[#0D2626]" />
            <span className="font-mono text-sm font-extrabold uppercase tracking-[0.2em] text-[#0D2626]">
              Courses &amp; Credentials
            </span>
            <span className="h-[2px] w-7 bg-[#0D2626]" />
          </div>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            Verified <span className="text-emerald-700">Certifications</span>
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 sm:text-[15px]">
            {portfolioData.certifications.length} completed certifications &amp; workshops with
            viewable PDFs.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                activeFilter === filter
                  ? 'bg-[#0D2626] text-[#5CE1B8]'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-[#0D2626]/40 hover:text-[#0D2626]'
              }`}
            >
              {filter === 'All' ? `All (${portfolioData.certifications.length})` : filter}
            </button>
          ))}
        </div>
      </div>

      {/* Certificate Cards Grid */}
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleCerts.map((cert, idx) => (
          <article
            key={cert.title}
            className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all hover:-translate-y-0.5 hover:border-[#0D2626]/40"
          >
            {/* Top Accent Header Strip */}
            <div className="flex items-center justify-between border-b border-emerald-900/10 bg-[#0D2626] px-5 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5CE1B8]/15 text-[#5CE1B8]">
                  <Award className="h-4 w-4" />
                </span>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#D9F9EE]">
                  {cert.issuer.split(' (')[0]}
                </span>
              </div>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#5CE1B8]">
                {cert.date}
              </span>
            </div>

            {/* Body */}
            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-lg font-extrabold leading-snug text-[#0F172A]">
                    {cert.title}
                  </h3>
                  <span className="font-mono text-xs font-bold text-slate-300">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                {cert.issuer.includes('(') && (
                  <p className="mt-1 font-mono text-[11px] text-slate-500">
                    {cert.issuer.slice(cert.issuer.indexOf('(') + 1, cert.issuer.indexOf(')'))}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-emerald-900/10 bg-[#EAF5F1] px-2.5 py-1 text-[11px] font-semibold text-[#0D2626]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* View Certificate PDF + Official Online Verify (only when real URL exists) */}
              <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
                <a
                  href={cert.certificatePdfUrl || cert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0D2626] px-3 py-2 text-xs font-bold text-[#5CE1B8] transition-colors hover:bg-[#123333]"
                >
                  <FileText className="h-3.5 w-3.5" />
                  View Certificate
                </a>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    title="Open official online verification"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-[#F6F8F8] px-3 py-2 text-xs font-bold text-[#0D2626] transition-colors hover:border-[#0D2626]/40 hover:bg-[#EAF5F1]"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
                    Verify
                    <ExternalLink className="h-3 w-3 text-slate-400" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
