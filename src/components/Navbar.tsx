import {useState} from 'react';
import {Menu, Phone, X} from 'lucide-react';
import {STORE_INFO} from '../data/storeData';

const NAV_LINKS = [
  {label: 'Kategoriler', href: '#kategoriler'},
  {label: 'Toptan Satış', href: '#toptan-perakende'},
  {label: 'Mağaza', href: '#magaza-ozeti'},
  {label: 'İletişim', href: '#iletisim'},
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E6EC] bg-[#F7F8FA]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#ust"
          className="font-display text-2xl font-semibold tracking-tight text-[#16212C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3A5C]"
        >
          {STORE_INFO.brandName}
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          aria-label="Ana gezinme"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#516072]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#16212C] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#1B3A5C] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3A5C]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={STORE_INFO.phoneHref}
            className="hidden sm:inline-flex items-center gap-2 rounded-md bg-[#1B3A5C] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#142C47] whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3A5C]"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{STORE_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#E2E6EC] bg-white text-[#16212C] transition-colors hover:bg-[#EFF2F6] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3A5C]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E2E6EC] bg-white px-6 py-4 md:hidden">
          <nav aria-label="Mobil gezinme" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 items-center text-sm font-medium text-[#16212C] transition-colors hover:text-[#1B3A5C]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={STORE_INFO.phoneHref}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#1B3A5C] px-4 py-2.5 text-sm font-semibold text-white tabular-nums"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Hemen Ara: {STORE_INFO.phoneDisplay}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
