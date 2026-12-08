import { RUNNER_SERVICES } from '../data/businessConfig';

export function RunnerSection() {
  return (
    <section id="runner-services" className="scroll-mt-20 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-[#7D5F29] uppercase">
              Featured Business
            </p>
            <h2 className="font-serif text-3xl leading-[1.15] font-semibold text-[#141413] sm:text-4xl">
              Exclusive Thumamina Runner
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A4741]">
              Our flagship sourcing and personal shopping division, dedicated to purchasing requested
              items in Gauteng and coordinating reliable nationwide dispatch.
            </p>
          </div>
          <a
            href="#gallery"
            className="inline-flex min-h-[42px] items-center justify-center rounded-md border border-[#141413]/20 px-5 py-2 text-sm font-semibold text-[#141413] whitespace-nowrap shrink-0 transition-colors hover:border-[#141413] hover:bg-[#F7F4EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D5F29]"
          >
            View Product Gallery
          </a>
        </div>

        {/* Services Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-6">
          {RUNNER_SERVICES.map((service, index) => {
            const spanClass = index < 2 ? 'md:col-span-3' : 'md:col-span-2';
            return (
              <article
                key={service.number}
                className={`${spanClass} rounded-xl border border-[#141413]/10 bg-[#F7F4EE] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7D5F29]/45`}
              >
                <p className="font-serif text-2xl font-semibold text-[#7D5F29] tabular-nums">
                  {service.number}.
                </p>
                <h3 className="mt-3 text-lg font-semibold capitalize text-[#141413]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A4741]">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
