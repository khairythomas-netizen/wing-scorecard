import { CompassIcon, HomeIcon, ListIcon, PlusIcon, UserIcon } from './Icons';

export type TabId = 'feed' | 'discover' | 'rate' | 'rankings' | 'profile';

/** The tab a cold start lands on. Rating a wing is what the app is for. */
export const DEFAULT_TAB: TabId = 'rate';

export function isTabId(value: unknown): value is TabId {
  return (
    value === 'feed' ||
    value === 'discover' ||
    value === 'rate' ||
    value === 'rankings' ||
    value === 'profile'
  );
}

const TABS: { id: TabId; label: string; Icon: typeof HomeIcon }[] = [
  { id: 'feed', label: 'Feed', Icon: HomeIcon },
  { id: 'discover', label: 'Discover', Icon: CompassIcon },
  { id: 'rate', label: 'Rate', Icon: PlusIcon },
  { id: 'rankings', label: 'Rankings', Icon: ListIcon },
  { id: 'profile', label: 'Profile', Icon: UserIcon },
];

export function BottomNav({ active, onChange }: { active: TabId; onChange: (tab: TabId) => void }) {
  return (
    <nav
      aria-label="Primary"
      // transform-gpu + will-change: transform promotes the nav to its own
      // compositor layer, which keeps it genuinely pinned on iOS Safari and
      // iOS PWA where fixed + backdrop-filter otherwise drifts with scroll.
      // The -translate-x-1/2 already forces a transform; translateZ(0) makes
      // the layer explicit so Safari treats it as GPU-composited rather than
      // re-rasterising with each frame of the scrolled content beneath it.
      style={{ transform: 'translate3d(-50%, 0, 0)', willChange: 'transform' }}
      className="safe-bottom fixed bottom-0 left-1/2 z-50 grid h-[calc(60px+var(--safe-bottom))] w-full max-w-[600px] grid-cols-5 content-start border-t border-line bg-[var(--glass)] px-2 pt-1.5 backdrop-blur-xl"
    >
      {TABS.map(({ id, label, Icon }) => {
        const on = active === id;
        // Rate is the primary action, so it sits proud of the bar.
        const isRate = id === 'rate';
        return (
          <button
            key={id}
            onClick={() => onChange(id)}
            aria-current={on ? 'page' : undefined}
            className={`grid place-items-center gap-0.5 pb-2 text-[9px] font-bold ${
              on && !isRate ? 'text-text' : 'text-muted'
            }`}
          >
            {isRate ? (
              <span
                className={`-mt-4 grid h-[42px] w-[42px] place-items-center rounded-[14px] bg-gradient-to-br from-orange to-gold text-white shadow-glow transition-transform ${
                  on ? 'scale-105' : ''
                }`}
              >
                <Icon className="h-6 w-6" />
              </span>
            ) : (
              <Icon className="h-[22px] w-[22px]" />
            )}
            <span className={isRate && on ? 'text-text' : undefined}>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
