import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { trackConversionEvent } from '../../lib/analytics';

export default function StickyWhatsAppCta({
  label = 'Get Free Kanpur Quote on WhatsApp',
  message = 'Hi Kavya, I need a website quote for my business in Kanpur.',
}: {
  label?: string;
  message?: string;
}) {
  const [hideNearFooter, setHideNearFooter] = useState(false);
  const href = `https://wa.me/918467078545?text=${encodeURIComponent(message)}`;

  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHideNearFooter(entry.isIntersecting);
      },
      { rootMargin: '0px 0px 40px 0px', threshold: 0.01 }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-30 pointer-events-none transition-all duration-200 ${
        hideNearFooter ? 'opacity-0 translate-y-4 pointer-events-none' : 'opacity-100 translate-y-0'
      }`}
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      aria-hidden={hideNearFooter}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={hideNearFooter ? -1 : 0}
        onClick={() => trackConversionEvent('sticky_whatsapp_clicked', { label })}
        className="pointer-events-auto w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-full font-semibold text-sm text-[#0B0C10] bg-[#F5C518] hover:bg-[#ffcf2d] shadow-[0_12px_36px_rgba(0,0,0,0.55)] transition-transform hover:-translate-y-0.5 min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0C10]"
      >
        <MessageCircle size={18} aria-hidden="true" />
        <span>{label}</span>
      </a>
    </div>
  );
}
