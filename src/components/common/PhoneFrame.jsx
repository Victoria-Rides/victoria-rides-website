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
  size = 'md',
  eager = false,
  onClick,
}) {
  const isHero = size === 'hero';
  const isCompact = size === 'compact';
  const shellWidth = isCompact
    ? 'w-[118px] sm:w-[134px] xl:w-[148px]'
    : isHero
      ? 'w-[140px] sm:w-[164px] xl:w-[182px]'
      : 'w-full max-w-[235px] sm:max-w-[252px]';
  const shellShape = isCompact
    ? 'rounded-[1.65rem] p-[5px] shadow-[0_22px_50px_-10px_rgba(0,0,0,0.78)]'
    : isHero
      ? 'rounded-[1.9rem] p-[6px] shadow-[0_24px_55px_-12px_rgba(0,0,0,0.75)]'
      : 'rounded-[2.6rem] p-[9px] shadow-[0_28px_65px_-14px_rgba(0,0,0,0.65)]';
  const viewportShape = isCompact
    ? 'rounded-[1.3rem]'
    : isHero
      ? 'rounded-[1.5rem]'
      : 'rounded-[2.05rem]';
  const notchShape = isCompact
    ? 'top-1.5 w-11 h-2.5 px-1.5'
    : isHero
      ? 'top-2 w-14 h-3 px-2'
      : 'top-2.5 w-20 h-4 px-2.5 py-1';
  const homeBarShape = isCompact
    ? 'bottom-1 h-[2.5px] w-11'
    : isHero
      ? 'bottom-1 h-[3px] w-14'
      : 'bottom-1.5 h-1 w-20';
  const sideBtnLeft1 = isCompact
    ? 'top-11 h-5'
    : isHero
      ? 'top-14 h-6'
      : 'top-20 h-9';
  const sideBtnLeft2 = isCompact
    ? 'top-[4.35rem] h-5'
    : isHero
      ? 'top-[5.5rem] h-6'
      : 'top-32 h-9';
  const sideBtnRight = isCompact
    ? 'top-12 h-7'
    : isHero
      ? 'top-16 h-8'
      : 'top-24 h-12';

  const frameContent = (
    <div
      className={`relative ${shellWidth} ${shellShape} bg-[#0B1215] ring-1 ring-white/25 transition-transform duration-300`}
    >
      {/* Subtle Metallic Side Buttons */}
      <div
        aria-hidden="true"
        className={`absolute -left-[3px] ${sideBtnLeft1} w-[3px] rounded-l-sm bg-slate-600/80`}
      />
      <div
        aria-hidden="true"
        className={`absolute -left-[3px] ${sideBtnLeft2} w-[3px] rounded-l-sm bg-slate-600/80`}
      />
      <div
        aria-hidden="true"
        className={`absolute -right-[3px] ${sideBtnRight} w-[3px] rounded-r-sm bg-slate-600/80`}
      />

      {/* Inner Display Viewport */}
      <div
        className={`relative overflow-hidden ${viewportShape} ${screenBg} aspect-[9/19.1] ring-1 ring-black/60`}
      >
        {/* Dynamic Island / Speaker Notch */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 z-20 flex -translate-x-1/2 items-center justify-end gap-1.5 rounded-full bg-black/90 ring-1 ring-white/15 ${notchShape}`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-slate-700" />
        </div>

        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          className="h-full w-full object-cover object-center select-none"
        />

        {/* Bottom Home Indicator Pill */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 rounded-full bg-white/40 ${homeBarShape}`}
        />
      </div>
    </div>
  );

  return (
    <div className={`flex flex-col items-center ${className}`}>
      {onClick ? (
        <button
          type="button"
          onClick={onClick}
          aria-label={alt}
          className="group focus:outline-none focus:ring-2 focus:ring-[#8CFA92] rounded-[1.9rem] text-left cursor-pointer"
        >
          {frameContent}
        </button>
      ) : (
        frameContent
      )}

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
