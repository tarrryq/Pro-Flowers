import React, { useId } from 'react';

interface PakFlowersLogoProps {
  size?: 'nav' | 'hero' | 'footer';
  theme?: 'light' | 'dark';
  className?: string;
}

export const PakFlowersLogo: React.FC<PakFlowersLogoProps> = ({
  size = 'nav',
  theme = 'light',
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const goldGradId = `pf-gold-${uid}`;
  const petalOuterId = `pf-outer-${uid}`;
  const petalMidId = `pf-mid-${uid}`;
  const petalHeartId = `pf-heart-${uid}`;
  const leafGradId = `pf-leaf-${uid}`;

  const iconSizeClass =
    size === 'hero'
      ? 'w-12 h-12 sm:w-14 sm:h-14'
      : size === 'footer'
        ? 'w-11 h-11 sm:w-12 sm:h-12'
        : 'w-9 h-9 sm:w-10 sm:h-10';

  const titleClass =
    size === 'hero'
      ? 'font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-none'
      : size === 'footer'
        ? 'font-display text-3xl sm:text-4xl font-bold tracking-tight leading-none'
        : 'font-display text-2xl sm:text-3xl font-bold tracking-tight leading-none';

  const textGradientClass =
    theme === 'dark'
      ? 'bg-gradient-to-r from-[#F7A8BE] via-[#F2C96B] to-[#86E0B0] bg-clip-text text-transparent'
      : 'bg-gradient-to-r from-[#9E1B42] via-[#B86E16] to-[#125B3D] bg-clip-text text-transparent';

  const sealFill = theme === 'dark' ? '#142945' : '#F6F1E7';

  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`${iconSizeClass} shrink-0`}
      >
        <defs>
          <linearGradient id={goldGradId} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E6C88A" />
            <stop offset="50%" stopColor="#B08D57" />
            <stop offset="100%" stopColor="#8A6B3E" />
          </linearGradient>
          <linearGradient id={petalOuterId} x1="16" y1="14" x2="48" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B8234C" />
            <stop offset="100%" stopColor="#75102E" />
          </linearGradient>
          <linearGradient id={petalMidId} x1="18" y1="18" x2="46" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E04B72" />
            <stop offset="100%" stopColor="#9E1B42" />
          </linearGradient>
          <linearGradient id={petalHeartId} x1="25" y1="17" x2="39" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F59AB3" />
            <stop offset="55%" stopColor="#C92B55" />
            <stop offset="100%" stopColor="#8A1437" />
          </linearGradient>
          <linearGradient id={leafGradId} x1="12" y1="32" x2="52" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#267D58" />
            <stop offset="100%" stopColor="#104930" />
          </linearGradient>
        </defs>

        {/* Botanical Seal Ring */}
        <circle cx="32" cy="32" r="29.5" fill={sealFill} stroke={`url(#${goldGradId})`} strokeWidth="1.6" />
        <circle
          cx="32"
          cy="32"
          r="26"
          stroke={`url(#${goldGradId})`}
          strokeWidth="0.75"
          strokeOpacity="0.55"
        />

        {/* Stem & Rose Leaves */}
        <path
          d="M32 41 L32 54.5"
          stroke={`url(#${leafGradId})`}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M31.5 46 C22 46 14.5 40.5 12 33.5 C18.5 32.5 25.5 35.5 31.5 42 Z"
          fill={`url(#${leafGradId})`}
          stroke={`url(#${goldGradId})`}
          strokeWidth="0.65"
        />
        <path
          d="M32.5 46 C42 46 49.5 40.5 52 33.5 C45.5 32.5 38.5 35.5 32.5 42 Z"
          fill={`url(#${leafGradId})`}
          stroke={`url(#${goldGradId})`}
          strokeWidth="0.65"
        />

        {/* Outer Rose Petals */}
        <path
          d="M23 19.5 C25.5 11.5 38.5 11.5 41 19.5 C39.5 27.5 24.5 27.5 23 19.5 Z"
          fill={`url(#${petalOuterId})`}
          stroke={`url(#${goldGradId})`}
          strokeWidth="0.6"
        />
        <path
          d="M32 43.5 C19.5 43 13 33.5 15.5 23.5 C17.5 16.5 24.5 15 30 19.5 C28 28.5 29 36.5 32 43.5 Z"
          fill={`url(#${petalOuterId})`}
          stroke={`url(#${goldGradId})`}
          strokeWidth="0.6"
        />
        <path
          d="M32 43.5 C44.5 43 51 33.5 48.5 23.5 C46.5 16.5 39.5 15 34 19.5 C36 28.5 35 36.5 32 43.5 Z"
          fill={`url(#${petalOuterId})`}
          stroke={`url(#${goldGradId})`}
          strokeWidth="0.6"
        />

        {/* Mid Cupped Petals */}
        <path
          d="M32 43 C21.5 40.5 17 31.5 20 22 C24 18 29.5 22 32 30.5 Z"
          fill={`url(#${petalMidId})`}
          stroke={`url(#${goldGradId})`}
          strokeWidth="0.55"
        />
        <path
          d="M32 43 C42.5 40.5 47 31.5 44 22 C40 18 34.5 22 32 30.5 Z"
          fill={`url(#${petalMidId})`}
          stroke={`url(#${goldGradId})`}
          strokeWidth="0.55"
        />
        <path
          d="M21 31.5 C22.5 41.5 41.5 41.5 43 31.5 C39.5 26 24.5 26 21 31.5 Z"
          fill={`url(#${petalMidId})`}
          stroke={`url(#${goldGradId})`}
          strokeWidth="0.6"
        />

        {/* Inner Rose Heart & Spiral */}
        <path
          d="M32 33.5 C25 31 23.5 23.5 28 19 C31.5 16.5 35.5 19 35 23.5 C33.5 27 32 30 32 33.5 Z"
          fill={`url(#${petalHeartId})`}
          stroke={`url(#${goldGradId})`}
          strokeWidth="0.55"
        />
        <path
          d="M32 33.5 C39 31 40.5 23.5 36 19 C33 16.5 29 20.5 31 25 C32 28 32 30.5 32 33.5 Z"
          fill={`url(#${petalHeartId})`}
          stroke={`url(#${goldGradId})`}
          strokeWidth="0.55"
        />
        <path
          d="M29.2 24.2 C29.2 20.6 34.8 20.6 34.8 24 C34.8 26.8 30.6 27.6 30.6 25 C30.6 23.5 32.8 23.5 32.8 24.8"
          stroke="#FCE4EC"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
      </svg>

      <span className={`${titleClass} ${textGradientClass}`}>Pak Flowers</span>
    </span>
  );
};
