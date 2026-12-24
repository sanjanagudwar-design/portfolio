import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'What roles are you currently looking for?',
    a: 'Software Engineering, Full-Stack Web Developer, or AI/ML Engineering internships (on-site in India, hybrid, or remote).',
  },
  {
    q: 'What is your strongest tech stack right now?',
    a: 'Java (DSA & Spring Boot), Python (FastAPI/Flask), React with TypeScript & Tailwind CSS, REST APIs, MongoDB, Firebase, and Docker.',
  },
  {
    q: 'How do you approach building projects and hackathons?',
    a: 'Start from a real gap, build a clean working MVP fast, test the core logic thoroughly, and document architecture decisions in a technical white paper.',
  },
  {
    q: 'Have you published technical writing or research?',
    a: 'Yes — 5 technical white papers registered with Zenodo DOIs (CC BY 4.0) covering SpeakSmart, Evenly, DukaanBrain, Smart Mandi, and SantraScan.',
  },
  {
    q: 'How can recruiters or teammates reach you fastest?',
    a: 'Via Gmail (sanjanagudwar@gmail.com) or LinkedIn. You can also send a pre-filled message right below in the Contact section.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <span className="inline-flex rounded-full bg-[#EAF5F1] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#0D2626]">
          Quick Answers
        </span>
        <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-[#0D2626] sm:text-4xl">
          Frequently Asked <span className="text-emerald-700">Questions</span>
        </h2>
      </div>

      <div className="mt-8 divide-y divide-slate-200 overflow-hidden rounded-3xl border border-slate-200 bg-white">
        {faqs.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.q}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-[#F6F8F8]/80"
              >
                <span className="font-display text-base font-bold text-[#0D2626]">
                  {item.q}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-emerald-700 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-5 text-sm leading-relaxed text-slate-600">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
