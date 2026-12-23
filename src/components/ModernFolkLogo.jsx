import React from 'react';

/**
 * MODERN FOLK Brand Mark & Archway Logo System (Brand Guidelines V1.0)
 * Archway emblem uniting Ayurveda & Asian Living:
 *   - Forest double arch (#43501D)
 *   - Terracotta sun (#C65A24)
 *   - Asian clouds, bamboo botanical stem, decorated elephant silhouette,
 *     mortar & pestle, meditating figure, open book & Seigaiha wave base.
 *
 * Variants:
 *   - "horizontal" : Arch icon left + MODERN FOLK + tagline (Website Header)
 *   - "primary"    : Centered stacked Arch icon + MODERN FOLK + tagline
 *   - "reversed"   : Cream/Sand (#F6E9DB) emblem & wordmark for Forest (#43501D) backgrounds
 *   - "monochrome" : Single-colour (#43501D) emblem & wordmark
 *   - "icon"       : Standalone Archway emblem
 */
export function ArchwayEmblem({
  className = 'w-12 h-14',
  primaryColor = '#43501D',
  sunColor = '#C65A24',
  surfaceColor = '#FAF4EC',
}) {
  return (
    <svg
      viewBox="0 0 140 164"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Inner archway canvas fill */}
      <path
        d="M12 152V68C12 35.9675 37.9675 10 70 10C102.033 10 128 35.9675 128 68V152H12Z"
        fill={surfaceColor}
      />

      {/* Double outer arch frame */}
      <path
        d="M9 154V68C9 34.3106 36.3106 7 70 7C103.689 7 131 34.3106 131 68V154H9Z"
        stroke={primaryColor}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 149.5V68C15.5 37.9005 39.9005 13.5 70 13.5C100.1 13.5 124.5 37.9005 124.5 68V149.5H15.5Z"
        stroke={primaryColor}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />

      {/* Clip interior artwork cleanly to inner arch */}
      <g>
        {/* Terracotta Sun */}
        <circle cx="67" cy="44" r="19" fill={sunColor} />

        {/* Swirling Asian Clouds top & left */}
        <path
          d="M25 56C25 51.8 29.2 49 34 49C36.4 44.5 41.8 43 46.2 45.2C48.5 46.3 50 48.5 50 51H59C62.5 51 64.5 55.2 61.5 57.5C59 59.3 54 59 50 59H29C26.5 59 25 57.6 25 56Z"
          fill={surfaceColor}
          stroke={primaryColor}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M44 31C46.5 27.5 51.8 27.2 54.6 30.2C56.8 29 59.6 29.4 61 31.2"
          stroke={primaryColor}
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Bamboo / Botanical Arching Branch Right */}
        <path
          d="M108 18C105 40 107 62 117 82"
          stroke={primaryColor}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Leaves */}
        <path d="M98 24C91 25 87 30 89 35C95 34 99 30 98 24Z" fill={primaryColor} />
        <path d="M108 32C114 29 120 32 121 37C115 38 110 36 108 32Z" fill={primaryColor} />
        <path d="M105 45C96 44 90 48 91 54C98 54 103 51 105 45Z" fill={primaryColor} />
        <path d="M110 56C116 52 121 55 122 61C116 62 111 60 110 56Z" fill={primaryColor} />
        <path d="M109 67C100 66 95 70 96 76C102 76 107 73 109 67Z" fill={primaryColor} />
        <path d="M115 76C120 74 123 77 123 82C118 82 116 80 115 76Z" fill={primaryColor} />

        {/* Graceful Elephant Silhouette Facing Right-Upward with raised trunk */}
        <path
          d="M22 124V104C22 86 31 74 47 72C57 70.8 64 73.5 69 79C72 74.5 76.5 69.5 75.5 62C74.8 57.5 70.5 55.5 68.5 58.2C66.8 60.5 69.2 63.5 66.5 65.2C64 66.8 61.5 64 61.8 60C62.2 53.5 69.5 49.5 76 52.5C83 55.8 84 65 81.5 72.5C79.5 78.5 75.5 84.5 74 89C73 92.5 73 97.5 73.5 103H63.5V90C63.5 87 60.5 86 58.5 88.5C55.5 92 52 93.5 47.5 93.5V115H39.5V101C36.5 101 34 103 33 106.5V122.5L22 124Z"
          fill={primaryColor}
        />
        {/* Elephant Negative-Space Foliage Markings */}
        <path
          d="M36 93C39 87 44 82 51 80C49 86 44 91 36 93Z"
          fill={surfaceColor}
        />
        <path
          d="M52 79C55 77 58 79 58 83C55 83 52 82 52 79Z"
          fill={surfaceColor}
        />
        {/* Elephant Tusk */}
        <path
          d="M72.5 82C77 83.5 81 82 83 78.5"
          stroke={surfaceColor}
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Ayurvedic Mortar & Pestle */}
        <path
          d="M58 119H78C77 129 73 135 68 135C63 135 59 129 58 119Z"
          fill={primaryColor}
        />
        <rect x="61.5" y="135.5" width="13" height="3.2" rx="1.2" fill={primaryColor} />
        <path
          d="M70 120L80 107.5"
          stroke={primaryColor}
          strokeWidth="3.6"
          strokeLinecap="round"
        />

        {/* Seated Meditating Silhouette (Asian Wellness Balance) */}
        <circle cx="96" cy="89.5" r="5.2" fill={primaryColor} />
        <path
          d="M96 96C89 96 86 101 85.5 109.5L78.5 117.5C77.2 119 78.2 121.5 80.5 121.5H111.5C113.8 121.5 114.8 119 113.5 117.5L106.5 109.5C106 101 103 96 96 96Z"
          fill={primaryColor}
        />
        {/* Hands & Legs negative space hint */}
        <path
          d="M89.5 106.5C91 112 94 114.5 96 114.5C98 114.5 101 112 102.5 106.5"
          stroke={surfaceColor}
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Open Stacked Book / Journal at Bottom Right */}
        <path
          d="M82 135L97 128L117 132.5L101 141.5L82 135Z"
          fill={surfaceColor}
          stroke={primaryColor}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M82 141L101 147.5L117 138.5"
          stroke={primaryColor}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M97 128L101 141.5"
          stroke={primaryColor}
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Seigaiha Waves at Bottom Left */}
        <g stroke={primaryColor} strokeWidth="2.1" fill="none">
          <path d="M16 141C21 134 31 134 36 141" />
          <path d="M19.5 144.5C23 139.5 29 139.5 32.5 144.5" />
          <path d="M35 141C40 134 50 134 55 141" />
          <path d="M38.5 144.5C42 139.5 48 139.5 51.5 144.5" />
          <path d="M24 149C29 143 39 143 44 149" />
          <path d="M46 149C51 143 60 143 65 149" />
        </g>
      </g>
    </svg>
  );
}

