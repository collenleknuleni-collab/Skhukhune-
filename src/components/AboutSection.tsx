const ABOUT_PILLARS = [
  {
    number: '01',
    title: 'Convenience Without Travel',
    description:
      'Have requested products purchased in Gauteng on your behalf without incurring personal travel time or long-distance trip costs.',
  },
  {
    number: '02',
    title: 'Clear Communication',
    description:
      'Receive structured payment instructions before purchasing and ongoing order updates inside a dedicated WhatsApp group.',
  },
  {
    number: '03',
    title: 'Organised Delivery',
    description:
      'Every confirmed order follows a predictable weekly schedule with multiple courier, taxi, door-to-door, and collection arrangements.',
  },
] as const;

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 bg-[#F7F4EE] py-16 sm:py-24">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-[#7D5F29] uppercase">
            About the Business
          </p>
          <h2 className="font-serif text-3xl leading-[1.15] font-semibold text-[#141413] sm:text-4xl">
            Gauteng Shopping &amp; Sourcing, Built Around Clarity.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#4A4741]">
            Exclusive Thumamina is a personal shopping and sourcing service designed to assist
            customers across South Africa who want products purchased from Gauteng without
            travelling there themselves.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#4A4741]">
            Every stage of the process — from sending product pictures to confirming payment and
            coordinating delivery — is structured around reliability, open communication, and
            organised dispatch.
          </p>
        </div>

        <div className="divide-y divide-[#141413]/10 border-y border-[#141413]/10 lg:col-span-7">
          {ABOUT_PILLARS.map((pillar) => (
            <div key={pillar.number} className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6">
              <div className="font-serif text-xl font-semibold text-[#7D5F29] tabular-nums sm:col-span-2">
                {pillar.number}.
              </div>
              <div className="sm:col-span-10">
                <h3 className="font-serif text-2xl font-semibold text-[#141413]">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4A4741] sm:text-base">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
