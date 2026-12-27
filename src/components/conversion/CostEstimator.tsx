import { useState, useMemo } from 'react';
import { Calculator, MessageCircle, ArrowRight } from 'lucide-react';
import { portfolio } from '../../data/portfolio';

type ProjectTypeId = 'starter' | 'growth' | 'ecommerce' | 'school' | 'webapp';

interface EstimatorOption {
  id: ProjectTypeId;
  label: string;
  desc: string;
  min: number;
  max: number;
  timeline: string;
}

const PROJECT_TYPES: EstimatorOption[] = [
  { id: 'starter', label: 'Starter Business Site', desc: '1–5 pages, WhatsApp/Call CTAs', min: 8000, max: 15000, timeline: '7–10 days' },
  { id: 'growth', label: 'Business Growth Site', desc: '6–12 pages, Local SEO & schema', min: 20000, max: 35000, timeline: '10–14 days' },
  { id: 'school', label: 'School / Coaching Portal', desc: 'Admissions, courses, bilingual-ready', min: 18000, max: 38000, timeline: '2–3 weeks' },
  { id: 'ecommerce', label: 'E-Commerce / Ordering', desc: 'Catalog, cart, UPI/Razorpay or WhatsApp', min: 28000, max: 55000, timeline: '2–5 weeks' },
  { id: 'webapp', label: 'Custom Web App / SaaS', desc: 'Dashboards, auth, APIs & DB', min: 45000, max: 85000, timeline: '4–8 weeks' },
];

interface AddOn {
  id: string;
  label: string;
  cost: number;
}

const ADD_ONS: AddOn[] = [
  { id: 'bilingual', label: 'English + Hindi bilingual toggle', cost: 4000 },
  { id: 'razorpay', label: 'Razorpay / UPI checkout integration', cost: 7000 },
  { id: 'localseo', label: 'Area pages + Google Business Profile setup', cost: 4500 },
  { id: 'copy', label: 'Structured sales copywriting', cost: 3500 },
];

function formatINR(value: number) {
  return `₹${value.toLocaleString('en-IN')}`;
}

export default function CostEstimator() {
  const [selectedType, setSelectedType] = useState<ProjectTypeId>('growth');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(['localseo']);

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeType = useMemo(
    () => PROJECT_TYPES.find((t) => t.id === selectedType) || PROJECT_TYPES[1],
    [selectedType]
  );

  const addOnTotal = useMemo(
    () =>
      ADD_ONS.filter((a) => selectedAddOns.includes(a.id)).reduce(
        (sum, a) => sum + a.cost,
        0
      ),
    [selectedAddOns]
  );

  const estimateMin = activeType.min + addOnTotal;
  const estimateMax = activeType.max + addOnTotal;

  const waMessage = useMemo(() => {
    const extras = ADD_ONS.filter((a) => selectedAddOns.includes(a.id))
      .map((a) => a.label)
      .join(', ');
    const lines = [
      `Hi Kavya, I used the Kanpur Website Cost Estimator:`,
      `Project: ${activeType.label}`,
      `Extras: ${extras || 'None'}`,
      `Estimated Range: ${formatINR(estimateMin)} - ${formatINR(estimateMax)}`,
      `Can we discuss my timeline and exact quote?`,
    ];
    return `https://wa.me/918467078545?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [activeType, selectedAddOns, estimateMin, estimateMax]);

  return (
    <div
      id="estimator"
      className="rounded-3xl p-6 sm:p-8 scroll-mt-28"
      style={{
        background: 'rgba(20, 22, 31, 0.85)',
        border: '1px solid rgba(255, 255, 255, 0.09)',
      }}
    >
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <span className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#F5C518]/15 text-[#F5C518]">
          <Calculator size={18} aria-hidden="true" />
        </span>
        <div>
          <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
            60-Second INR Project Cost Estimator
          </h3>
          <p className="text-sm text-[#A0A0AA]">
            Instant rough range for Kanpur businesses — zero signup required.
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        <div className="lg:col-span-7 space-y-6">
          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C518] mb-3">
              1. Select Website / App Type
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PROJECT_TYPES.map((type) => {
                const active = selectedType === type.id;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setSelectedType(type.id)}
                    aria-pressed={active}
                    className="text-left rounded-2xl p-4 min-h-[44px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
                    style={{
                      background: active
                        ? 'rgba(245, 197, 24, 0.12)'
                        : 'rgba(255, 255, 255, 0.03)',
                      border: active
                        ? '1px solid rgba(245, 197, 24, 0.55)'
                        : '1px solid rgba(255, 255, 255, 0.08)',
                    }}
                  >
                    <p className="font-semibold text-sm text-white">{type.label}</p>
                    <p className="text-xs text-[#A0A0AA] mt-1">{type.desc}</p>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C518] mb-3">
              2. Optional Features
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ADD_ONS.map((addOn) => {
                const checked = selectedAddOns.includes(addOn.id);
                return (
                  <label
                    key={addOn.id}
                    className="flex items-start gap-3 rounded-xl p-3 cursor-pointer min-h-[44px] transition-colors"
                    style={{
                      background: checked
                        ? 'rgba(245, 197, 24, 0.08)'
                        : 'rgba(255, 255, 255, 0.02)',
                      border: checked
                        ? '1px solid rgba(245, 197, 24, 0.35)'
                        : '1px solid rgba(255, 255, 255, 0.07)',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleAddOn(addOn.id)}
                      className="mt-1 accent-[#F5C518] w-4 h-4 shrink-0"
                    />
                    <span className="text-xs sm:text-sm text-[#E4E4EC] leading-snug">
                      {addOn.label}{' '}
                      <span className="text-[#F5C518] font-medium">
                        +{formatINR(addOn.cost)}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>

        <div
          className="lg:col-span-5 rounded-2xl p-6 flex flex-col justify-between gap-6"
          style={{
            background: 'rgba(11, 12, 16, 0.75)',
            border: '1px solid rgba(245, 197, 24, 0.25)',
          }}
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A0A0AA]">
              Estimated Investment
            </p>
            <p
              className="font-display font-bold text-white mt-2"
              style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.3rem)' }}
            >
              {formatINR(estimateMin)} – {formatINR(estimateMax)}
            </p>
            <p className="text-sm text-[#A0A0AA] mt-2">
              Typical timeline: <span className="text-white font-medium">{activeType.timeline}</span>
            </p>
            <p className="text-xs text-[#8D8D9A] mt-3 leading-relaxed">
              Domain/hosting renewals are billed directly to your own account so you keep 100% ownership. Final quote depends on exact page count and content readiness.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href={waMessage}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-[#0B0C10] bg-[#F5C518] hover:bg-[#ffcf2d] transition-colors min-h-[48px]"
            >
              <MessageCircle size={17} aria-hidden="true" />
              Send Estimate on WhatsApp
            </a>
            <a
              href={portfolio.profile.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-medium text-sm text-white border border-white/25 hover:bg-white/5 transition-colors min-h-[44px]"
            >
              Call {portfolio.profile.phone}
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
