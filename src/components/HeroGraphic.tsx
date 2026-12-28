import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Search,
  Share2,
  Palette,
  Target,
  Code2,
  Zap,
  Play,
  Pause,
} from 'lucide-react';

interface HeroGraphicProps {
  onSelectCategory?: (category: 'all' | 'search' | 'creative' | 'web') => void;
  singlePageMode?: boolean;
}

interface OrbitalDiscipline {
  id: string;
  shortLabel: string;
  title: string;
  metric: string;
  metricDesc: string;
  category: 'search' | 'creative' | 'web';
  slug: string;
  angleDeg: number;
  icon: React.ComponentType<{ className?: string }>;
}

const ORBITAL_DISCIPLINES: OrbitalDiscipline[] = [
  {
    id: 'seo',
    shortLabel: 'SEO',
    title: 'Search Growth',
    metric: '+310%',
    metricDesc: 'Avg. organic pipeline lift',
    category: 'search',
    slug: 'seo',
    angleDeg: -90,
    icon: Search,
  },
  {
    id: 'social',
    shortLabel: 'Social',
    title: 'Social Media',
    metric: '3.4x',
    metricDesc: 'Community engagement lift',
    category: 'creative',
    slug: 'social-media',
    angleDeg: -30,
    icon: Share2,
  },
  {
    id: 'branding',
    shortLabel: 'Brand',
    title: 'Branding & Design',
    metric: '100%',
    metricDesc: 'Bespoke visual identity',
    category: 'creative',
    slug: 'branding',
    angleDeg: 30,
    icon: Palette,
  },
  {
    id: 'paid-ads',
    shortLabel: 'Ads',
    title: 'Paid Media (PPC)',
    metric: '4.2x',
    metricDesc: 'Average return on ad spend',
    category: 'search',
    slug: 'paid-advertising',
    angleDeg: 90,
    icon: Target,
  },
  {
    id: 'web-dev',
    shortLabel: 'Web',
    title: 'Web Engineering',
    metric: '<1.2s',
    metricDesc: 'Sub-second load velocity',
    category: 'web',
    slug: 'website-development',
    angleDeg: 150,
    icon: Code2,
  },
  {
    id: 'strategy',
    shortLabel: 'Content',
    title: 'Content & Strategy',
    metric: '+45%',
    metricDesc: 'Long-term retention lift',
    category: 'web',
    slug: 'content-strategy',
    angleDeg: 210,
    icon: Zap,
  },
];

