import googlePlayBadge from '../../../assets/images/google-play.png';
import appleStoreBadge from '../../../assets/images/apple.png';

/**
 * Reusable Google Play Store & Apple App Store image CTA buttons
 * with explicit "Coming Soon" badges until public store rollout completes.
 */
export default function StoreBadgeCTAs({
  onSelectStore,
  size = 'md',
  surface = 'dark',
  className = '',
}) {
  const heightClass =
    size === 'sm'
      ? 'h-11 sm:h-12'
      : size === 'lg'
        ? 'h-[52px] sm:h-14'
        : 'h-12 sm:h-[52px]';

  const ringClass =
    surface === 'light'
      ? 'ring-1 ring-slate-900/15 hover:ring-[#019934] shadow-md'
      : 'ring-1 ring-white/25 hover:ring-[#8CFA92] shadow-[0_10px_28px_-6px_rgba(0,0,0,0.55)]';

  const stores = [
    {
      id: 'google-play',
      name: 'Google Play Store',
      img: googlePlayBadge,
      alt: 'Get it on Google Play — Coming Soon',
    },
    {
      id: 'app-store',
      name: 'Apple App Store',
      img: appleStoreBadge,
      alt: 'Available on the App Store — Coming Soon',
    },
  ];

  return (
    <div className={`flex flex-wrap items-center gap-4 pt-2 ${className}`}>
      {stores.map((store) => (
        <button
          key={store.id}
          type="button"
          onClick={() => onSelectStore?.(store.id)}
          title={`${store.name} — Coming Soon`}
          className={`group relative inline-flex items-center justify-center rounded-xl bg-transparent p-0 transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#33CC33] ${ringClass}`}
        >
          <img
            src={store.img}
            alt={store.alt}
            className={`${heightClass} w-auto rounded-xl object-contain select-none`}
          />
          <span className="absolute -top-3 right-1.5 rounded-full bg-[#8CFA92] px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#002106] shadow-sm ring-2 ring-[#002106] group-hover:bg-white transition-colors">
            Coming Soon
          </span>
        </button>
      ))}
    </div>
  );
}
