import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { CopyableTemplateConfig } from './types';

export default function CopyableTemplate({
  title,
  subtitle,
  tabs,
}: CopyableTemplateConfig) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? '');
  const [copied, setCopied] = useState(false);

  const active = tabs.find((t) => t.id === activeId) ?? tabs[0];

  const handleCopy = async () => {
    if (!active) return;
    try {
      await navigator.clipboard.writeText(active.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      aria-label={title}
      className="rounded-3xl p-5 sm:p-7 border border-[#F5C518]/25 bg-[#14161F]/85"
    >
      <div className="mb-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5C518] mb-1">
          Copyable Template
        </p>
        <h3 className="font-display font-bold text-lg sm:text-xl text-white">
          {title}
        </h3>
        {subtitle && <p className="text-sm text-[#A0A0AA] mt-1">{subtitle}</p>}
      </div>

      {tabs.length > 1 && (
        <div
          className="flex flex-wrap gap-2 mb-4"
          role="tablist"
          aria-label="Template options"
        >
          {tabs.map((tab) => {
            const isActive = tab.id === active?.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveId(tab.id);
                  setCopied(false);
                }}
                className={`px-4 py-2 min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${
                  isActive
                    ? 'bg-[#F5C518] text-black border-[#F5C518]'
                    : 'bg-white/[0.04] text-[#D4D4DC] border-white/15 hover:border-white/30'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      {active && (
        <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0B0C10]">
          <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-white/[0.08] bg-white/[0.03]">
            <span className="text-xs font-medium text-[#A0A0AA]">
              {active.label}
              {active.language ? ` · ${active.language}` : ''}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-semibold text-black bg-[#F5C518] hover:bg-[#FFE57F] transition-colors"
            >
              {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <pre className="p-4 text-xs sm:text-[13px] leading-relaxed text-[#E5E5EA] overflow-x-auto whitespace-pre-wrap font-mono">
            <code>{active.content}</code>
          </pre>
        </div>
      )}
    </section>
  );
}