export const HeroGraphic: React.FC<HeroGraphicProps> = ({
  onSelectCategory,
  singlePageMode = false,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isAutoCycling, setIsAutoCycling] = useState<boolean>(true);
  const [pulseKey, setPulseKey] = useState<number>(0);
  const [tilt, setTilt] = useState<{ x: number; y: number; spotX: number; spotY: number; active: boolean }>({
    x: 0,
    y: 0,
    spotX: 50,
    spotY: 50,
    active: false,
  });

  const activeDiscipline = ORBITAL_DISCIPLINES[activeIndex];
  const ActiveIcon = activeDiscipline.icon;

  // Respect prefers-reduced-motion for auto-cycling
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsAutoCycling(false);
    }
  }, []);

  // Gentle auto-cycling when idle
  useEffect(() => {
    if (!isAutoCycling) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ORBITAL_DISCIPLINES.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isAutoCycling]);

  const handleSelectDiscipline = (idx: number) => {
    setActiveIndex(idx);
    setPulseKey((k) => k + 1);
  };

  const handleOrbClick = () => {
    setActiveIndex((prev) => (prev + 1) % ORBITAL_DISCIPLINES.length);
    setPulseKey((k) => k + 1);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    const clampedX = Math.max(0, Math.min(1, relX));
    const clampedY = Math.max(0, Math.min(1, relY));

    setTilt({
      x: (0.5 - clampedY) * 14,
      y: (clampedX - 0.5) * 14,
      spotX: clampedX * 100,
      spotY: clampedY * 100,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0, spotX: 50, spotY: 50, active: false });
  };

  const jumpToServiceSection = () => {
    if (onSelectCategory) {
      onSelectCategory(activeDiscipline.category);
    }
    const el = document.getElementById('services');
    if (el) {
      const headerOffset = 84;
      const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      window.history.replaceState(null, '', '#services');
    }
  };

  return (
    <div className="w-full max-w-[272px] sm:max-w-[430px] md:max-w-[450px] lg:max-w-[440px] xl:max-w-[490px] mx-auto sm:my-3 lg:my-0">
      {/* Interactive 3D Perspective Stage */}
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative w-full aspect-square flex items-center justify-center touch-manipulation select-none"
        style={{ perspective: '1000px' }}
      >
        {/* Dynamic Cursor / Touch Spotlight */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full pointer-events-none transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 0.9 : 0.45,
            background: `radial-gradient(circle at ${tilt.spotX}% ${tilt.spotY}%, rgba(248, 113, 113, 0.28), rgba(220, 38, 38, 0.08) 45%, transparent 72%)`,
          }}
        />

        {/* Tilting Concentric Layer */}
        <div
          className="relative w-full h-full flex items-center justify-center transition-transform duration-200 ease-out"
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Outer Orbit Ring (84% of square stage) */}
          <div
            className="absolute w-[84%] aspect-square rounded-full border border-white/20 pointer-events-none"
            aria-hidden="true"
          >
            {/* Active Angle Beam Arc */}
            <div
              className="absolute inset-[-1px] rounded-full transition-transform duration-500 ease-out"
              style={{
                transform: `rotate(${activeDiscipline.angleDeg + 90}deg)`,
                background:
                  'conic-gradient(from -24deg, rgba(248, 113, 113, 0.75) 0deg, rgba(248, 113, 113, 0.2) 38deg, transparent 58deg, transparent 360deg)',
                WebkitMask:
                  'radial-gradient(farthest-side, transparent calc(100% - 2.5px), #000 calc(100% - 1.5px))',
                mask: 'radial-gradient(farthest-side, transparent calc(100% - 2.5px), #000 calc(100% - 1.5px))',
              }}
            />
          </div>

          {/* Rotating Ambient Satellites Ring */}
          <div
            className={`absolute w-[74%] aspect-square rounded-full border border-white/10 pointer-events-none ${
              isAutoCycling ? 'animate-orbit' : ''
            }`}
            aria-hidden="true"
          >
            <span className="absolute top-[12%] left-[14%] w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#F87171] shadow-[0_0_16px_#EF4444]" />
            <span className="absolute bottom-[12%] right-[14%] w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#FCA5A5] shadow-[0_0_16px_#EF4444]" />
          </div>

          {/* Inner Dashed Orbit Ring */}
          <div
            className={`absolute w-[58%] aspect-square rounded-full border border-dashed border-white/25 pointer-events-none ${
              isAutoCycling ? 'animate-orbit-reverse' : ''
            }`}
            aria-hidden="true"
          />

          {/* Interactive 6 Orbital Discipline Nodes */}
          {ORBITAL_DISCIPLINES.map((item, idx) => {
            const Icon = item.icon;
            const isSelected = idx === activeIndex;
            const rad = (item.angleDeg * Math.PI) / 180;
            // 42% radius matches the 84% outer ring perfectly across all screen sizes
            const leftPct = 50 + 42 * Math.cos(rad);
            const topPct = 50 + 42 * Math.sin(rad);
            const nodeStyle = {
              left: `${leftPct}%`,
              top: `${topPct}%`,
              transform: 'translate(-50%, -50%) translateZ(40px)',
            };
            const nodeClass = `absolute z-40 min-w-[40px] min-h-[40px] px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-full flex items-center justify-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs font-bold transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FCA5A5] ${
              isSelected
                ? 'bg-[#DC2626] text-white border border-[#FCA5A5] shadow-[0_0_24px_rgba(239, 68, 68,0.65)] scale-105 sm:scale-110'
                : 'bg-[#131B26]/95 text-white/85 border border-white/20 hover:bg-[#2D161C] hover:text-white hover:border-[#F87171]/60'
            }`;

            if (singlePageMode) {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    handleSelectDiscipline(idx);
                    setIsAutoCycling(false);
                    jumpToServiceSection();
                  }}
                  onMouseEnter={() => {
                    if (tilt.active) handleSelectDiscipline(idx);
                  }}
                  aria-label={`${item.title} (${item.metric})`}
                  aria-pressed={isSelected}
                  style={nodeStyle}
                  className={nodeClass}
                >
                  <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                  <span className="whitespace-nowrap">{item.shortLabel}</span>
                </button>
              );
            }

            return (
              <Link
                key={item.id}
                to={`/services/${item.slug}`}
                onClick={() => {
                  handleSelectDiscipline(idx);
                  setIsAutoCycling(false);
                }}
                onMouseEnter={() => {
                  if (tilt.active) handleSelectDiscipline(idx);
                }}
                aria-label={`Open ${item.title} page`}
                style={nodeStyle}
                className={nodeClass}
              >
                <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                <span className="whitespace-nowrap">{item.shortLabel}</span>
              </Link>
            );
          })}

          {/* Central Morphing Brand Orb (Clickable to Cycle Disciplines) */}
          <button
            type="button"
            onClick={handleOrbClick}
            aria-label={`Appeereo Interactive Growth Hub. Currently showing ${activeDiscipline.title}. Click to cycle disciplines.`}
            className="group relative z-10 w-[40%] aspect-square rounded-[40%_60%_55%_45%] border border-white/35 bg-gradient-to-br from-[#EF4444] via-[#DC2626] to-[#991B1B] shadow-[inset_0_0_30px_rgba(255,255,255,0.25),0_25px_70px_rgba(0,0,0,0.45)] flex flex-col items-center justify-center animate-morph p-3 sm:p-5 cursor-pointer hover:scale-[1.04] active:scale-[0.97] transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FCA5A5]"
            style={{ transform: 'translateZ(36px)' }}
          >
            {/* Pulse Ripple on Discipline Change */}
            <span
              key={pulseKey}
              aria-hidden="true"
              className="absolute inset-0 rounded-full border-2 border-[#FCA5A5]/60 animate-orb-ripple pointer-events-none"
            />

            <img
              src="/assets/aistudio/logo-white-transparent.png"
              alt="Appeereo Official Monogram Logo"
              className="w-[52%] h-[52%] object-contain drop-shadow-[0_8px_20px_rgba(0,0,0,0.35)] filter brightness-110 group-hover:scale-105 transition-transform"
            />
            <span className="mt-1 text-[10px] sm:text-xs font-bold tracking-wide text-white/95 bg-black/25 px-2 py-0.5 rounded-full border border-white/15 whitespace-nowrap">
              {activeDiscipline.metric}
            </span>
          </button>

          {/* Desktop/Tablet Floating Card Top-Right (Hidden on <640px to prevent overlap) */}
          <div
            className="hidden sm:flex absolute -top-4 -right-4 lg:-right-6 z-30 items-center gap-3 p-3.5 rounded-2xl bg-[#131A25]/92 border border-white/20 backdrop-blur-md shadow-2xl animate-float-card-top max-w-[215px]"
            style={{ transform: 'translateZ(24px)' }}
          >
            <div className="w-9 h-9 rounded-xl bg-[#DC2626] flex items-center justify-center text-white shrink-0 shadow-sm">
              <ActiveIcon className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <strong className="text-xs sm:text-sm font-semibold text-white leading-tight truncate">
                  {activeDiscipline.title}
                </strong>
              </div>
              <small className="block text-[11px] text-white/70 mt-0.5 truncate">
                {activeDiscipline.metric} · {activeDiscipline.metricDesc}
              </small>
              {singlePageMode ? (
                <button
                  type="button"
                  onClick={jumpToServiceSection}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#FCA5A5] hover:text-white mt-1 transition-colors cursor-pointer"
                >
                  <span>Explore service</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              ) : (
                <Link
                  to={`/services/${activeDiscipline.slug}`}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#FCA5A5] hover:text-white mt-1 transition-colors"
                >
                  <span>Open scope</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              )}
            </div>
          </div>

          {/* Desktop/Tablet Floating Card Bottom-Left (Hidden on <640px to prevent overlap) */}
          <div
            className="hidden sm:flex absolute -bottom-4 -left-4 lg:-left-6 z-30 items-center gap-3 p-3.5 rounded-2xl bg-[#131A25]/92 border border-white/20 backdrop-blur-md shadow-2xl animate-float-card-bottom max-w-[220px]"
            style={{ transform: 'translateZ(24px)' }}
          >
            <button
              type="button"
              onClick={() => setIsAutoCycling((v) => !v)}
              aria-label={isAutoCycling ? 'Pause orbital rotation' : 'Resume orbital rotation'}
              className="w-9 h-9 rounded-xl bg-[#EF4444]/20 border border-[#EF4444]/40 hover:bg-[#EF4444] flex items-center justify-center text-[#FCA5A5] hover:text-white shrink-0 transition-colors cursor-pointer"
              title={isAutoCycling ? 'Pause auto-cycle' : 'Resume auto-cycle'}
            >
              {isAutoCycling ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <div className="min-w-0">
              <strong className="block text-xs sm:text-sm font-semibold text-white leading-tight">
                Ideas in motion
              </strong>
              <button
                type="button"
                onClick={jumpToServiceSection}
                className="inline-flex items-center gap-1 text-[11px] text-[#FCA5A5] hover:text-white font-semibold mt-0.5 cursor-pointer transition-colors"
              >
                <span>Filter {activeDiscipline.shortLabel} in services</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Interactive Deck (Zero overlap on <640px) */}
      <div className="grid grid-cols-1 gap-2.5 mt-4 sm:hidden">
        <div className="flex items-center justify-between gap-2.5 p-3 rounded-xl bg-[#131A25]/95 border border-white/15 shadow-lg">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-[#DC2626] flex items-center justify-center text-white shrink-0">
              <ActiveIcon className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <strong className="block text-xs font-semibold text-white truncate">
                {activeDiscipline.title}
              </strong>
              <small className="block text-[11px] text-white/70 truncate">
                {activeDiscipline.metric} · {activeDiscipline.metricDesc}
              </small>
            </div>
          </div>
          {singlePageMode ? (
            <button
              type="button"
              onClick={jumpToServiceSection}
              className="shrink-0 w-9 h-9 rounded-lg bg-white/10 hover:bg-[#DC2626] flex items-center justify-center text-[#FCA5A5] hover:text-white transition-colors cursor-pointer"
              aria-label={`View ${activeDiscipline.title} details`}
            >
              <ArrowUpRight className="w-4 h-4" />
            </button>
          ) : (
            <Link
              to={`/services/${activeDiscipline.slug}`}
              className="shrink-0 w-9 h-9 rounded-lg bg-white/10 hover:bg-[#DC2626] flex items-center justify-center text-[#FCA5A5] hover:text-white transition-colors"
              aria-label={`View ${activeDiscipline.title} details`}
            >
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        <div className="flex items-center justify-between gap-2.5 p-3 rounded-xl bg-[#131A25]/95 border border-white/15 shadow-lg">
          <button
            type="button"
            onClick={() => setIsAutoCycling((v) => !v)}
            className="flex items-center gap-2 text-left min-w-0 cursor-pointer"
          >
            <span className="w-9 h-9 rounded-lg bg-[#EF4444]/20 border border-[#EF4444]/35 flex items-center justify-center text-[#FCA5A5] shrink-0">
              {isAutoCycling ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </span>
            <span className="min-w-0">
              <strong className="block text-xs font-semibold text-white truncate">
                Ideas in motion
              </strong>
              <small className="block text-[11px] text-white/65 truncate">
                {isAutoCycling ? 'Tap node or pause' : 'Paused · Tap to play'}
              </small>
            </span>
          </button>
          <button
            type="button"
            onClick={jumpToServiceSection}
            className="shrink-0 px-2.5 py-2 rounded-lg bg-[#DC2626] text-white text-[11px] font-bold whitespace-nowrap cursor-pointer"
          >
            Explore
          </button>
        </div>
      </div>
    </div>
  );
};
