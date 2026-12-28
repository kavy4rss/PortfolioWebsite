import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, HelpCircle } from 'lucide-react';
import { faqs } from '../../data/faqs';

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState(null);

  const toggle = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="section-padding relative overflow-hidden" aria-labelledby="faq-heading">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(245,197,24,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-pill text-xs font-semibold uppercase tracking-wider mb-3 bg-[#F5C518]/10 text-[#F5C518]">
            <HelpCircle size={13} aria-hidden="true" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 id="faq-heading" className="font-display font-bold text-3xl sm:text-4xl text-white">
            Common Inquiries &amp; <span className="gradient-text">Answers</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base max-w-xl mx-auto text-[#A0A0AA]">
            Quick answers to frequently asked questions about my development background, technical stack, and availability.
          </p>
        </div>

        {/* Accordion list — pure CSS grid-template-rows transition (zero JS layout thrash) */}
        <div className="flex flex-col gap-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={faq.question}
                className="glass-card rounded-2xl overflow-hidden border transition-colors duration-200"
                style={{
                  borderColor: isOpen ? 'rgba(245,197,24,0.3)' : 'rgba(255,255,255,0.06)',
                  background: isOpen ? 'rgba(245,197,24,0.03)' : 'rgba(255,255,255,0.02)',
                }}
              >
                <h3 id={`faq-heading-${idx}`} className="m-0">
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className="w-full min-h-[56px] flex items-center justify-between p-5 sm:p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded-2xl"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${idx}`}
                    id={`faq-question-${idx}`}
                  >
                    <span className="font-display font-semibold text-base sm:text-lg text-white pr-4">
                      {faq.question}
                    </span>
                    <span
                      className={`shrink-0 rounded-full p-1.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 bg-[#F5C518]/20 text-[#F5C518]' : 'bg-white/[0.05] text-[#A0A0AA]'
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown size={18} />
                    </span>
                  </button>
                </h3>

                <div
                  id={`faq-answer-${idx}`}
                  role="region"
                  aria-labelledby={`faq-question-${idx}`}
                  className="grid transition-[grid-template-rows,opacity] duration-250 ease-out"
                  style={{
                    gridTemplateRows: isOpen ? '1fr' : '0fr',
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-[15px] leading-relaxed text-[#B4B4C0]">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Helpful conversion prompt to local INR estimators */}
        <div className="mt-10 p-5 sm:p-6 rounded-2xl border border-white/[0.08] bg-white/[0.02] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-display font-semibold text-white text-base">
              Looking for Kanpur or UP pricing estimates?
            </p>
            <p className="text-sm text-[#A0A0AA] mt-0.5">
              Compare transparent INR tiers and calculate a custom build range in 60 seconds.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/web-developer-kanpur#estimator"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl text-xs font-semibold text-black bg-[#F5C518] hover:bg-[#FFE57F] transition-colors"
            >
              Website Estimator <ArrowRight size={13} aria-hidden="true" />
            </Link>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl text-xs font-semibold text-white border border-white/20 hover:border-[#F5C518]/60 hover:text-[#F5C518] transition-colors"
            >
              INR Cost Guides
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