export default function ModernFolkLogo({
  variant = 'horizontal',
  className = '',
  showTagline = true,
}) {
  if (variant === 'icon') {
    return (
      <ArchwayEmblem
        className={className || 'w-10 h-12'}
        primaryColor="#43501D"
        sunColor="#C65A24"
        surfaceColor="#FAF4EC"
      />
    );
  }

  if (variant === 'reversed') {
    return (
      <div className={`inline-flex flex-col items-center text-center select-none ${className}`}>
        <ArchwayEmblem
          className="w-16 h-20 mb-2.5"
          primaryColor="#F6E9DB"
          sunColor="#C65A24"
          surfaceColor="#43501D"
        />
        <span className="font-serif-luxury text-2xl sm:text-3xl tracking-[0.14em] text-[#F6E9DB] font-medium uppercase leading-none">
          MODERN FOLK
        </span>
        {showTagline && (
          <div className="mt-2 flex items-center gap-2.5 text-[9px] sm:text-[10px] tracking-[0.22em] uppercase text-[#F6E9DB]/85 font-medium">
            <span className="w-4 h-px bg-[#A7B08A]" />
            <span>THE INTERSECTION OF AYURVEDA &amp; ASIAN LIVING</span>
            <span className="w-4 h-px bg-[#A7B08A]" />
          </div>
        )}
      </div>
    );
  }

  if (variant === 'primary') {
    return (
      <div className={`inline-flex flex-col items-center text-center select-none ${className}`}>
        <ArchwayEmblem
          className="w-20 h-24 mb-2"
          primaryColor="#43501D"
          sunColor="#C65A24"
          surfaceColor="#FAF4EC"
        />
        <span className="font-serif-luxury text-2xl sm:text-3xl tracking-[0.14em] text-[#242117] font-medium uppercase leading-none">
          MODERN FOLK
        </span>
        {showTagline && (
          <div className="mt-2 flex items-center gap-2 text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-[#43501D] font-medium">
            <span className="w-3.5 h-px bg-[#43501D]/60" />
            <span>THE INTERSECTION OF AYURVEDA &amp; ASIAN LIVING</span>
            <span className="w-3.5 h-px bg-[#43501D]/60" />
          </div>
        )}
      </div>
    );
  }

  if (variant === 'monochrome') {
    return (
      <div className={`inline-flex flex-col items-center text-center select-none ${className}`}>
        <ArchwayEmblem
          className="w-16 h-20 mb-2"
          primaryColor="#43501D"
          sunColor="#43501D"
          surfaceColor="#FAF4EC"
        />
        <span className="font-serif-luxury text-xl tracking-[0.14em] text-[#43501D] font-medium uppercase leading-none">
          MODERN FOLK
        </span>
      </div>
    );
  }

  // Default: Horizontal Logo (Website / Header per Panel 02)
  return (
    <div className={`inline-flex items-center gap-2 sm:gap-3 select-none ${className}`}>
      <ArchwayEmblem
        className="w-8 h-9 sm:w-10 sm:h-12 shrink-0"
        primaryColor="#43501D"
        sunColor="#C65A24"
        surfaceColor="#FAF4EC"
      />
      <div className="flex flex-col leading-none">
        <span className="font-serif-luxury text-[16px] sm:text-2xl tracking-[0.1em] sm:tracking-[0.12em] text-[#242117] font-medium uppercase whitespace-nowrap">
          MODERN FOLK
        </span>
        {showTagline && (
          <span className="hidden md:block mt-1 text-[8.5px] lg:text-[9px] tracking-[0.2em] uppercase text-[#43501D]/90 font-semibold whitespace-nowrap">
            THE INTERSECTION OF AYURVEDA &amp; ASIAN LIVING
          </span>
        )}
      </div>
    </div>
  );
}
