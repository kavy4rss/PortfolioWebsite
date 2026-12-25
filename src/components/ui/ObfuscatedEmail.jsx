import { useEffect, useState } from 'react';
import { portfolio } from '../../data/portfolio';

/**
 * Renders the contact email client-side only so basic HTML scrapers
 * cannot harvest a plain-text email address or mailto: link from raw HTML.
 */
export default function ObfuscatedEmail({ className = '', style }) {
  const [address, setAddress] = useState('');

  useEffect(() => {
    const parts = portfolio.profile.email.split('@');
    if (parts.length === 2) {
      setAddress(`${parts[0]}@${parts[1]}`);
    }
  }, []);

  const handleClick = (e) => {
    e.preventDefault();
    const parts = portfolio.profile.email.split('@');
    if (parts.length === 2) {
      window.location.href = `mailto:${parts[0]}@${parts[1]}`;
    }
  };

  if (!address) {
    return (
      <span className={className} style={style}>
        Email via Contact page
      </span>
    );
  }

  return (
    <a
      href="#contact-email"
      onClick={handleClick}
      className={className}
      style={style}
      rel="nofollow"
    >
      {address}
    </a>
  );
}
