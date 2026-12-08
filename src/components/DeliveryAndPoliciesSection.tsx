import { Truck, Package, Car, Home, MapPin, Navigation } from 'lucide-react';
import { CUSTOMER_POLICIES } from '../data/businessConfig';
import { DELIVERY_OPTIONS } from '../utils/orderEnquiry';

const DELIVERY_ICONS = [Truck, Package, Car, Home, MapPin, Navigation] as const;

export function DeliveryAndPoliciesSection() {
  return (
    <>
      {/* Delivery Options */}
      <section id="delivery" className="scroll-mt-20 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-[#7D5F29] uppercase">
              Dispatch &amp; Collection
            </p>
            <h2 className="font-serif text-3xl leading-[1.15] font-semibold text-[#141413] sm:text-4xl">
              Delivery Options
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A4741]">
              Select the delivery or collection method that suits your area when sharing your
              order details.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DELIVERY_OPTIONS.map((option, index) => {
              const Icon = DELIVERY_ICONS[index % DELIVERY_ICONS.length];
              return (
                <div
                  key={option}
                  className="flex items-center gap-4 rounded-xl border border-[#141413]/10 bg-[#F7F4EE] px-5 py-4 transition-colors duration-200 hover:border-[#7D5F29]/45"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#141413]/10 bg-white text-[#7D5F29]"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-semibold text-[#141413] sm:text-base">
                    {option}
                  </span>
                </div>
              );
            })}
          </div>

          <div
            role="note"
            className="mt-7 rounded-xl border border-[#7D5F29]/30 bg-[#EFE9DE] px-6 py-4 text-sm leading-relaxed text-[#141413] sm:text-base"
          >
            <strong className="font-semibold">Fee Notice:</strong> Transport and courier charges
            are separate from the runner fee. Applicable runner and transport fees will be
            confirmed with your payment instructions before you pay.
          </div>
        </div>
      </section>

      {/* Important Customer Information */}
      <section id="policies" className="scroll-mt-20 bg-[#F7F4EE] py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-[#7D5F29] uppercase">
              Customer Policies
            </p>
            <h2 className="font-serif text-3xl leading-[1.15] font-semibold text-[#141413] sm:text-4xl">
              Important Customer Information
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A4741]">
              Please review these terms so your order process stays clear and predictable from
              enquiry to delivery.
            </p>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {CUSTOMER_POLICIES.map((policy, index) => (
              <li
                key={policy}
                className="flex items-start gap-4 rounded-xl border border-[#141413]/10 bg-white px-5 py-4"
              >
                <span className="font-serif text-lg font-semibold text-[#7D5F29] tabular-nums">
                  {String(index + 1).padStart(2, '0')}.
                </span>
                <p className="text-sm leading-relaxed text-[#141413] sm:text-base">{policy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
