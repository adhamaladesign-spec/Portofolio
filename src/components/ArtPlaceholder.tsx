import React, { useEffect, useState } from 'react';
import { Language, PlaceholderVariant, PortfolioProject } from '../data/projects';

/* -------------------------------------------------------------------------- */
/*  Outdated Social Feed Mockups for Case Study "Before" States               */
/* -------------------------------------------------------------------------- */
export const BeforeSocialMock: React.FC<{
  variant: 'meco' | 'virallab';
  lang: Language;
}> = ({ variant, lang }) => {
  if (variant === 'meco') {
    return (
      <div className="relative w-full h-full bg-[#DCE1E7] text-[#334155] flex flex-col justify-between p-5 sm:p-8 select-none overflow-hidden">
        {/* Subtle flat outdated grid backdrop */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, #94A3B8 1px, transparent 1px), linear-gradient(to bottom, #94A3B8 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />
        <div className="relative z-10 flex items-center justify-between border-b border-slate-400/50 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#2563EB] text-white text-[10px] font-bold flex items-center justify-center">
              M
            </div>
            <div className="text-xs font-semibold text-slate-600">
              @meco_eng_riyadh
            </div>
          </div>
          <div className="text-[11px] text-slate-500">
            {lang === 'en' ? 'Legacy Social Feed' : 'المحتوى السابق'}
          </div>
        </div>

        {/* Deliberately mismatched, flat legacy social posts */}
        <div className="relative z-10 grid grid-cols-3 gap-2.5 sm:gap-4 my-auto py-4">
          <div className="bg-white border border-slate-300 p-2.5 sm:p-3 flex flex-col justify-between aspect-[4/3] shadow-sm">
            <div className="bg-blue-600 h-2 w-12" />
            <div className="space-y-1">
              <div className="h-2 bg-slate-300 w-full" />
              <div className="h-2 bg-slate-300 w-4/5" />
              <div className="h-2 bg-slate-200 w-2/3" />
            </div>
            <div className="text-[9px] sm:text-[10px] text-blue-700 font-semibold">
              {lang === 'en' ? 'CALL NOW' : 'اتصل الآن'}
            </div>
          </div>

          <div className="bg-[#EEF2F6] border-2 border-dashed border-slate-400 p-2.5 sm:p-3 flex flex-col justify-between aspect-[4/3]">
            <div className="text-[10px] font-bold text-slate-600">
              {lang === 'en' ? 'ENGINEERING' : 'استشارات'}
            </div>
            <div className="w-full h-7 sm:h-9 bg-slate-300/80 flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 text-slate-500"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <rect x="3" y="3" width="18" height="18" rx="1" />
                <path d="M3 16l5-5 4 4 3-3 6 6" />
              </svg>
            </div>
            <div className="h-1.5 bg-orange-400 w-10" />
          </div>

          <div className="bg-[#1E3A5F] text-white/80 p-2.5 sm:p-3 flex flex-col justify-between aspect-[4/3]">
            <div className="text-[9px] sm:text-[10px] font-semibold">
              {lang === 'en' ? 'SPECIAL OFFER' : 'عرض خاص'}
            </div>
            <div className="space-y-1">
              <div className="h-1.5 bg-white/30 w-full" />
              <div className="h-1.5 bg-white/30 w-3/4" />
            </div>
            <div className="h-3 w-12 bg-yellow-400/80" />
          </div>

          <div className="bg-slate-200 border border-slate-300 p-2.5 sm:p-3 flex flex-col justify-between aspect-[4/3]">
            <div className="h-1.5 bg-teal-600 w-8" />
            <div className="space-y-1">
              <div className="h-1.5 bg-slate-400 w-full" />
              <div className="h-1.5 bg-slate-400 w-5/6" />
              <div className="h-1.5 bg-slate-300 w-1/2" />
            </div>
            <div className="h-1.5 bg-slate-400 w-1/3" />
          </div>

          <div className="bg-white border border-slate-300 p-2.5 sm:p-3 flex flex-col justify-between aspect-[4/3]">
            <div className="flex justify-between items-center">
              <div className="w-4 h-4 bg-sky-500 rounded-sm" />
              <div className="h-1.5 bg-slate-300 w-8" />
            </div>
            <div className="text-[9px] text-slate-500 leading-tight">
              {lang === 'en' ? 'Dense text block...' : 'نص طويل مزدحم...'}
            </div>
            <div className="h-2 bg-sky-600 w-full" />
          </div>

          <div className="bg-[#E5E7EB] border border-slate-400/60 p-2.5 sm:p-3 flex flex-col justify-between aspect-[4/3]">
            <div className="h-2 bg-emerald-600/70 w-10" />
            <div className="grid grid-cols-2 gap-1">
              <div className="h-5 bg-slate-300" />
              <div className="h-5 bg-slate-300" />
            </div>
            <div className="h-1.5 bg-slate-400 w-1/2" />
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-[11px] text-slate-500 border-t border-slate-400/50 pt-2.5">
          <span>{lang === 'en' ? 'Inconsistent colors & stock templates' : 'ألوان غير متناسقة وقوالب تقليدية'}</span>
          <span className="tabular-nums">2023</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-[#E6E2DC] text-[#27272A] flex flex-col justify-between p-5 sm:p-8 select-none overflow-hidden">
      <div className="relative z-10 flex items-center justify-between border-b border-stone-400/50 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-purple-600 text-white text-[10px] font-bold flex items-center justify-center">
            VL
          </div>
          <div className="text-xs font-semibold text-stone-700">
            @virallab.agency
          </div>
        </div>
        <div className="text-[11px] text-stone-500">
          {lang === 'en' ? 'Previous Feed' : 'الهوية السابقة'}
        </div>
      </div>

      {/* Deliberately loud mismatched promo templates */}
      <div className="relative z-10 grid grid-cols-3 gap-2.5 sm:gap-4 my-auto py-4">
        <div className="bg-gradient-to-br from-fuchsia-500 to-indigo-500 p-2.5 sm:p-3 text-white flex flex-col justify-between aspect-[4/3]">
          <div className="text-[9px] font-bold">SALE 50%</div>
          <div className="space-y-1">
            <div className="h-2 bg-white/70 w-4/5" />
            <div className="h-1.5 bg-white/50 w-1/2" />
          </div>
          <div className="h-2.5 w-10 bg-yellow-300" />
        </div>

        <div className="bg-white border-2 border-cyan-500 p-2.5 sm:p-3 flex flex-col justify-between aspect-[4/3]">
          <div className="text-[9px] font-bold text-cyan-700">
            {lang === 'en' ? 'TIPS #12' : 'نصائح'}
          </div>
          <div className="space-y-1">
            <div className="h-1.5 bg-stone-300 w-full" />
            <div className="h-1.5 bg-stone-300 w-5/6" />
            <div className="h-1.5 bg-stone-200 w-2/3" />
          </div>
          <div className="h-2 w-8 bg-pink-500" />
        </div>

        <div className="bg-amber-300 text-stone-900 p-2.5 sm:p-3 flex flex-col justify-between aspect-[4/3]">
          <div className="text-[10px] font-extrabold">
            {lang === 'en' ? 'BOOST!' : 'ضاعف مبيعاتك'}
          </div>
          <div className="h-6 border border-stone-900/30 bg-white/40" />
          <div className="h-1.5 bg-stone-800/50 w-2/3" />
        </div>

        <div className="bg-emerald-500 text-white p-2.5 sm:p-3 flex flex-col justify-between aspect-[4/3]">
          <div className="w-5 h-5 rounded-full bg-white/30" />
          <div className="h-2 bg-white/80 w-4/5" />
          <div className="h-1.5 bg-white/50 w-1/2" />
        </div>

        <div className="bg-stone-700 text-white/80 p-2.5 sm:p-3 flex flex-col justify-between aspect-[4/3]">
          <div className="h-2 bg-orange-400 w-10" />
          <div className="space-y-1">
            <div className="h-1.5 bg-white/30 w-full" />
            <div className="h-1.5 bg-white/30 w-2/3" />
          </div>
          <div className="h-2 bg-lime-400 w-12" />
        </div>

        <div className="bg-rose-100 border border-rose-300 p-2.5 sm:p-3 flex flex-col justify-between aspect-[4/3]">
          <div className="h-2 bg-rose-500 w-1/2" />
          <div className="h-4 border border-dashed border-rose-400" />
          <div className="h-1.5 bg-rose-300 w-3/4" />
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[11px] text-stone-500 border-t border-stone-400/50 pt-2.5">
        <span>{lang === 'en' ? 'Competing palettes & low brand recall' : 'ألوان متنافرة وضعف التميز البصري'}</span>
        <span className="tabular-nums">2023</span>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  Bespoke Editorial Art Plates for Secondary Portfolio Cards                */
/* -------------------------------------------------------------------------- */
export const EditorialArtPlate: React.FC<{
  variant: PlaceholderVariant;
  title: string;
}> = ({ variant, title }) => {
  switch (variant) {
    case 'mugammar':
      return (
        <div className="relative w-full h-full bg-[#130C0A] overflow-hidden flex items-center justify-center">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 78%, rgba(220, 68, 18, 0.42) 0%, rgba(120, 24, 12, 0.22) 38%, rgba(19, 12, 10, 0.96) 76%)',
            }}
          />
          <svg
            viewBox="0 0 400 300"
            className="absolute inset-0 w-full h-full"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            {/* Stylized wood-fire grill embers & heat lines */}
            <g opacity="0.28" stroke="#FB923C" strokeWidth="1.2">
              <path d="M90 220 C110 165, 95 120, 125 75" fill="none" />
              <path d="M165 225 C180 155, 160 110, 190 55" fill="none" />
              <path d="M235 225 C220 160, 240 115, 215 62" fill="none" />
              <path d="M305 215 C290 165, 310 125, 285 82" fill="none" />
            </g>
            {/* Minimal grill grate geometry */}
            <g stroke="rgba(255,255,255,0.12)" strokeWidth="1">
              <line x1="65" y1="228" x2="335" y2="228" />
              <line x1="85" y1="240" x2="315" y2="240" />
              <line x1="110" y1="252" x2="290" y2="252" />
            </g>
            {/* Glowing ember cores */}
            <circle cx="155" cy="222" r="2.5" fill="#F97316" opacity="0.85" />
            <circle cx="205" cy="214" r="2" fill="#FDBA74" opacity="0.8" />
            <circle cx="248" cy="224" r="3" fill="#EA580C" opacity="0.9" />
            <circle cx="180" cy="186" r="1.5" fill="#FED7AA" opacity="0.65" />
            <circle cx="222" cy="170" r="1.5" fill="#FB923C" opacity="0.6" />
          </svg>
          <div className="relative z-10 text-center px-6">
            <span className="block font-[Cormorant_Garamond] italic text-3xl sm:text-4xl text-[#FED7AA] tracking-wide">
              {title}
            </span>
            <span className="block mt-2 text-[11px] tracking-[0.22em] text-[#FDBA74]/70 uppercase">
              Wood-Fire · Social Series
            </span>
          </div>
        </div>
      );

    case 'moka':
      return (
        <div className="relative w-full h-full bg-[#1C1815] overflow-hidden flex items-center justify-center">
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(145deg, #27211C 0%, #171412 58%, #100E0D 100%)',
            }}
          />
          <svg
            viewBox="0 0 400 300"
            className="absolute inset-0 w-full h-full"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            {/* Architectural interior arches & minimalist furniture silhouette */}
            <path
              d="M115 260 L115 120 A85 85 0 0 1 285 120 L285 260"
              fill="none"
              stroke="rgba(214, 195, 165, 0.24)"
              strokeWidth="1.2"
            />
            <path
              d="M145 260 L145 125 A55 55 0 0 1 255 125 L255 260"
              fill="rgba(214, 195, 165, 0.05)"
              stroke="rgba(214, 195, 165, 0.14)"
              strokeWidth="1"
            />
            {/* Minimal sofa plinth */}
            <rect
              x="128"
              y="196"
              width="144"
              height="36"
              rx="10"
              fill="rgba(214, 195, 165, 0.08)"
              stroke="rgba(214, 195, 165, 0.28)"
              strokeWidth="1"
            />
            <line x1="90" y1="238" x2="310" y2="238" stroke="rgba(214, 195, 165, 0.18)" />
          </svg>
          <div className="relative z-10 text-center px-6 -mt-8">
            <span className="block text-3xl sm:text-4xl font-semibold tracking-[0.26em] text-[#EAE0D2]">
              MOKA
            </span>
            <span className="block mt-2 text-[11px] tracking-[0.18em] text-[#C8B9A6]/75 uppercase">
              Interiors · Living
            </span>
          </div>
        </div>
      );

    case 'elmorzak':
      return (
        <div className="relative w-full h-full bg-[#0D0D10] overflow-hidden flex items-center justify-center">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 50% 0%, rgba(250, 204, 21, 0.24) 0%, rgba(217, 119, 6, 0.08) 38%, rgba(13, 13, 16, 0.98) 72%)',
            }}
          />
          <svg
            viewBox="0 0 400 300"
            className="absolute inset-0 w-full h-full"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            {/* Pendant light cord & warm architectural light cone */}
            <line x1="200" y1="0" x2="200" y2="88" stroke="rgba(253, 224, 71, 0.45)" strokeWidth="1.2" />
            <path d="M168 106 Q200 72 232 106 Z" fill="#1F1F24" stroke="rgba(253,224,71,0.5)" strokeWidth="1" />
            <polygon
              points="168,106 232,106 320,300 80,300"
              fill="url(#beamGrad)"
            />
            <defs>
              <linearGradient id="beamGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(254, 240, 138, 0.24)" />
                <stop offset="100%" stopColor="rgba(254, 240, 138, 0)" />
              </linearGradient>
            </defs>
          </svg>
          <div className="relative z-10 text-center px-6 mt-14">
            <span className="block font-[Cormorant_Garamond] text-3xl sm:text-4xl text-[#FEF3C7] tracking-wide">
              {title}
            </span>
            <span className="block mt-1.5 text-[11px] tracking-[0.2em] text-[#FDE68A]/70 uppercase">
              Architectural Lighting
            </span>
          </div>
        </div>
      );

    case 'warthia':
      return (
        <div className="relative w-full h-full bg-[#101012] overflow-hidden flex items-center justify-center">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(196, 164, 114, 0.14) 0%, rgba(16, 16, 18, 0.96) 72%)',
            }}
          />
          <svg
            viewBox="0 0 400 300"
            className="absolute inset-0 w-full h-full"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            {/* Luxury diamond & frame hairline */}
            <rect
              x="28"
              y="24"
              width="344"
              height="252"
              fill="none"
              stroke="rgba(212, 175, 118, 0.18)"
              strokeWidth="1"
            />
            <polygon
              points="200,52 268,150 200,248 132,150"
              fill="none"
              stroke="rgba(212, 175, 118, 0.28)"
              strokeWidth="1"
            />
            <circle
              cx="200"
              cy="150"
              r="52"
              fill="none"
              stroke="rgba(212, 175, 118, 0.16)"
              strokeWidth="1"
            />
          </svg>
          <div className="relative z-10 text-center px-6">
            <span className="block font-[Cormorant_Garamond] text-4xl sm:text-5xl text-[#E5CFA6] tracking-[0.14em] uppercase">
              W
            </span>
            <span className="block mt-1 text-[11px] tracking-[0.3em] text-[#D4AF76]/80 uppercase">
              Warthia
            </span>
          </div>
        </div>
      );

    case 'rabie':
      return (
        <div className="relative w-full h-full bg-[#111514] overflow-hidden flex items-center justify-center">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 75% 30%, rgba(16, 185, 129, 0.14) 0%, rgba(17, 21, 20, 0.96) 65%)',
            }}
          />
          <svg
            viewBox="0 0 400 300"
            className="absolute inset-0 w-full h-full"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            {/* Riyadh modern geometric residential skyline blocks */}
            <g fill="none" stroke="rgba(167, 214, 194, 0.22)" strokeWidth="1.2">
              <rect x="64" y="130" width="54" height="145" />
              <rect x="132" y="78" width="66" height="197" />
              <rect x="214" y="106" width="58" height="169" />
              <rect x="286" y="152" width="50" height="123" />
              <line x1="132" y1="112" x2="198" y2="112" />
              <line x1="132" y1="146" x2="198" y2="146" />
              <line x1="214" y1="140" x2="272" y2="140" />
            </g>
            <line x1="36" y1="275" x2="364" y2="275" stroke="rgba(167, 214, 194, 0.3)" strokeWidth="1" />
          </svg>
          <div className="relative z-10 text-center px-6 bg-[#111514]/70 backdrop-blur-[2px] py-4 border border-white/10">
            <span className="block text-xl sm:text-2xl font-semibold tracking-[0.14em] text-[#ECFDF5] uppercase">
              Rabie Al Malqa
            </span>
            <span className="block mt-1.5 text-[11px] tracking-[0.22em] text-[#A7D6C2]/75 uppercase">
              Riyadh · Identity
            </span>
          </div>
        </div>
      );

    case 'sedra':
      return (
        <div className="relative w-full h-full bg-[#161311] overflow-hidden flex items-center justify-center">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 30% 70%, rgba(168, 128, 88, 0.2) 0%, rgba(22, 19, 17, 0.96) 72%)',
            }}
          />
          <svg
            viewBox="0 0 400 300"
            className="absolute inset-0 w-full h-full"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            {/* Minimal packaging box perspective outline */}
            <g fill="none" stroke="rgba(229, 204, 175, 0.26)" strokeWidth="1.2">
              <polygon points="120,108 200,72 280,108 280,210 200,246 120,210" />
              <polyline points="120,108 200,144 280,108" />
              <line x1="200" y1="144" x2="200" y2="246" />
            </g>
            {/* Organic leaf curve motif */}
            <path
              d="M200 130 C215 110, 232 108, 240 100 C235 120, 222 132, 200 130 Z"
              fill="rgba(229, 204, 175, 0.16)"
            />
          </svg>
          <div className="relative z-10 text-center px-6 mt-24">
            <span className="block font-[Cormorant_Garamond] italic text-3xl text-[#F5EBE0]">
              Sedra
            </span>
            <span className="block mt-1 text-[10px] tracking-[0.26em] text-[#D6BCA0]/75 uppercase">
              Identity &amp; Packaging
            </span>
          </div>
        </div>
      );

    case 'spiritual':
    default:
      return (
        <div className="relative w-full h-full bg-[#101014] overflow-hidden flex items-center justify-center">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(220, 38, 38, 0.14) 0%, rgba(16, 16, 20, 0.98) 68%)',
            }}
          />
          <svg
            viewBox="0 0 400 300"
            className="absolute inset-0 w-full h-full"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            {/* Concentric calm geometric Islamic-inspired octagram */}
            <g fill="none" stroke="rgba(248, 250, 252, 0.14)" strokeWidth="1" transform="translate(200 140)">
              <rect x="-56" y="-56" width="112" height="112" />
              <rect x="-56" y="-56" width="112" height="112" transform="rotate(45)" />
              <circle cx="0" cy="0" r="88" strokeDasharray="3 5" />
              <circle cx="0" cy="0" r="34" stroke="rgba(220, 38, 38, 0.42)" />
            </g>
          </svg>
          <div className="relative z-10 text-center px-6 mt-2">
            <span className="block font-[Cormorant_Garamond] italic text-2xl sm:text-3xl text-[#F8FAFC]">
              {title}
            </span>
            <span className="block mt-1.5 text-[11px] tracking-[0.22em] text-[#94A3B8] uppercase">
              Editorial Infographic
            </span>
          </div>
        </div>
      );
  }
};

/* -------------------------------------------------------------------------- */
/*  Resilient Project Artwork Wrapper (Zero-Broken-Image Policy)              */
/* -------------------------------------------------------------------------- */
export const ProjectArtwork: React.FC<{
  project: PortfolioProject;
  overrideSrc?: string;
  lang: Language;
  className?: string;
  imgClassName?: string;
}> = ({ project, overrideSrc, lang, className = '', imgClassName = '' }) => {
  const [hasError, setHasError] = useState(false);
  const src = overrideSrc || project.image;

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div className={`w-full h-full ${className}`}>
        <EditorialArtPlate
          variant={project.placeholderVariant || 'spiritual'}
          title={project.title[lang]}
        />
      </div>
    );
  }

  const fitClass = /\bobject-(contain|cover|fill|none|scale-down)\b/.test(imgClassName)
    ? ''
    : 'object-cover';

  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#141418] ${className}`}>
      <img
        src={src}
        alt={`${project.title[lang]} — ${project.sector[lang]}`}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full ${fitClass} ${imgClassName}`.trim()}
        loading="lazy"
      />
    </div>
  );
};
