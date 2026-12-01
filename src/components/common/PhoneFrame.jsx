/**
 * Sleek smartphone device frame component for presenting real mobile app UI screenshots.
 */
export default function PhoneFrame({
  src,
  alt,
  badge,
  title,
  subtitle,
  className = '',
  screenBg = 'bg-[#002106]',
}) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      {/* Phone Outer Hardware Shell */}
      <div className="relative w-full max-w-[235px] sm:max-w-[252px] rounded-[2.6rem] bg-[#0B1215] p-[9px] shadow-[0_28px_65px_-14px_rgba(0,0,0,0.65)] ring-1 ring-white/25">
        {/* Subtle Metallic Side Buttons */}
        <div
          aria-hidden="true"
          className="absolute -left-[3px] top-20 h-9 w-[3px] rounded-l-sm bg-slate-600/80"
        />
        <div
          aria-hidden="true"
          className="absolute -left-[3px] top-32 h-9 w-[3px] rounded-l-sm bg-slate-600/80"
        />
        <div
          aria-hidden="true"
          className="absolute -right-[3px] top-24 h-12 w-[3px] rounded-r-sm bg-slate-600/80"
        />

        {/* Inner Display Viewport */}
        <div
          className={`relative overflow-hidden rounded-[2.05rem] ${screenBg} aspect-[9/19.1] ring-1 ring-black/60`}
        >
          {/* Dynamic Island / Speaker Notch */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-2.5 z-20 flex -translate-x-1/2 items-center justify-end gap-1.5 rounded-full bg-black/90 px-2.5 py-1 ring-1 ring-white/15 w-20 h-4"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-slate-700" />
          </div>

          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="h-full w-full object-cover object-center select-none"
          />

          {/* Bottom Home Indicator Pill */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1.5 left-1/2 z-20 h-1 w-20 -translate-x-1/2 rounded-full bg-white/40"
          />
        </div>
      </div>

      {/* Caption Card Beneath Phone */}
      {(badge || title || subtitle) && (
        <div className="mt-4 text-center max-w-[240px]">
          {badge && (
            <span className="inline-block rounded-full bg-white/15 border border-white/15 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#8CFA92]">
              {badge}
            </span>
          )}
          {title && (
            <h3 className="mt-1.5 text-sm font-extrabold text-white">{title}</h3>
          )}
          {subtitle && (
            <p className="mt-0.5 text-xs text-emerald-100/80 leading-snug">
              {subtitle}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
