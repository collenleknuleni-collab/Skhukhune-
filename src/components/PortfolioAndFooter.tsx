import { ArrowRight } from 'lucide-react';
import { BUSINESS_CONFIG, CONFIRMED_VENTURES } from '../data/businessConfig';
import { buildWhatsAppUrl } from '../utils/orderEnquiry';

export function PortfolioSection() {
  const isSingleVenture = CONFIRMED_VENTURES.length === 1;

  return (
    <section id="portfolio" className="scroll-mt-20 bg-[#F7F4EE] py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-[#7D5F29] uppercase">
            Entrepreneurial Portfolio
          </p>
          <h2 className="font-serif text-3xl leading-[1.15] font-semibold text-[#141413] sm:text-4xl">
            More Than One Business. One Vision.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4A4741]">
            Exclusive Thumamina is structured as a growing portfolio of businesses. Confirmed
            ventures currently active under the brand are presented below.
          </p>
        </div>

        <div
          className={
            isSingleVenture
              ? 'mt-10'
              : 'mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'
          }
        >
          {CONFIRMED_VENTURES.map((venture) => (
            <article
              key={venture.id}
              className={
                isSingleVenture
                  ? 'grid grid-cols-1 overflow-hidden rounded-xl border border-[#141413]/10 bg-white transition-all duration-200 hover:border-[#7D5F29]/45 lg:grid-cols-12'
                  : 'flex flex-col overflow-hidden rounded-xl border border-[#141413]/10 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#7D5F29]/45'
              }
            >
              <div
                className={
                  isSingleVenture
                    ? 'overflow-hidden bg-[#1B1A18] lg:col-span-5'
                    : 'overflow-hidden bg-[#1B1A18]'
                }
              >
                <img
                  src={venture.imageSrc}
                  alt={venture.imageAlt}
                  referrerPolicy="no-referrer"
                  className={
                    isSingleVenture
                      ? 'aspect-[16/10] w-full object-cover transition-transform duration-300 hover:scale-[1.03] lg:h-full'
                      : 'aspect-[16/10] w-full object-cover transition-transform duration-300 hover:scale-[1.03]'
                  }
                />
              </div>
              <div
                className={
                  isSingleVenture
                    ? 'flex flex-col justify-center p-7 sm:p-10 lg:col-span-7'
                    : 'flex flex-1 flex-col p-6'
                }
              >
                <p className="text-xs font-semibold tracking-[0.14em] text-[#7D5F29] uppercase">
                  {venture.category}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#141413] sm:text-3xl">
                  {venture.name}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#4A4741] sm:text-base">
                  {venture.description}
                </p>
                <div className="mt-6">
                  <a
                    href={venture.targetSection}
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md bg-[#111110] px-5 py-2.5 text-sm font-semibold text-[#F7F4EE] whitespace-nowrap shrink-0 transition-colors hover:bg-[#272522] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D5F29]"
                  >
                    {venture.ctaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(
    BUSINESS_CONFIG.contact.whatsappNumber,
    'Hello Exclusive Thumamina, I would like to enquire about placing an order.',
  );

  return (
    <footer className="border-t border-[#C9A96E]/20 bg-[#111110] py-14 text-[#CFC9BE]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-xl font-semibold tracking-[0.08em] text-white uppercase">
              Exclusive Thumamina
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#CFC9BE]">
              {BUSINESS_CONFIG.supportingText}
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold tracking-[0.16em] text-[#C9A96E] uppercase">
              Quick Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#about" className="transition-colors hover:text-[#C9A96E]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#runner-services" className="transition-colors hover:text-[#C9A96E]">
                  Exclusive Thumamina Runner
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition-colors hover:text-[#C9A96E]">
                  Product Gallery
                </a>
              </li>
              <li>
                <a href="#how-to-order" className="transition-colors hover:text-[#C9A96E]">
                  How to Place an Order
                </a>
              </li>
              <li>
                <a href="#schedule" className="transition-colors hover:text-[#C9A96E]">
                  Weekly Schedule
                </a>
              </li>
              <li>
                <a href="#delivery" className="transition-colors hover:text-[#C9A96E]">
                  Delivery Options
                </a>
              </li>
              <li>
                <a href="#policies" className="transition-colors hover:text-[#C9A96E]">
                  Customer Policies
                </a>
              </li>
              <li>
                <a href="#portfolio" className="transition-colors hover:text-[#C9A96E]">
                  Business Portfolio
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-semibold tracking-[0.16em] text-[#C9A96E] uppercase">
              Contact Placeholders
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#C9A96E]"
                >
                  WhatsApp: {BUSINESS_CONFIG.contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_CONFIG.contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#C9A96E]"
                >
                  Facebook: {BUSINESS_CONFIG.contact.facebookDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS_CONFIG.contact.emailDisplay}`}
                  className="transition-colors hover:text-[#C9A96E]"
                >
                  Email: {BUSINESS_CONFIG.contact.emailDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#CFC9BE]/80">
          <p>&copy; {currentYear} Exclusive Thumamina. All rights reserved.</p>
          <p>{BUSINESS_CONFIG.contact.operatingBase}</p>
        </div>
      </div>
    </footer>
  );
}
