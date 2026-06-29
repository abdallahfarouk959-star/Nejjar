import React from 'react';

interface LogoProps {
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  goldColor?: string;
  charcoalColor?: string;
  className?: string;
}

export default function Logo({
  showText = true,
  size = 'md',
  goldColor = '#A67C52',
  charcoalColor = '#1A1A1A',
  className = '',
}: LogoProps) {
  // Dimensions map based on size
  const dimensions = {
    sm: { iconWidth: 32, iconHeight: 32, containerClass: 'flex items-center gap-2' },
    md: { iconWidth: 54, iconHeight: 54, containerClass: 'flex items-center gap-3' },
    lg: { iconWidth: 90, iconHeight: 90, containerClass: 'flex flex-col items-center text-center gap-4' },
    xl: { iconWidth: 160, iconHeight: 160, containerClass: 'flex flex-col items-center text-center gap-6' },
  };

  const current = dimensions[size];

  return (
    <div className={`${current.containerClass} ${className}`} id="brand-logo-container">
      {/* Scalable SVG Icon representing the Logo */}
      <svg
        width={current.iconWidth}
        height={current.iconHeight}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-300 hover:scale-105"
        aria-label="Najjar Icon"
        id="najjar-svg-logo"
      >
        {/* House Roof (Golden Bronze) */}
        <path
          d="M 15 48 L 60 16 L 105 48"
          stroke={goldColor}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Wavy Wood Grain Lines (Charcoal) */}
        {/* Grain 1 - Far Left */}
        <path
          d="M 27 54 C 25 70, 29 88, 26 108"
          stroke={charcoalColor}
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Grain 2 */}
        <path
          d="M 39 45 C 43 65, 36 85, 39 108"
          stroke={charcoalColor}
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Grain 3 - Left Middle with a slight loop/knot detail */}
        <path
          d="M 51 38 C 48 58, 54 75, 49 108"
          stroke={charcoalColor}
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Grain 4 - Right Middle with beautiful sway */}
        <path
          d="M 63 38 C 65 58, 58 78, 62 108"
          stroke={charcoalColor}
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Grain 5 - Loop knot in the middle right to mimic wood growth */}
        <path
          d="M 75 42 C 70 55, 76 75, 73 88 C 70 94, 75 102, 74 108"
          stroke={charcoalColor}
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Grain 6 */}
        <path
          d="M 87 46 C 89 66, 82 86, 86 108"
          stroke={charcoalColor}
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Grain 7 - Far Right */}
        <path
          d="M 98 54 C 96 72, 100 90, 97 108"
          stroke={charcoalColor}
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

      {showText && (
        <div className="flex flex-col select-none" id="brand-logo-text-group">
          {size === 'sm' || size === 'md' ? (
            <div className="flex flex-col items-start leading-none">
              <span 
                className="font-arabic font-bold text-xl tracking-wide" 
                style={{ color: charcoalColor }}
                id="logo-title-ar-sm"
              >
                نجار
              </span>
              <span 
                className="font-serif font-semibold text-[10px] tracking-[0.2em] uppercase mt-0.5" 
                style={{ color: goldColor }}
                id="logo-title-en-sm"
              >
                Najjar
              </span>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              {/* Arabic Calligraphy Style Heading */}
              <span 
                className="font-arabic font-extrabold text-4xl md:text-5xl mt-2 tracking-widest transition-colors duration-300 hover:text-[#bfa15f]"
                style={{ color: charcoalColor }}
                id="logo-title-ar-lg"
              >
                نجار
              </span>
              {/* English spaced luxury serif text */}
              <span 
                className="font-serif font-normal text-2xl md:text-3xl tracking-[0.35em] uppercase mt-3 pl-[0.35em]"
                style={{ color: goldColor }}
                id="logo-title-en-lg"
              >
                NAJJAR
              </span>
              {/* Sub-label */}
              <div className="flex items-center gap-2 mt-2 w-full justify-center" id="logo-sub-label">
                <div className="h-[1px] w-6 bg-[#bfa15f]/40"></div>
                <span 
                  className="font-sans text-[9px] md:text-[10px] tracking-[0.25em] uppercase text-neutral-500 font-medium whitespace-nowrap"
                >
                  FURNITURE & DECOR
                </span>
                <div className="h-[1px] w-6 bg-[#bfa15f]/40"></div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
