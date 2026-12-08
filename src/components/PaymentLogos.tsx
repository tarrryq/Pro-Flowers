import React from 'react';
import { PaymentMethod } from '../types/store';

interface PaymentLogoProps {
  method: PaymentMethod;
  className?: string;
}

export const PaymentLogo: React.FC<PaymentLogoProps> = ({ method, className = 'w-9 h-9' }) => {
  switch (method) {
    case 'Askari Bank':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-label="Askari Bank logo">
          <rect width="40" height="40" rx="8" fill="#0B3B75" />
          <path
            d="M20 7l10 4.5v8.2c0 6.2-4.2 11.4-10 13.3-5.8-1.9-10-7.1-10-13.3v-8.2L20 7z"
            fill="none"
            stroke="#D4B47C"
            strokeWidth="1.6"
          />
          <path
            d="M14.5 25L20 13l5.5 12h-2.4l-1.2-2.8h-3.8L16.9 25h-2.4zm4.3-4.8h2.4L20 17.3l-1.2 2.9z"
            fill="#FBF9F5"
          />
        </svg>
      );

    case 'Meezan Bank':
    case 'Meezan Bank (USD)':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-label="Meezan Bank logo">
          <rect width="40" height="40" rx="8" fill="#115E3C" />
          <circle cx="20" cy="20" r="11" fill="none" stroke="#D4B47C" strokeWidth="1.4" />
          <path d="M23.5 12.2a8.2 8.2 0 1 0 0 15.6 6.8 6.8 0 1 1 0-15.6z" fill="#FBF9F5" />
          <polygon
            points="24,17 25.1,19.4 27.6,19.7 25.8,21.5 26.2,24 24,22.8 21.8,24 22.2,21.5 20.4,19.7 22.9,19.4"
            fill="#D4B47C"
          />
        </svg>
      );

    case 'JazzCash':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-label="JazzCash logo">
          <rect width="40" height="40" rx="8" fill="#9E1B24" />
          <circle cx="20" cy="20" r="12" fill="none" stroke="#F4C44E" strokeWidth="1.4" strokeOpacity="0.85" />
          <path
            d="M22.5 11v11.5c0 3.2-2.1 5.3-5.2 5.3-1.8 0-3.2-.6-4.1-1.7l1.9-2c.5.6 1.2.9 2 .9 1.4 0 2.3-.9 2.3-2.6V11h3.1z"
            fill="#F4C44E"
          />
          <circle cx="26.5" cy="14" r="2.2" fill="#FBF9F5" />
        </svg>
      );

    case 'Easypaisa':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-label="Easypaisa logo">
          <rect width="40" height="40" rx="8" fill="#0B7A43" />
          <path
            d="M11.5 20.5c0-5 4-9 9-9 3.4 0 6.3 1.8 7.8 4.6h-3.6a5.4 5.4 0 0 0-4.2-1.9 5.9 5.9 0 0 0-5.8 5h14.4c.1.4.1.9.1 1.4 0 4.9-3.9 8.9-8.8 8.9-5 0-8.9-4-8.9-9zm3.4 1.2a5.8 5.8 0 0 0 5.6 4.7 5.7 5.7 0 0 0 5.3-3.6h-10.9v-1.1z"
            fill="#FBF9F5"
          />
          <circle cx="28" cy="12" r="2.5" fill="#D4B47C" />
        </svg>
      );

    case 'Credit / Debit Card':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-label="Credit or Debit Card logo">
          <rect width="40" height="40" rx="8" fill="#1E3A5F" />
          <rect x="8" y="12" width="24" height="16" rx="2.5" fill="none" stroke="#FBF9F5" strokeWidth="1.5" />
          <rect x="8" y="16" width="24" height="3.5" fill="#D4B47C" />
          <rect x="12" y="23" width="6" height="2" rx="1" fill="#FBF9F5" />
        </svg>
      );

    case 'Raast':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-label="Raast instant payment logo">
          <rect width="40" height="40" rx="8" fill="#0E4D45" />
          <path d="M12 24l6-12h4l-3.5 7H28l-8 11 2-6H12z" fill="#D4B47C" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 40 40" className={className} aria-label="Cash on Delivery logo">
          <rect width="40" height="40" rx="8" fill="#162D4C" />
          <rect x="9" y="13" width="22" height="14" rx="2" fill="none" stroke="#D4B47C" strokeWidth="1.6" />
          <circle cx="20" cy="20" r="3" fill="#D4B47C" />
        </svg>
      );
  }
};
