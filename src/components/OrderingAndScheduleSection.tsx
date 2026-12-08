import { ORDERING_STEPS, WEEKLY_SCHEDULE } from '../data/businessConfig';

export function OrderingAndScheduleSection() {
  return (
    <>
      {/* How to Place an Order */}
      <section id="how-to-order" className="scroll-mt-20 bg-[#F7F4EE] py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-[#7D5F29] uppercase">
              Step-by-Step Guide
            </p>
            <h2 className="font-serif text-3xl leading-[1.15] font-semibold text-[#141413] sm:text-4xl">
              How to Place an Order
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A4741]">
              Follow these six clear steps so we can verify your items, receive payment, and keep
              you updated until delivery.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ORDERING_STEPS.map((item) => (
              <article
                key={item.step}
                className="flex flex-col justify-between rounded-xl border border-[#141413]/10 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7D5F29]/45"
              >
                <div>
                  <p className="text-xs font-bold tracking-[0.16em] text-[#7D5F29] uppercase tabular-nums">
                    {item.step}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-[#141413]">
                    {item.instruction}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Weekly Shopping Schedule */}
      <section id="schedule" className="scroll-mt-20 border-y border-[#C9A96E]/20 bg-[#111110] py-16 text-[#F7F4EE] sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-[#C9A96E] uppercase">
              Weekly Operations
            </p>
            <h2 className="font-serif text-3xl leading-[1.15] font-semibold text-white sm:text-4xl">
              Weekly Shopping Schedule
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#CFC9BE]">
              Our shopping and dispatch days run on a set weekly timetable so orders are sourced
              and sent out in an organised sequence.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {WEEKLY_SCHEDULE.map((slot) => (
              <article
                key={slot.days}
                className={`rounded-xl border p-7 transition-colors duration-200 ${
                  slot.isShoppingDay
                    ? 'border-[#C9A96E]/60 bg-[#1E1B15]'
                    : 'border-[#C9A96E]/25 bg-[#1B1A18]'
                }`}
              >
                <p className="text-xs font-semibold tracking-[0.16em] text-[#C9A96E] uppercase">
                  {slot.phase}
                </p>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-white">
                  {slot.days}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#CFC9BE] sm:text-base">
                  {slot.details}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
