import { useState, useMemo } from 'react';
import { Palette, MessageCircle, ArrowRight, Minus, Plus, Zap, ShieldCheck } from 'lucide-react';
import { portfolio } from '../../data/portfolio';
import { trackConversionEvent } from '../../lib/analytics';
import {
  DESIGN_PACKAGES,
  DESIGN_ADDONS,
  EXTRA_ITEM_PRICE,
  DESIGN_TERMS,
  DESIGN_RECURRING_PLANS,
  calculateDesignEstimate,
  formatDesignINR,
  type DesignPackageId,
} from '../../data/designHub';

export default function DesignCostEstimator() {
  const [selectedPackage, setSelectedPackage] = useState<DesignPackageId>('social_pack');
  const [items, setItems] = useState<number>(5);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(['bilingual']);
  const [rush, setRush] = useState<boolean>(false);

  const handleSelectPackage = (pkgId: DesignPackageId) => {
    const pkg = DESIGN_PACKAGES.find((p) => p.id === pkgId);
    setSelectedPackage(pkgId);
    if (pkg) setItems(pkg.includedItems);
  };

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(
    () => calculateDesignEstimate(selectedPackage, items, selectedAddOns, rush),
    [selectedPackage, items, selectedAddOns, rush]
  );

  const waMessage = useMemo(() => {
    const addonLabels =
      estimate.activeAddons.length > 0
        ? estimate.activeAddons.map((a) => `${a.label} (${formatDesignINR(a.price)})`).join(', ')
        : 'None';
    const lines = [
      `Hi Kavya, I used the Graphic & AI Design Cost Estimator on your Kanpur & UP page. Can we finalize scope?`,
      `Package: ${estimate.pkg.label} (${items} ${estimate.pkg.itemUnit}${items === 1 ? '' : 's'})`,
      `Add-ons: ${addonLabels}`,
      `Delivery Speed: ${rush ? 'Express 24–48h Priority (+25%)' : 'Standard'}`,
      `Estimated Range: ${formatDesignINR(estimate.low)} – ${formatDesignINR(estimate.high)}`,
      `Optional Retainer: ${formatDesignINR(estimate.pkg.monthlyOption)}/month`,
    ];
    return `https://wa.me/918467078545?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [estimate, items, rush]);

  return (
    <div
      id="design-estimator"
      className="rounded-3xl p-5 sm:p-8 scroll-mt-28"
      style={{
        background: 'rgba(20, 22, 31, 0.85)',
        border: '1px solid rgba(255, 255, 255, 0.09)',
      }}
    >
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <span className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#F5C518]/15 text-[#F5C518] shrink-0">
          <Palette size={18} aria-hidden="true" />
        </span>
        <div>
          <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
            60-Second AI &amp; Graphic Design Cost Estimator (INR)
          </h3>
          <p className="text-sm text-[#A0A0AA]">
            Instant rough range for logos, posters, social packs, catalogs &amp; AI campaigns.
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Controls */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Package */}
          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C518] mb-3">
              1. Select Design Package
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {DESIGN_PACKAGES.map((pkg) => {
                const active = selectedPackage === pkg.id;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => handleSelectPackage(pkg.id)}
                    aria-pressed={active}
                    className="text-left rounded-2xl p-3.5 min-h-[52px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
                    style={{
                      background: active ? 'rgba(245, 197, 24, 0.12)' : 'rgba(255, 255, 255, 0.03)',
                      border: active
                        ? '1px solid rgba(245, 197, 24, 0.55)'
                        : '1px solid rgba(255, 255, 255, 0.08)',
                    }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold text-sm text-white leading-snug">{pkg.label}</p>
                      <span className="text-xs font-semibold text-[#F5C518] whitespace-nowrap">
                        {formatDesignINR(pkg.basePrice)}
                      </span>
                    </div>
                    <p className="text-xs text-[#A0A0AA] mt-1">
                      Includes {pkg.includedItems} {pkg.itemUnit}{pkg.includedItems === 1 ? '' : 's'} · {pkg.timeline}
                    </p>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 2. Quantity stepper / slider */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <label
                htmlFor="design-items"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C518]"
              >
                2. Total Assets / Pages Needed
              </label>
              <span className="text-xs text-[#B4B4C0]">
                {estimate.extraItems > 0
                  ? `+${estimate.extraItems} extra × ${formatDesignINR(EXTRA_ITEM_PRICE)}`
                  : `Included in base (${estimate.pkg.includedItems})`}
              </span>
            </div>

            <div className="flex items-center gap-3 rounded-2xl p-3 bg-[#0B0C10]/80 border border-white/10">
              <button
                type="button"
                aria-label="Decrease asset count"
                onClick={() => setItems((n) => Math.max(1, n - 1))}
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/5 hover:bg-white/10 text-white shrink-0 transition-colors"
              >
                <Minus size={16} aria-hidden="true" />
              </button>

              <input
                id="design-items"
                type="range"
                min={1}
                max={30}
                value={items}
                onChange={(e) => setItems(Number(e.target.value))}
                className="flex-1 accent-[#F5C518] h-2 cursor-pointer"
              />

              <button
                type="button"
                aria-label="Increase asset count"
                onClick={() => setItems((n) => Math.min(30, n + 1))}
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/5 hover:bg-white/10 text-white shrink-0 transition-colors"
              >
                <Plus size={16} aria-hidden="true" />
              </button>

              <span className="min-w-[56px] text-center font-display font-bold text-base text-white">
                {items}
              </span>
            </div>
          </div>

          {/* 3. Add-Ons */}
          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C518] mb-3">
              3. Optional Add-Ons
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {DESIGN_ADDONS.map((addOn) => {
                const checked = selectedAddOns.includes(addOn.id);
                return (
                  <label
                    key={addOn.id}
                    className="flex items-start gap-3 rounded-xl p-3 cursor-pointer min-h-[48px] transition-colors"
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
                      className="mt-0.5 accent-[#F5C518] w-4 h-4 shrink-0"
                    />
                    <span className="text-xs sm:text-sm text-[#E4E4EC] leading-snug">
                      {addOn.label}{' '}
                      <span className="font-semibold text-[#F5C518] whitespace-nowrap">
                        +{formatDesignINR(addOn.price)}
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
                  Express 24–48h Priority
                </p>
                <p className="text-xs text-[#A0A0AA]">+25% priority slot on subtotal</p>
              </button>
            </div>
          </fieldset>
        </div>

        {/* Live Summary */}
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
                style={{ fontSize: 'clamp(1.7rem, 3.1vw, 2.3rem)', lineHeight: 1.15 }}
              >
                {formatDesignINR(estimate.low)} – {formatDesignINR(estimate.high)}
              </p>
              <p className="text-xs text-[#A0A0AA] mt-1.5">
                Typical turnaround:{' '}
                <span className="text-white font-medium">
                  {rush ? 'Express 24–48h Priority' : estimate.pkg.timeline}
                </span>
              </p>
            </div>

            <dl className="space-y-2 pt-4 border-t border-white/10 text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#B4B4C0]">Base Package</dt>
                <dd className="font-medium text-white">{formatDesignINR(estimate.pkg.basePrice)}</dd>
              </div>
              {estimate.extraItems > 0 && (
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#B4B4C0]">
                    Extra Assets (+{estimate.extraItems} × {formatDesignINR(EXTRA_ITEM_PRICE)})
                  </dt>
                  <dd className="font-medium text-white">
                    +{formatDesignINR(estimate.extraItemsCost)}
                  </dd>
                </div>
              )}
              {estimate.addonsCost > 0 && (
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#B4B4C0]">Add-ons ({estimate.activeAddons.length})</dt>
                  <dd className="font-medium text-white">+{formatDesignINR(estimate.addonsCost)}</dd>
                </div>
              )}
              {estimate.rushFee > 0 && (
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#F5C518]">Express Priority (+25%)</dt>
                  <dd className="font-medium text-[#F5C518]">+{formatDesignINR(estimate.rushFee)}</dd>
                </div>
              )}
            </dl>

            <div className="pt-4 border-t border-white/10 space-y-1.5 text-xs text-[#A0A0AA]">
              <p className="flex items-center justify-between gap-2">
                <span>Optional Monthly Retainer</span>
                <span className="text-[#E4E4EC] font-medium">
                  {formatDesignINR(estimate.pkg.monthlyOption)} / mo
                </span>
              </p>
              <p className="flex items-center justify-between gap-2">
                <span>Physical Printing Cost</span>
                <span className="text-[#E4E4EC] font-medium">Separate (300 DPI ready)</span>
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href={waMessage}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversionEvent('design_cost_estimator_submitted', {
                  package_id: estimate.pkg.id,
                  items,
                  rush,
                  add_ons: estimate.activeAddons.map((a) => a.id),
                  estimate_low: estimate.low,
                  estimate_high: estimate.high,
                })
              }
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-[#0B0C10] bg-[#F5C518] hover:bg-[#ffcf2d] transition-colors min-h-[48px]"
            >
              <MessageCircle size={17} aria-hidden="true" />
              Send Design Estimate on WhatsApp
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

      {/* Transparency & Terms Box */}
      <div
        className="mt-6 rounded-2xl p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 text-xs sm:text-sm"
        style={{
          background: 'rgba(11, 12, 16, 0.65)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <div className="lg:col-span-7">
          <p className="font-semibold text-white flex items-center gap-1.5 mb-2.5">
            <ShieldCheck size={15} className="text-[#F5C518]" aria-hidden="true" />
            Revisions, Source Files &amp; Payment Terms
          </p>
          <ul className="space-y-1.5 text-[#C8C8D2] list-disc pl-4">
            {DESIGN_TERMS.map((term) => (
              <li key={term} className="leading-relaxed">
                {term}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-white/10 pt-4 lg:pt-0 lg:pl-5 space-y-2">
          <p className="font-semibold text-white">Optional Monthly Retainers</p>
          <ul className="space-y-1.5 text-[#C8C8D2]">
            {DESIGN_RECURRING_PLANS.map((plan) => (
              <li key={plan.label} className="flex items-center justify-between gap-2">
                <span>{plan.label}</span>
                <span className="text-[#F5C518] font-medium whitespace-nowrap">{plan.price}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
