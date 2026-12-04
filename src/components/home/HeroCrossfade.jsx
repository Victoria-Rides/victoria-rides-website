import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { HERO_SLIDES } from '../../data/heroSlides';
import PhoneFrame from '../common/PhoneFrame';
import StoreBadgeCTAs from '../common/StoreBadgeCTAs';
import driverScreen1 from '../../../assets/images/driver-1.jpeg';
import riderScreen2 from '../../../assets/images/rider-2.jpeg';

const SLIDE_INTERVAL_MS = 5500;

export default function HeroCrossfade({ onOpenDownload }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Preload all 5 slides on mount so crossfade transitions have zero flicker.
  useEffect(() => {
    HERO_SLIDES.forEach((slide) => {
      const img = new Image();
      img.src = slide.src;
    });
  }, []);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [paused]);

  const activeSlide = HERO_SLIDES[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      aria-label="VT Rides showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative min-h-[88vh] w-full overflow-hidden bg-slate-950 flex items-center"
    >
      {/* Smooth Crossfade Background Engine */}
      <AnimatePresence mode="sync">
        <motion.div
          key={activeSlide.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <img
            src={activeSlide.src}
            alt={activeSlide.alt}
            style={{ objectPosition: activeSlide.objectPosition }}
            className="h-full w-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Directional high-contrast gradient overlay + subtle emerald tint */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/30"
      />

      {/* Foreground Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 xl:col-span-7 space-y-6">
            {/* Dynamic Slide Theme Pill */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 rounded-full border border-[#8CFA92]/30 bg-[#002106]/80 backdrop-blur-md px-3.5 py-1.5 text-xs font-bold text-[#8CFA92]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#33CC33]" />
                <span>{activeSlide.pill}</span>
              </motion.div>
            </AnimatePresence>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
              Smarter City Rides.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#33CC33] via-[#8CFA92] to-amber-300">
                Built on Trust.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
              VT Rides connects passengers across Nigerian cities with
              KYC-verified Captains, instant parcel delivery, upfront backend
              Naira fares, and seamless Paystack wallet payments.
            </p>

            {/* Dual Primary CTAs */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onOpenDownload('rider')}
                className="inline-flex items-center justify-center gap-3 rounded-2xl bg-[#019934] px-6 py-4 text-sm sm:text-base font-extrabold text-white shadow-emerald-glow hover:bg-[#33CC33] hover:text-[#002106] transition-all"
              >
                <span>Get the Rider App</span>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-black/20 px-2 py-0.5 text-[11px] font-semibold">
                  Coming Soon
                </span>
              </button>

              <Link
                to="/drivers"
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl border border-white/25 bg-white/10 backdrop-blur-md px-6 py-4 text-sm sm:text-base font-bold text-white hover:bg-white hover:text-slate-950 transition-all"
              >
                <span>Drive &amp; Earn</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Store Quick-Badges */}
            <div className="flex flex-wrap items-center gap-4 pt-3 text-xs text-slate-300">
              <StoreBadgeCTAs
                size="sm"
                surface="dark"
                onSelectStore={() => onOpenDownload('rider')}
              />
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <ShieldCheck className="h-4 w-4 text-[#33CC33]" />
                <span>24/7 VT Rides Shield™ Active</span>
              </span>
            </div>
          </div>

          {/* Superimposed Phone Apps + Live Slide Contextual Card & Controls */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-end gap-6">
            {/* Dual Overlapping Phone Mockups Superimposed Over Hero Slideshow */}
            <div className="relative flex items-center justify-center pt-1 pb-2">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-full bg-[#33CC33]/25 blur-3xl"
              />
              <div className="relative flex items-end justify-center">
                <div className="relative z-20 -mr-7 sm:-mr-8 transform -rotate-6 translate-y-2 transition-transform duration-300 hover:rotate-0 hover:z-30">
                  <PhoneFrame
                    size="hero"
                    eager
                    src={riderScreen2}
                    alt="VT Rides Rider mobile app showing live driver arrival screen"
                    screenBg="bg-slate-900"
                    onClick={() => onOpenDownload('rider')}
                  />
                  <span className="pointer-events-none absolute -bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#002106]/95 border border-[#8CFA92]/40 px-2.5 py-0.5 text-[10px] font-extrabold text-[#8CFA92] shadow-lg">
                    VT Rides App
                  </span>
                </div>

                <div className="relative z-10 transform rotate-6 -translate-y-2 transition-transform duration-300 hover:rotate-0 hover:z-30">
                  <PhoneFrame
                    size="hero"
                    eager
                    src={driverScreen1}
                    alt="VT Rides Driver mobile app splash screen"
                    screenBg="bg-[#002106]"
                    onClick={() => onOpenDownload('driver')}
                  />
                  <span className="pointer-events-none absolute -bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-slate-950/95 border border-white/25 px-2.5 py-0.5 text-[10px] font-extrabold text-white shadow-lg">
                    Driver App
                  </span>
                </div>
              </div>
            </div>

            <div className="w-full max-w-sm flex flex-col items-center lg:items-end space-y-3.5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.45 }}
                  className="w-full rounded-2xl border border-white/15 bg-slate-950/75 backdrop-blur-md p-4 sm:p-5 text-white shadow-2xl"
                >
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#8CFA92] mb-1.5">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#33CC33]" />
                      Feature Spotlight
                    </span>
                    <span className="text-slate-400">
                      0{index + 1} / 0{HERO_SLIDES.length}
                    </span>
                  </div>
                  <h2 className="text-base font-extrabold text-white">
                    {activeSlide.captionTitle}
                  </h2>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    {activeSlide.captionDetail}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Manual Slide Controls & Subtle Progress Indicators */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 rounded-full bg-slate-950/70 backdrop-blur-md border border-white/10 px-3 py-2">
                  {HERO_SLIDES.map((s, i) => {
                    const isActive = i === index;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setIndex(i)}
                        aria-label={`View slide ${i + 1}: ${s.captionTitle}`}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          isActive
                            ? 'w-8 bg-[#33CC33]'
                            : 'w-2 bg-white/35 hover:bg-white/60'
                        }`}
                      />
                    );
                  })}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous hero slide"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-slate-950/70 text-white hover:bg-[#019934] hover:border-[#019934] transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next hero slide"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-slate-950/70 text-white hover:bg-[#019934] hover:border-[#019934] transition-colors"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
