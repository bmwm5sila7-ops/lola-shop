import { useState } from 'react';
import { AtelierIllustrationType } from '../types/product';

interface ProductVisualProps {
  image?: string;
  atelierType?: AtelierIllustrationType;
  alt: string;
  className?: string;
  priority?: boolean;
}

function AtelierIllustration({ type }: { type: AtelierIllustrationType }) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#F5EFEA] via-[#EFE7E0] to-[#E9DFD6] p-6 select-none">
      <div
        className="pointer-events-none absolute inset-4 border border-[#141212]/10"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 240 300"
        className="h-4/5 w-4/5 text-[#1E1B1A]"
        fill="none"
        aria-hidden="true"
      >
        {type === 'knitwear' && (
          <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M84 54 C96 66, 144 66, 156 54" fill="#FAF6F2" />
            <path
              d="M84 54 L46 78 L26 168 L52 176 L68 106 L68 238 L172 238 L172 106 L188 176 L214 168 L194 78 L156 54 C144 74, 96 74, 84 54 Z"
              fill="#FAF6F2"
            />
            <path d="M68 222 H172" strokeOpacity="0.45" />
            <path d="M30 156 L55 164" strokeOpacity="0.45" />
            <path d="M210 156 L185 164" strokeOpacity="0.45" />
            <path d="M100 66 V222 M120 70 V222 M140 66 V222" strokeOpacity="0.16" strokeDasharray="3 4" />
          </g>
        )}

        {type === 'blouse' && (
          <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M90 50 L62 66 L32 172 L56 180 L76 102 L74 236 L166 236 L164 102 L184 180 L208 172 L178 66 L150 50"
              fill="#FFFFFF"
            />
            <path d="M90 50 L120 78 L150 50 L138 40 L120 56 L102 40 Z" fill="#F5E6E8" />
            <path d="M120 78 V236" strokeOpacity="0.6" />
            <circle cx="120" cy="106" r="2" fill="currentColor" />
            <circle cx="120" cy="138" r="2" fill="currentColor" />
            <circle cx="120" cy="170" r="2" fill="currentColor" />
            <circle cx="120" cy="202" r="2" fill="currentColor" />
          </g>
        )}

        {type === 'trousers' && (
          <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M78 46 H162 L174 114 L182 256 H134 L120 138 L106 256 H58 L66 114 Z"
              fill="#232020"
            />
            <path d="M78 62 H162" stroke="#FAF8F6" strokeOpacity="0.7" />
            <path d="M96 64 L90 128" stroke="#FAF8F6" strokeOpacity="0.4" />
            <path d="M144 64 L150 128" stroke="#FAF8F6" strokeOpacity="0.4" />
            <rect x="115" y="48" width="10" height="12" stroke="#FAF8F6" strokeOpacity="0.8" />
          </g>
        )}

        {type === 'gown' && (
          <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M92 44 V78 M148 44 V78" strokeOpacity="0.7" />
            <path
              d="M92 78 Q120 96 148 78 L156 124 Q120 132 84 124 Z"
              fill="#262122"
            />
            <path
              d="M84 124 Q120 132 156 124 L190 258 Q120 272 50 258 Z"
              fill="#1E1B1B"
            />
            <path d="M104 128 L92 258 M136 128 L152 260" stroke="#F5E6E8" strokeOpacity="0.3" />
          </g>
        )}
      </svg>
      <span className="mt-2 font-display text-xs tracking-[0.2em] text-[#57514E] uppercase">
        Lola Atelier · Namuna
      </span>
    </div>
  );
}

export function ProductVisual({
  image,
  atelierType = 'knitwear',
  alt,
  className = '',
  priority = false,
}: ProductVisualProps) {
  const [hasError, setHasError] = useState(false);

  if (image && !hasError) {
    return (
      <img
        src={image}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover object-center ${className}`}
      />
    );
  }

  return <AtelierIllustration type={atelierType} />;
}
