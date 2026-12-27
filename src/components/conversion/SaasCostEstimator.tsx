import { useState, useMemo } from 'react';
import { Layers, MessageCircle, ArrowRight, Zap, ShieldCheck } from 'lucide-react';
import { portfolio } from '../../data/portfolio';
import { trackConversionEvent } from '../../lib/analytics';
import {
  SOFTWARE_TYPES,
  SAAS_TEAM_SCALES,
  SAAS_ADDONS,
  SAAS_RECURRING_COSTS,
  SAAS_TERMS,
  calculateSaasEstimate,
  formatSaasINR,
  type SoftwareTypeId,
  type TeamScaleId,
} from '../../data/saasHub';

export default function SaasCostEstimator() {
  const [selectedType, setSelectedType] = useState<SoftwareTypeId>('erp_module');
  const [selectedScale, setSelectedScale] = useState<TeamScaleId>('single');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(['tally_migration', 'analytics_bi']);
  const [rush, setRush] = useState<boolean>(false);

  const handleSelectType = (typeId: SoftwareTypeId) => {
    setSelectedType(typeId);
    if (typeId === 'b2b_saas') {
      setSelectedScale('tenant');
      setSelectedAddOns((prev) => prev.filter((id) => id !== 'billing_gst'));
    } else if (typeId === 'erp_module' || typeId === 'enterprise') {
      setSelectedAddOns((prev) => prev.filter((id) => id !== 'rbac_audit'));
    }
  };

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(
    () => calculateSaasEstimate(selectedType, selectedScale, selectedAddOns, rush),
    [selectedType, selectedScale, selectedAddOns, rush]
  );

  const waMessage = useMemo(() => {
    const addonLabels =
      estimate.activeAddons.length > 0
        ? estimate.activeAddons.map((a) => `${a.label} (${formatSaasINR(a.price)})`).join(', ')
        : 'None';
    const scaleLabel = estimate.isMultiTenantIncluded
      ? 'Multi-Tenant SaaS (Included in base)'
      : estimate.scale.label;
    const lines = [
      `Hi Kavya, I used the Custom Software & SaaS Cost Estimator on your Kanpur & UP page. Can we finalize scope?`,
      `Software Type: ${estimate.pkg.label}`,
      `Scale: ${scaleLabel}`,
      `Add-ons: ${addonLabels}`,
      `Delivery Speed: ${rush ? 'Priority Fast-Track (+20%)' : 'Standard'}`,
      `Estimated One-Time Range: ${formatSaasINR(estimate.low)} – ${formatSaasINR(estimate.high)}`,
      `Optional AMC: ${formatSaasINR(estimate.pkg.monthlyAMC)}/month`,
    ];
    return `https://wa.me/918467078545?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [estimate, rush]);

  return (
    <div
      id="saas-estimator"
      className="rounded-3xl p-5 sm:p-8 scroll-mt-28"
      style={{
        background: 'rgba(20, 22, 31, 0.85)',
        border: '1px solid rgba(255, 255, 255, 0.09)',
      }}
    >
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <span className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#F5C518]/15 text-[#F5C518] shrink-0">
          <Layers size={18} aria-hidden="true" />
        </span>
        <div>
          <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
            60-Second Software &amp; SaaS Cost Estimator (INR)
          </h3>
          <p className="text-sm text-[#A0A0AA]">
            Zero per-user licensing fees. Separate one-time build from client-owned cloud bills.
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Controls */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Software Type */}
          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C518] mb-3">
              1. Choose Software / SaaS Type
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SOFTWARE_TYPES.map((type) => {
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
                        {formatSaasINR(type.basePrice)}
                      </span>
                    </div>
                    <p className="text-xs text-[#A0A0AA] mt-1">
                      Base · {type.timeline}
                    </p>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 2. Team / Branch Scale */}
          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C518] mb-3">
              2. Team &amp; Tenant Scale
            </legend>
            {selectedType === 'b2b_saas' ? (
              <div
                className="rounded-xl p-3.5 text-sm text-[#86EFAC]"
                style={{
                  background: 'rgba(34, 197, 94, 0.08)',
                  border: '1px solid rgba(34, 197, 94, 0.35)',
                }}
              >
                Multi-tenant isolation is included in the B2B SaaS MVP base price (no extra multiplier charged).
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {SAAS_TEAM_SCALES.map((scale) => {
                  const active = selectedScale === scale.id;
                  return (
                    <button
                      key={scale.id}
                      type="button"
                      onClick={() => setSelectedScale(scale.id)}
                      aria-pressed={active}
                      className="text-left rounded-xl p-3 min-h-[52px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
                      style={{
                        background: active ? 'rgba(245, 197, 24, 0.12)' : 'rgba(255, 255, 255, 0.02)',
                        border: active
                          ? '1px solid rgba(245, 197, 24, 0.55)'
                          : '1px solid rgba(255, 255, 255, 0.08)',
                      }}
                    >
                      <p className="text-xs sm:text-sm font-semibold text-white leading-snug">
                        {scale.label}
                      </p>
                      <p className="text-[11px] text-[#A0A0AA] mt-1">{scale.note}</p>
                    </button>
                  );
                })}
              </div>
            )}
          </fieldset>

          {/* 3. Optional Modules & Add-Ons */}
          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C518] mb-3">
              3. Optional Modules &amp; Integrations
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SAAS_ADDONS.map((addOn) => {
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
                        {isIncluded ? 'Included' : `+${formatSaasINR(addOn.price)}`}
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
                  Priority Fast-Track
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
                {formatSaasINR(estimate.low)} – {formatSaasINR(estimate.high)}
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
                  Base{' '}
                  {estimate.isMultiTenantIncluded
                    ? '(Multi-tenant incl.)'
                    : `(${estimate.effectiveScaleMultiplier}x scale)`}
                </dt>
                <dd className="font-medium text-white">{formatSaasINR(estimate.scaledBase)}</dd>
              </div>
              {estimate.addonsCost > 0 && (
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#B4B4C0]">
                    Add-ons ({estimate.activeAddons.length})
                  </dt>
                  <dd className="font-medium text-white">+{formatSaasINR(estimate.addonsCost)}</dd>
                </div>
              )}
              {estimate.rushFee > 0 && (
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#F5C518]">Priority Fast-Track (+20%)</dt>
                  <dd className="font-medium text-[#F5C518]">+{formatSaasINR(estimate.rushFee)}</dd>
                </div>
              )}
            </dl>

            <div className="pt-4 border-t border-white/10 space-y-1.5 text-xs text-[#A0A0AA]">
              <p className="flex items-center justify-between gap-2">
                <span>Optional Retainer / AMC</span>
                <span className="text-[#E4E4EC] font-medium">
                  {formatSaasINR(estimate.pkg.monthlyAMC)} / mo
                </span>
              </p>
              <p className="flex items-center justify-between gap-2">
                <span>Cloud Hosting &amp; DB (client-owned)</span>
                <span className="text-[#E4E4EC] font-medium">₹1,500 – ₹15,000+ / mo</span>
              </p>
              <p className="flex items-center justify-between gap-2">
                <span>Per-User Licensing Fees</span>
                <span className="text-[#86EFAC] font-semibold">₹0 (Unlimited)</span>
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href={waMessage}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversionEvent('saas_cost_estimator_submitted', {
                  software_type: estimate.pkg.id,
                  scale: estimate.isMultiTenantIncluded ? 'tenant_included' : estimate.scale.id,
                  rush,
                  add_ons: estimate.activeAddons.map((a) => a.id),
                  estimate_low: estimate.low,
                  estimate_high: estimate.high,
                })
              }
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-[#0B0C10] bg-[#F5C518] hover:bg-[#ffcf2d] transition-colors min-h-[48px]"
            >
              <MessageCircle size={17} aria-hidden="true" />
              Send Software Estimate on WhatsApp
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

      {/* Recurring Costs & IP Ownership Transparency */}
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
            Separate Cloud, Domain &amp; AMC Costs (Client-Owned)
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[#C8C8D2]">
            {SAAS_RECURRING_COSTS.map((item) => (
              <li key={item.label}>
                <strong className="text-white">{item.label}:</strong>{' '}
                <span className="text-[#F5C518] font-medium">{item.cost}</span>
                <p className="text-[11px] text-[#8D8D9A] mt-0.5">{item.note}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-4 lg:pt-0 lg:pl-5 space-y-2">
          <p className="font-semibold text-white">IP Ownership &amp; Milestones</p>
          <p className="text-[#B4B4C0] leading-relaxed">{SAAS_TERMS.ownership}</p>
          <p className="text-[#B4B4C0] leading-relaxed">{SAAS_TERMS.milestones}</p>
          <p className="text-[#8D8D9A] text-xs">{SAAS_TERMS.revisions}</p>
        </div>
      </div>
    </div>
  );
}
