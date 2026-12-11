import { Link, useRouter } from '../lib/router';
import { CONSOLE_TABS } from '../utils/routes';

export function ConsoleSubNav() {
  const { route } = useRouter();

  return (
    <nav
      aria-label="Developer Console Sections"
      className="flex flex-wrap items-center gap-6 border-b border-[#1F212D]"
    >
      {CONSOLE_TABS.map((tab) => {
        const active = route.page === tab.page;
        return (
          <Link
            key={tab.path}
            to={tab.path}
            aria-current={active ? 'page' : undefined}
            className={`relative pb-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              active ? 'text-[#F5F5F7]' : 'text-[#71717A] hover:text-[#A1A1AA]'
            }`}
          >
            {tab.label}
            {active && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2px] bg-[#8B5CF6]"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
