import { useState, type FormEvent } from 'react';
import { MessageCircle, CheckCircle2 } from 'lucide-react';
import { trackConversionEvent } from '../../lib/analytics';

const BUSINESS_TYPES = [
  'Local Shop / Retail Store',
  'Coaching Institute / School',
  'Clinic / Healthcare Practice',
  'Restaurant / Cloud Kitchen',
  'CA / Legal / Service Business',
  'Travel / Transport Operator',
  'E-Commerce / D2C Brand',
  'Startup / Custom SaaS',
];

export default function QuickLeadForm({
  heading = 'Request a Free Kanpur Quote',
  contextLabel = 'Kanpur Web Development',
}: {
  heading?: string;
  contextLabel?: string;
}) {
  const [name, setName] = useState('');
  const [businessType, setBusinessType] = useState(BUSINESS_TYPES[0]);
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [sentUrl, setSentUrl] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.replace(/[^\d+]/g, '');

    if (cleanName.length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }

    setError('');
    const message = [
      `Hi Kavya, I'm interested in ${contextLabel}.`,
      `Name: ${cleanName}`,
      `Business Type: ${businessType}`,
      `Phone / WhatsApp: ${cleanPhone}`,
    ].join('\n');

    const url = `https://wa.me/918467078545?text=${encodeURIComponent(message)}`;
    setSentUrl(url);
    trackConversionEvent('quick_lead_whatsapp_clicked', {
      business_type: businessType,
      context_label: contextLabel,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="rounded-3xl p-6 sm:p-8"
      style={{
        background: 'rgba(20, 22, 31, 0.85)',
        border: '1px solid rgba(255, 255, 255, 0.09)',
      }}
    >
      <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-2">
        {heading}
      </h3>
      <p className="text-sm text-[#A0A0AA] mb-6">
        Only 3 details needed. Opens a ready-to-send WhatsApp message directly with Kavya Agrawal.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label htmlFor="qlf-name" className="block text-xs font-medium text-[#D4D4DC] mb-1.5">
            Your Name
          </label>
          <input
            id="qlf-name"
            type="text"
            required
            autoComplete="name"
            placeholder="e.g., Rohit Sharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl px-4 py-3 text-base text-white placeholder:text-[#6B6B7A] bg-[#0B0C10] border border-white/15 focus:border-[#F5C518] focus:outline-none min-h-[48px]"
          />
        </div>

        <div>
          <label htmlFor="qlf-business" className="block text-xs font-medium text-[#D4D4DC] mb-1.5">
            Business Type
          </label>
          <select
            id="qlf-business"
            value={businessType}
            onChange={(e) => setBusinessType(e.target.value)}
            className="w-full rounded-xl px-4 py-3 text-base text-white bg-[#0B0C10] border border-white/15 focus:border-[#F5C518] focus:outline-none min-h-[48px]"
          >
            {BUSINESS_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="qlf-phone" className="block text-xs font-medium text-[#D4D4DC] mb-1.5">
            Phone / WhatsApp Number
          </label>
          <input
            id="qlf-phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-xl px-4 py-3 text-base text-white placeholder:text-[#6B6B7A] bg-[#0B0C10] border border-white/15 focus:border-[#F5C518] focus:outline-none min-h-[48px]"
          />
        </div>

        {error && (
          <p role="alert" className="text-xs font-medium text-[#FCA5A5]">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-[#0B0C10] bg-[#F5C518] hover:bg-[#ffcf2d] transition-colors min-h-[48px]"
        >
          <MessageCircle size={18} aria-hidden="true" />
          Get Free Kanpur Quote on WhatsApp
        </button>

        {sentUrl && (
          <p className="flex items-center gap-2 text-xs text-[#86EFAC]">
            <CheckCircle2 size={14} className="shrink-0" aria-hidden="true" />
            <span>
              WhatsApp draft ready.{' '}
              <a
                href={sentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white"
              >
                Tap here if it did not open.
              </a>
            </span>
          </p>
        )}
      </form>
    </div>
  );
}
