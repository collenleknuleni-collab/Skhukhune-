import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';
import { buildWhatsAppUrl } from '../utils/orderEnquiry';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#runner-services', label: 'Services' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#how-to-order', label: 'How to Order' },
  { href: '#order-form', label: 'Order Enquiry' },
] as const;

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const generalWhatsAppUrl = buildWhatsAppUrl(
    BUSINESS_CONFIG.contact.whatsappNumber,
    'Hello Exclusive Thumamina, I would like to enquire about placing an order.',
  );

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#C9A96E]/20 bg-[#111110]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-serif text-xl font-semibold tracking-[0.08em] text-[#F7F4EE] uppercase whitespace-nowrap shrink-0 transition-colors hover:text-[#C9A96E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A96E]"
        >
          Exclusive Thumamina
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#CFC9BE] whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#C9A96E] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A96E]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={generalWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#C9A96E] px-4 py-2 text-xs font-semibold tracking-wide text-[#111110] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#D8BC88] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A96E]"
          >
            Order on WhatsApp
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#C9A96E]/35 text-[#F7F4EE] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A96E] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#111110] px-5 py-5 lg:hidden"
        >
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-md px-2 py-2.5 text-base font-medium text-[#F7F4EE] transition-colors hover:bg-white/5 hover:text-[#C9A96E]"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#schedule"
                onClick={() => setMobileOpen(false)}
                className="block rounded-md px-2 py-2.5 text-base font-medium text-[#F7F4EE] transition-colors hover:bg-white/5 hover:text-[#C9A96E]"
              >
                Weekly Schedule
              </a>
            </li>
            <li>
              <a
                href="#delivery"
                onClick={() => setMobileOpen(false)}
                className="block rounded-md px-2 py-2.5 text-base font-medium text-[#F7F4EE] transition-colors hover:bg-white/5 hover:text-[#C9A96E]"
              >
                Delivery Options
              </a>
            </li>
            <li>
              <a
                href="#policies"
                onClick={() => setMobileOpen(false)}
                className="block rounded-md px-2 py-2.5 text-base font-medium text-[#F7F4EE] transition-colors hover:bg-white/5 hover:text-[#C9A96E]"
              >
                Customer Policies
              </a>
            </li>
            <li>
              <a
                href="#portfolio"
                onClick={() => setMobileOpen(false)}
                className="block rounded-md px-2 py-2.5 text-base font-medium text-[#F7F4EE] transition-colors hover:bg-white/5 hover:text-[#C9A96E]"
              >
                Business Portfolio
              </a>
            </li>
          </ul>
          <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4">
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#C9A96E] px-5 py-2.5 text-sm font-semibold text-[#111110] transition-colors hover:bg-[#D8BC88]"
            >
              Order on WhatsApp
            </a>
            <a
              href={BUSINESS_CONFIG.contact.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#F7F4EE]/30 px-5 py-2.5 text-sm font-medium text-[#F7F4EE] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E]"
            >
              Visit Facebook Page
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
