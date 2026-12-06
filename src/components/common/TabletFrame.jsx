/**
 * Sleek portrait tablet device frame component for showcasing app screens alongside PhoneFrame.
 */
export default function TabletFrame({
  src,
  alt,
  badge,
  title,
  subtitle,
  className = '',
  screenBg = 'bg-[#FBF9F8]',
  imageClassName = 'h-full w-full object-fill select-none',
  imageStyle,
  eager = false,
  onClick,
}) {
  const frameContent = (
    <div className="relative w-[240px] sm:w-[275px] lg:w-[295px] xl:w-[315px] rounded-[1.6rem] sm:rounded-[1.9rem] p-[9px] sm:p-[11px] bg-[#0B1215] ring-1 ring-white/25 shadow-[0_34px_80px_-14px_rgba(0,0,0,0.82)] transition-transform duration-300">
      {/* Subtle Top & Side Hardware Buttons */}
      <div
        aria-hidden="true"
        className="absolute right-8 -top-[3px] h-[3px] w-10 rounded-t-sm bg-slate-600/80"
      />
      <div
        aria-hidden="true"
        className="absolute -right-[3px] top-16 h-8 w-[3px] rounded-r-sm bg-slate-600/80"
      />
      <div
        aria-hidden="true"
        className="absolute -right-[3px] top-[6.5rem] h-8 w-[3px] rounded-r-sm bg-slate-600/80"
      />

      {/* Top Bezel Camera Dot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[4px] sm:top-[5px] left-1/2 z-20 -translate-x-1/2 flex items-center gap-1"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-slate-700 ring-1 ring-white/15" />
      </div>

      {/* Inner Display Viewport */}
      <div
        className={`relative overflow-hidden rounded-[1.1rem] sm:rounded-[1.25rem] ${screenBg} aspect-[9/14] ring-1 ring-black/60`}
      >
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          style={imageStyle}
          className={imageClassName}
        />

        {/* Bottom Home Indicator Pill */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1.5 left-1/2 z-20 h-1 w-24 -translate-x-1/2 rounded-full bg-slate-900/35"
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
          className="group focus:outline-none focus:ring-2 focus:ring-[#8CFA92] rounded-[1.75rem] text-left cursor-pointer"
        >
          {frameContent}
        </button>
      ) : (
        frameContent
      )}

      {(badge || title || subtitle) && (
        <div className="mt-4 text-center max-w-[260px]">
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
