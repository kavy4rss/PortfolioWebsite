import { useState, useMemo } from 'react';
import { Calculator, MessageCircle, ArrowRight, Minus, Plus, Zap, ShieldCheck } from 'lucide-react';
import { portfolio } from '../../data/portfolio';
import { trackConversionEvent } from '../../lib/analytics';
import {
  PROJECT_TYPES,
  ESTIMATOR_ADDONS,
  EXTRA_PAGE_PRICE,
  MAINTENANCE_PLANS,
  PRICING_TRANSPARENCY,
  calculateEstimate,
  formatINR,
  type ProjectTypeId,
} from '../../data/kanpurHub';

export default function CostEstimator() {
  const [selectedType, setSelectedType] = useState<ProjectTypeId>('business');
  const [pages, setPages] = useState<number>(5);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(['local_seo']);
  const [rush, setRush] = useState<boolean>(false);

  const handleSelectType = (typeId: ProjectTypeId) => {
    const pkg = PROJECT_TYPES.find((t) => t.id === typeId);
    setSelectedType(typeId);
    if (pkg) setPages(pkg.includedPages);
    if (typeId === 'ecommerce') {
      setSelectedAddOns((prev) => prev.filter((id) => id !== 'payments'));
    }
  };

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(
    () => calculateEstimate(selectedType, pages, selectedAddOns, rush),
    [selectedType, pages, selectedAddOns, rush]
  );

  const waMessage = useMemo(() => {
    const addonLabels =
      estimate.activeAddons.length > 0
        ? estimate.activeAddons.map((a) => `${a.label} (${formatINR(a.price)})`).join(', ')
        : 'None';
    const lines = [
      `Hi Kavya, I used the estimator on your Kanpur page. Can we finalize scope?`,
      `Package: ${estimate.pkg.label} (${pages} ${pages === 1 ? 'page' : 'pages'})`,
      `Add-ons: ${addonLabels}`,
      `Delivery Speed: ${rush ? 'Fast-Track (+20%)' : 'Standard'}`,
      `Estimated One-Time Range: ${formatINR(estimate.estimateLow)} – ${formatINR(estimate.estimateHigh)}`,
      `Optional Maintenance: ${formatINR(estimate.pkg.monthlyMaintenance)}/month`,
    ];
    return `https://wa.me/918467078545?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [estimate, pages, rush]);

  return (
    <div
      id="estimator"
      className="rounded-3xl p-5 sm:p-8 scroll-mt-28"
      style={{
        background: 'rgba(20, 22, 31, 0.85)',
        border: '1px solid rgba(255, 255, 255, 0.09)',
      }}
    >
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <span className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#F5C518]/15 text-[#F5C518] shrink-0">
          <Calculator size={18} aria-hidden="true" />
        </span>
        <div>
          <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
            60-Second INR Project Cost Estimator
          </h3>
          <p className="text-sm text-[#A0A0AA]">
            Transparent one-time estimate separating optional maintenance and client-owned hosting.
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Controls */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Base package */}
          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C518] mb-3">
              1. Choose Base Package
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {PROJECT_TYPES.map((type) => {
                const active = selectedType === type.id;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => handleSelectType(type.id)}
                    aria-pressed={active}
                    className="text-left rounded-2xl p-3.5 min-h-[52px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
                    style={{
                      background: active
                        ? 'rgba(245, 197, 24, 0.12)'
                        : 'rgba(255, 255, 255, 0.03)',
                      border: active
                        ? '1px solid rgba(245, 197, 24, 0.55)'
                        : '1px solid rgba(255, 255, 255, 0.08)',
                    }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold text-sm text-white leading-snug">{type.label}</p>
                      <span className="text-xs font-semibold text-[#F5C518] whitespace-nowrap">
                        {formatINR(type.basePrice)}
                      </span>
                    </div>
                    <p className="text-xs text-[#A0A0AA] mt-1">
                      Includes {type.includedPages} {type.includedPages === 1 ? 'page' : 'pages'} · {type.timeline}
                    </p>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 2. Page count slider + stepper */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <label
                htmlFor="estimator-pages"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C518]"
              >
                2. Total Pages Needed
              </label>
              <span className="text-xs text-[#B4B4C0]">
                {estimate.extraPages > 0
                  ? `+${estimate.extraPages} extra × ${formatINR(EXTRA_PAGE_PRICE)}`
                  : `Included in ${estimate.pkg.label.split(' (')[0]}`}
              </span>
            </div>

            <div className="flex items-center gap-3 rounded-2xl p-3 bg-[#0B0C10]/80 border border-white/10">
              <button
                type="button"
                aria-label="Decrease page count"
                onClick={() => setPages((p) => Math.max(1, p - 1))}
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/5 hover:bg-white/10 text-white shrink-0 transition-colors"
              >
                <Minus size={16} aria-hidden="true" />
              </button>

              <input
                id="estimator-pages"
                type="range"
                min={1}
                max={30}
                value={pages}
                onChange={(e) => setPages(Number(e.target.value))}
                className="flex-1 accent-[#F5C518] h-2 cursor-pointer"
              />

              <button
                type="button"
                aria-label="Increase page count"
                onClick={() => setPages((p) => Math.min(30, p + 1))}
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/5 hover:bg-white/10 text-white shrink-0 transition-colors"
              >
                <Plus size={16} aria-hidden="true" />
              </button>

              <span className="min-w-[56px] text-center font-display font-bold text-base text-white">
                {pages}p
              </span>
            </div>
          </div>

          {/* 3. Optional Add-Ons */}
          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C518] mb-3">
              3. Optional Add-Ons
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ESTIMATOR_ADDONS.map((addOn) => {
                const isIncluded = Boolean(
                  addOn.includedIn && addOn.includedIn.includes(selectedType)
                );
                const checked = !isIncluded && selectedAddOns.includes(addOn.id);
                return (
                  <label
                    key={addOn.id}
                    className={`flex items-start gap-3 rounded-xl p-3 min-h-[48px] transition-colors ${
                      isIncluded ? 'cursor-default opacity-80' : 'cursor-pointer'
                    }`}
                    style={{
                      background: isIncluded
                        ? 'rgba(34, 197, 94, 0.08)'
                        : checked
                          ? 'rgba(245, 197, 24, 0.08)'
                          : 'rgba(255, 255, 255, 0.02)',
                      border: isIncluded
                        ? '1px solid rgba(34, 197, 94, 0.35)'
                        : checked
                          ? '1px solid rgba(245, 197, 24, 0.35)'
                          : '1px solid rgba(255, 255, 255, 0.07)',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={isIncluded || checked}
                      disabled={isIncluded}
                      onChange={() => toggleAddOn(addOn.id)}
                      className="mt-0.5 accent-[#F5C518] w-4 h-4 shrink-0"
                    />
                    <span className="text-xs sm:text-sm text-[#E4E4EC] leading-snug">
                      {addOn.label}{' '}
                      <span
                        className={`font-semibold whitespace-nowrap ${
                          isIncluded ? 'text-[#86EFAC]' : 'text-[#F5C518]'
                        }`}
                      >
                        {isIncluded ? 'Included' : `+${formatINR(addOn.price)}`}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* 4. Delivery Speed */}
          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C518] mb-3">
              4. Delivery Speed
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                aria-pressed={!rush}
                onClick={() => setRush(false)}
                className="text-left rounded-xl p-3.5 min-h-[48px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
                style={{
                  background: !rush ? 'rgba(245, 197, 24, 0.12)' : 'rgba(255, 255, 255, 0.02)',
                  border: !rush
                    ? '1px solid rgba(245, 197, 24, 0.55)'
                    : '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                <p className="text-sm font-semibold text-white">Standard Delivery</p>
                <p className="text-xs text-[#A0A0AA]">{estimate.pkg.timeline} · ₹0 extra</p>
              </button>

              <button
                type="button"
                aria-pressed={rush}
                onClick={() => setRush(true)}
                className="text-left rounded-xl p-3.5 min-h-[48px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
                style={{
                  background: rush ? 'rgba(245, 197, 24, 0.12)' : 'rgba(255, 255, 255, 0.02)',
                  border: rush
                    ? '1px solid rgba(245, 197, 24, 0.55)'
                    : '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                <p className="text-sm font-semibold text-white inline-flex items-center gap-1.5">
                  <Zap size={14} className="text-[#F5C518]" aria-hidden="true" />
                  Fast-Track / Priority
                </p>
                <p className="text-xs text-[#A0A0AA]">+20% priority slot on subtotal</p>
              </button>
            </div>
          </fieldset>
        </div>

        {/* Live Breakdown Summary */}
        <div
          className="lg:col-span-5 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-6"
          style={{
            background: 'rgba(11, 12, 16, 0.82)',
            border: '1px solid rgba(245, 197, 24, 0.28)',
          }}
        >
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A0A0AA]">
                Estimated One-Time Investment
              </p>
              <p
                className="font-display font-bold text-white mt-1.5"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)', lineHeight: 1.15 }}
              >
                {formatINR(estimate.estimateLow)} – {formatINR(estimate.estimateHigh)}
              </p>
              <p className="text-xs text-[#A0A0AA] mt-1.5">
                Typical timeline:{' '}
                <span className="text-white font-medium">
                  {rush ? `Priority (${estimate.pkg.timeline} accelerated)` : estimate.pkg.timeline}
                </span>
              </p>
            </div>

            {/* Itemized Rows */}
            <dl className="space-y-2 pt-4 border-t border-white/10 text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#B4B4C0]">Base Package</dt>
                <dd className="font-medium text-white">{formatINR(estimate.pkg.basePrice)}</dd>
              </div>
              {estimate.extraPages > 0 && (
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#B4B4C0]">
                    Extra Pages (+{estimate.extraPages} × {formatINR(EXTRA_PAGE_PRICE)})
                  </dt>
                  <dd className="font-medium text-white">+{formatINR(estimate.extraPagesCost)}</dd>
                </div>
              )}
              {estimate.addonsCost > 0 && (
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#B4B4C0]">
                    Selected Add-ons ({estimate.activeAddons.length})
                  </dt>
                  <dd className="font-medium text-white">+{formatINR(estimate.addonsCost)}</dd>
                </div>
              )}
              {estimate.rushFee > 0 && (
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#F5C518]">Fast-Track Priority Fee (+20%)</dt>
                  <dd className="font-medium text-[#F5C518]">+{formatINR(estimate.rushFee)}</dd>
                </div>
              )}
            </dl>

            {/* Separated Recurring Costs */}
            <div className="pt-4 border-t border-white/10 space-y-1.5 text-xs text-[#A0A0AA]">
              <p className="flex items-center justify-between gap-2">
                <span>Optional Maintenance</span>
                <span className="text-[#E4E4EC] font-medium">
                  {formatINR(estimate.pkg.monthlyMaintenance)} / mo
                </span>
              </p>
              <p className="flex items-center justify-between gap-2">
                <span>Domain &amp; Hosting (client-owned)</span>
                <span className="text-[#E4E4EC] font-medium">
                  {PRICING_TRANSPARENCY.domainHosting}
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href={waMessage}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversionEvent('cost_estimator_submitted', {
                  project_type: estimate.pkg.id,
                  project_label: estimate.pkg.label,
                  pages,
                  rush,
                  add_ons: estimate.activeAddons.map((a) => a.id),
                  estimate_low: estimate.estimateLow,
                  estimate_high: estimate.estimateHigh,
                })
              }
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

      {/* Transparency Box: Recurring Costs, Ownership, Revisions & Milestones */}
      <div
        className="mt-6 rounded-2xl p-5 grid grid-cols-1 md:grid-cols-3 gap-5 text-xs sm:text-sm"
        style={{
          background: 'rgba(11, 12, 16, 0.65)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <div>
          <p className="font-semibold text-white flex items-center gap-1.5 mb-1.5">
            <ShieldCheck size={15} className="text-[#F5C518]" aria-hidden="true" />
            Domain &amp; Hosting (Client-Owned)
          </p>
          <p className="text-[#F5C518] font-medium mb-1">{PRICING_TRANSPARENCY.domainHosting}</p>
          <p className="text-[#A0A0AA] leading-relaxed">{PRICING_TRANSPARENCY.domainHostingNote}</p>
        </div>

        <div>
          <p className="font-semibold text-white mb-1.5">Optional Monthly Maintenance</p>
          <ul className="space-y-1 text-[#C8C8D2]">
            {MAINTENANCE_PLANS.map((plan) => (
              <li key={plan.label} className="flex items-center justify-between gap-2">
                <span>{plan.label}:</span>
                <span className="text-white font-medium whitespace-nowrap">{plan.price}</span>
              </li>
            ))}
          </ul>
          <p className="text-[#8D8D9A] text-xs mt-1.5">{PRICING_TRANSPARENCY.maintenanceNote}</p>
        </div>

        <div>
          <p className="font-semibold text-white mb-1.5">Revisions &amp; Milestones</p>
          <p className="text-[#B4B4C0] leading-relaxed mb-2">{PRICING_TRANSPARENCY.revisions}</p>
          <p className="text-[#B4B4C0] leading-relaxed">{PRICING_TRANSPARENCY.milestones}</p>
        </div>
      </div>
    </div>
  );
}
