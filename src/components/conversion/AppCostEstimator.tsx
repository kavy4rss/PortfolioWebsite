import { useState, useMemo } from 'react';
import { Smartphone, MessageCircle, ArrowRight, Zap, ShieldCheck } from 'lucide-react';
import { portfolio } from '../../data/portfolio';
import { trackConversionEvent } from '../../lib/analytics';
import {
  APP_TYPES,
  APP_PLATFORMS,
  APP_ADDONS,
  APP_RECURRING_COSTS,
  APP_TERMS,
  calculateAppEstimate,
  formatAppINR,
  type AppTypeId,
  type AppPlatformId,
} from '../../data/appDevHub';

export default function AppCostEstimator() {
  const [selectedType, setSelectedType] = useState<AppTypeId>('business');
  const [selectedPlatform, setSelectedPlatform] = useState<AppPlatformId>('both');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(['otp_auth', 'push']);
  const [rush, setRush] = useState<boolean>(false);

  const handleSelectType = (typeId: AppTypeId) => {
    setSelectedType(typeId);
    if (typeId === 'ecommerce' || typeId === 'ondemand') {
      setSelectedAddOns((prev) => prev.filter((id) => id !== 'payments'));
    }
  };

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(
    () => calculateAppEstimate(selectedType, selectedPlatform, selectedAddOns, rush),
    [selectedType, selectedPlatform, selectedAddOns, rush]
  );

  const waMessage = useMemo(() => {
    const addonLabels =
      estimate.activeAddons.length > 0
        ? estimate.activeAddons.map((a) => `${a.label} (${formatAppINR(a.price)})`).join(', ')
        : 'None';
    const lines = [
      `Hi Kavya, I used the Mobile App Cost Estimator on your Kanpur & UP page. Can we finalize scope?`,
      `App Type: ${estimate.pkg.label}`,
      `Platform: ${estimate.platform.label}`,
      `Add-ons: ${addonLabels}`,
      `Delivery Speed: ${rush ? 'Fast-Track (+20%)' : 'Standard'}`,
      `Estimated One-Time Range: ${formatAppINR(estimate.low)} – ${formatAppINR(estimate.high)}`,
      `Optional AMC: ${formatAppINR(estimate.pkg.monthlyAMC)}/month`,
    ];
    return `https://wa.me/918467078545?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [estimate, rush]);

  return (
    <div
      id="app-estimator"
      className="rounded-3xl p-5 sm:p-8 scroll-mt-28"
      style={{
        background: 'rgba(20, 22, 31, 0.85)',
        border: '1px solid rgba(255, 255, 255, 0.09)',
      }}
    >
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <span className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#F5C518]/15 text-[#F5C518] shrink-0">
          <Smartphone size={18} aria-hidden="true" />
        </span>
        <div>
          <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
            60-Second Mobile App Cost Estimator (INR)
          </h3>
          <p className="text-sm text-[#A0A0AA]">
            Separate one-time development fee from client-owned Play/App Store and cloud costs.
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Controls */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. App Type */}
          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C518] mb-3">
              1. Choose App Type
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {APP_TYPES.map((type) => {
                const active = selectedType === type.id;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => handleSelectType(type.id)}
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
                      <p className="font-semibold text-sm text-white leading-snug">{type.label}</p>
                      <span className="text-xs font-semibold text-[#F5C518] whitespace-nowrap">
                        {formatAppINR(type.basePrice)}
                      </span>
                    </div>
                    <p className="text-xs text-[#A0A0AA] mt-1">
                      Base Android · {type.timeline}
                    </p>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 2. Platform */}
          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C518] mb-3">
              2. Target Platform
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {APP_PLATFORMS.map((platform) => {
                const active = selectedPlatform === platform.id;
                return (
                  <button
                    key={platform.id}
                    type="button"
                    onClick={() => setSelectedPlatform(platform.id)}
                    aria-pressed={active}
                    className="text-left rounded-xl p-3.5 min-h-[48px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
                    style={{
                      background: active ? 'rgba(245, 197, 24, 0.12)' : 'rgba(255, 255, 255, 0.02)',
                      border: active
                        ? '1px solid rgba(245, 197, 24, 0.55)'
                        : '1px solid rgba(255, 255, 255, 0.08)',
                    }}
                  >
                    <p className="text-sm font-semibold text-white">{platform.label}</p>
                    <p className="text-xs text-[#A0A0AA] mt-0.5">{platform.note}</p>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 3. Optional Add-Ons */}
          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C518] mb-3">
              3. Features &amp; Add-Ons
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {APP_ADDONS.map((addOn) => {
                const isIncluded = Boolean(
                  addOn.includedIn && addOn.includedIn.includes(selectedType)
                );
                const checked = !isIncluded && selectedAddOns.includes(addOn.id);
                return (
                  <label
                    key={addOn.id}
                    className={`flex items-start gap-3 rounded-xl p-3 min-h-[48px] transition-colors ${
                      isIncluded ? 'cursor-default opacity-85' : 'cursor-pointer'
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
                        {isIncluded ? 'Included' : `+${formatAppINR(addOn.price)}`}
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
                <p className="text-sm font-semibold text-white">Standard Schedule</p>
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
                  Fast-Track Priority
                </p>
                <p className="text-xs text-[#A0A0AA]">+20% priority slot on subtotal</p>
              </button>
            </div>
          </fieldset>
        </div>

        {/* Summary */}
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
                Estimated One-Time Build
              </p>
              <p
                className="font-display font-bold text-white mt-1.5"
                style={{ fontSize: 'clamp(1.7rem, 3.1vw, 2.3rem)', lineHeight: 1.15 }}
              >
                {formatAppINR(estimate.low)} – {formatAppINR(estimate.high)}
              </p>
              <p className="text-xs text-[#A0A0AA] mt-1.5">
                Typical timeline:{' '}
                <span className="text-white font-medium">
                  {rush ? `Priority (${estimate.pkg.timeline} accelerated)` : estimate.pkg.timeline}
                </span>
              </p>
            </div>

            <dl className="space-y-2 pt-4 border-t border-white/10 text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#B4B4C0]">
                  Base ({estimate.platform.id === 'both' ? 'Android + iOS 1.25x' : 'Android 1.0x'})
                </dt>
                <dd className="font-medium text-white">{formatAppINR(estimate.platformBase)}</dd>
              </div>
              {estimate.addonsCost > 0 && (
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#B4B4C0]">
                    Add-ons ({estimate.activeAddons.length})
                  </dt>
                  <dd className="font-medium text-white">+{formatAppINR(estimate.addonsCost)}</dd>
                </div>
              )}
              {estimate.rushFee > 0 && (
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#F5C518]">Fast-Track Priority (+20%)</dt>
                  <dd className="font-medium text-[#F5C518]">+{formatAppINR(estimate.rushFee)}</dd>
                </div>
              )}
            </dl>

            <div className="pt-4 border-t border-white/10 space-y-1.5 text-xs text-[#A0A0AA]">
              <p className="flex items-center justify-between gap-2">
                <span>Optional Maintenance / AMC</span>
                <span className="text-[#E4E4EC] font-medium">
                  {formatAppINR(estimate.pkg.monthlyAMC)} / mo
                </span>
              </p>
              <p className="flex items-center justify-between gap-2">
                <span>Google Play Store Account</span>
                <span className="text-[#E4E4EC] font-medium">~₹2,100 one-time</span>
              </p>
              {estimate.platform.id === 'both' && (
                <p className="flex items-center justify-between gap-2">
                  <span>Apple Developer Program</span>
                  <span className="text-[#E4E4EC] font-medium">~₹8,300 / yr</span>
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href={waMessage}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversionEvent('app_cost_estimator_submitted', {
                  app_type: estimate.pkg.id,
                  platform: estimate.platform.id,
                  rush,
                  add_ons: estimate.activeAddons.map((a) => a.id),
                  estimate_low: estimate.low,
                  estimate_high: estimate.high,
                })
              }
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-[#0B0C10] bg-[#F5C518] hover:bg-[#ffcf2d] transition-colors min-h-[48px]"
            >
              <MessageCircle size={17} aria-hidden="true" />
              Send App Estimate on WhatsApp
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

      {/* Store, Cloud & Milestone Transparency */}
      <div
        className="mt-6 rounded-2xl p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 text-xs sm:text-sm"
        style={{
          background: 'rgba(11, 12, 16, 0.65)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <div className="lg:col-span-8">
          <p className="font-semibold text-white flex items-center gap-1.5 mb-2.5">
            <ShieldCheck size={15} className="text-[#F5C518]" aria-hidden="true" />
            Separate Store, Cloud &amp; Maintenance Costs (Client-Owned)
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[#C8C8D2]">
            {APP_RECURRING_COSTS.map((item) => (
              <li key={item.label}>
                <strong className="text-white">{item.label}:</strong>{' '}
                <span className="text-[#F5C518] font-medium">{item.cost}</span>
                <p className="text-[11px] text-[#8D8D9A] mt-0.5">{item.note}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-4 lg:pt-0 lg:pl-5 space-y-2">
          <p className="font-semibold text-white">Revisions &amp; Milestones</p>
          <p className="text-[#B4B4C0] leading-relaxed">{APP_TERMS.revisions}</p>
          <p className="text-[#B4B4C0] leading-relaxed">{APP_TERMS.milestones}</p>
          <p className="text-[#8D8D9A] text-xs">{APP_TERMS.ownership}</p>
        </div>
      </div>
    </div>
  );
}
