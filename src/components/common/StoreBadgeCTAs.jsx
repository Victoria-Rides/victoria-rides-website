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
      ? 'h-10 sm:h-11'
      : size === 'lg'
        ? 'h-12 sm:h-14'
        : 'h-11 sm:h-12';

  const cardSurface =
    surface === 'light'
      ? 'bg-slate-950 border-slate-800/80 hover:border-[#019934]'
      : 'bg-black/75 border-white/20 hover:border-[#8CFA92]';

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
    <div className={`flex flex-wrap items-center gap-3.5 ${className}`}>
      {stores.map((store) => (
        <button
          key={store.id}
          type="button"
          onClick={() => onSelectStore?.(store.id)}
          title={`${store.name} — Coming Soon`}
          className={`group relative inline-flex items-center justify-center rounded-xl border px-1.5 py-1 shadow-md transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#33CC33] ${cardSurface}`}
        >
          <img
            src={store.img}
            alt={store.alt}
            className={`${heightClass} w-auto rounded-lg object-contain select-none`}
          />
          <span className="absolute -top-2.5 -right-2 rounded-full bg-[#8CFA92] px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#002106] shadow-sm ring-2 ring-[#002106] group-hover:bg-white transition-colors">
            Coming Soon
          </span>
        </button>
      ))}
    </div>
  );
}
