import { ArrowRight, MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';
import { buildWhatsAppUrl } from '../utils/orderEnquiry';

export function HeroSection() {
  const whatsappUrl = buildWhatsAppUrl(
    BUSINESS_CONFIG.contact.whatsappNumber,
    'Hello Exclusive Thumamina, I would like to enquire about placing an order.',
  );

  return (
    <section
      id="top"
      className="border-b border-[#C9A96E]/20 bg-[#111110] py-14 text-[#F7F4EE] sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-stretch gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="mb-4 text-xs font-semibold tracking-[0.22em] text-[#C9A96E] uppercase">
            EXCLUSIVE THUMAMINA
          </p>
          <h1 className="font-serif text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.08] font-semibold tracking-tight text-white">
            {BUSINESS_CONFIG.headline}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#CFC9BE] sm:text-lg">
            {BUSINESS_CONFIG.supportingText}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#runner-services"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#C9A96E] px-6 py-3 text-sm font-semibold text-[#111110] whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D8BC88] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A96E]"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#F7F4EE]/35 px-6 py-3 text-sm font-semibold text-[#F7F4EE] whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C9A96E] hover:text-[#C9A96E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A96E]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Order on WhatsApp
            </a>
          </div>

          <p className="mt-8 text-xs tracking-wide text-[#CFC9BE]/80">
            Personal shopping in Gauteng · Nationwide courier &amp; transport coordination
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:col-span-6">
          <div className="overflow-hidden rounded-xl border border-[#C9A96E]/35 bg-[#1B1A18]">
            <img
              src={BUSINESS_CONFIG.images.heroPrimary}
              alt="Charcoal channel couches, gold-frame bouclé armchairs, and marble-top coffee table sourced by Exclusive Thumamina"
              referrerPolicy="no-referrer"
              className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-xl border border-[#C9A96E]/25 bg-[#1B1A18]">
              <img
                src={BUSINESS_CONFIG.images.heroSecondaryOne}
                alt="Charcoal textured bouclé channel bed with tall vertical-panel headboard"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
            <div className="overflow-hidden rounded-xl border border-[#C9A96E]/25 bg-[#1B1A18]">
              <img
                src={BUSINESS_CONFIG.images.heroSecondaryTwo}
                alt="Cream channel-tufted bouclé L-shaped couch and round white pedestal coffee tables"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
