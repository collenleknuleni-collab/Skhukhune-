import { useState, useRef, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';
import {
  DELIVERY_OPTIONS,
  buildWhatsAppUrl,
  validateOrderEnquiry,
  type OrderEnquiryErrors,
  type OrderEnquiryInput,
} from '../utils/orderEnquiry';

const INITIAL_FORM: OrderEnquiryInput = {
  fullName: '',
  phoneNumber: '',
  itemName: '',
  colour: '',
  size: '',
  deliveryLocation: '',
  deliveryMethod: '',
};

export function OrderEnquirySection() {
  const [form, setForm] = useState<OrderEnquiryInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<OrderEnquiryErrors>({});
  const [preparedMessage, setPreparedMessage] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const statusRef = useRef<HTMLDivElement>(null);

  const generalWhatsAppUrl = buildWhatsAppUrl(
    BUSINESS_CONFIG.contact.whatsappNumber,
    'Hello Exclusive Thumamina, I would like to enquire about placing an order.',
  );

  const preparedWhatsAppUrl = preparedMessage
    ? buildWhatsAppUrl(BUSINESS_CONFIG.contact.whatsappNumber, preparedMessage)
    : '';

  function updateField<K extends keyof OrderEnquiryInput>(field: K, value: OrderEnquiryInput[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (preparedMessage) {
      setPreparedMessage('');
      setCopied(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateOrderEnquiry(form);

    if (!result.valid) {
      setErrors(result.errors);
      setPreparedMessage('');
      return;
    }

    setErrors({});
    setPreparedMessage(result.formattedMessage);
    setCopied(false);
    requestAnimationFrame(() => {
      statusRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  async function handleCopyMessage() {
    if (!preparedMessage || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard write might be blocked in restricted contexts; link remains usable.
    }
  }

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <section id="order-form" className="scroll-mt-20 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-[#7D5F29] uppercase">
            Order Enquiry
          </p>
          <h2 className="font-serif text-3xl leading-[1.15] font-semibold text-[#141413] sm:text-4xl">
            Customer Order Information
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4A4741]">
            Complete your details below to prepare your WhatsApp order enquiry. Remember to
            attach your product pictures or screenshots when sending your message.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Customer Information Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-[#141413]/10 bg-[#F7F4EE] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="fullName" className="block text-sm font-semibold text-[#141413]">
                  Full name and surname *
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  aria-invalid={Boolean(errors.fullName)}
                  placeholder="e.g. Thabo Mokoena"
                  className="mt-1.5 w-full rounded-md border border-[#141413]/20 bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#4A4741]/60 focus:border-[#7D5F29] focus:ring-2 focus:ring-[#C9A96E]/30 focus:outline-none"
                />
                {errors.fullName && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-[#9B1C1C]">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="phoneNumber" className="block text-sm font-semibold text-[#141413]">
                  Phone number *
                </label>
                <input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  value={form.phoneNumber}
                  onChange={(e) => updateField('phoneNumber', e.target.value)}
                  aria-invalid={Boolean(errors.phoneNumber)}
                  placeholder="e.g. 072 000 0000"
                  className="mt-1.5 w-full rounded-md border border-[#141413]/20 bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#4A4741]/60 focus:border-[#7D5F29] focus:ring-2 focus:ring-[#C9A96E]/30 focus:outline-none"
                />
                {errors.phoneNumber && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-[#9B1C1C]">
                    {errors.phoneNumber}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="itemName" className="block text-sm font-semibold text-[#141413]">
                  Item name *
                </label>
                <input
                  id="itemName"
                  name="itemName"
                  type="text"
                  value={form.itemName}
                  onChange={(e) => updateField('itemName', e.target.value)}
                  aria-invalid={Boolean(errors.itemName)}
                  placeholder="Describe the item you want sourced (no clothes or hair orders)"
                  className="mt-1.5 w-full rounded-md border border-[#141413]/20 bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#4A4741]/60 focus:border-[#7D5F29] focus:ring-2 focus:ring-[#C9A96E]/30 focus:outline-none"
                />
                {errors.itemName && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-[#9B1C1C]">
                    {errors.itemName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="colour" className="block text-sm font-semibold text-[#141413]">
                  Colour
                </label>
                <input
                  id="colour"
                  name="colour"
                  type="text"
                  value={form.colour}
                  onChange={(e) => updateField('colour', e.target.value)}
                  placeholder="e.g. Black / Cream / N/A"
                  className="mt-1.5 w-full rounded-md border border-[#141413]/20 bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#4A4741]/60 focus:border-[#7D5F29] focus:ring-2 focus:ring-[#C9A96E]/30 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="size" className="block text-sm font-semibold text-[#141413]">
                  Size
                </label>
                <input
                  id="size"
                  name="size"
                  type="text"
                  value={form.size}
                  onChange={(e) => updateField('size', e.target.value)}
                  placeholder="e.g. Medium / 2L / N/A"
                  className="mt-1.5 w-full rounded-md border border-[#141413]/20 bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#4A4741]/60 focus:border-[#7D5F29] focus:ring-2 focus:ring-[#C9A96E]/30 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="deliveryLocation"
                  className="block text-sm font-semibold text-[#141413]"
                >
                  Delivery location *
                </label>
                <input
                  id="deliveryLocation"
                  name="deliveryLocation"
                  type="text"
                  value={form.deliveryLocation}
                  onChange={(e) => updateField('deliveryLocation', e.target.value)}
                  aria-invalid={Boolean(errors.deliveryLocation)}
                  placeholder="Town, city, or province"
                  className="mt-1.5 w-full rounded-md border border-[#141413]/20 bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#4A4741]/60 focus:border-[#7D5F29] focus:ring-2 focus:ring-[#C9A96E]/30 focus:outline-none"
                />
                {errors.deliveryLocation && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-[#9B1C1C]">
                    {errors.deliveryLocation}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="deliveryMethod"
                  className="block text-sm font-semibold text-[#141413]"
                >
                  Preferred delivery method *
                </label>
                <select
                  id="deliveryMethod"
                  name="deliveryMethod"
                  value={form.deliveryMethod}
                  onChange={(e) => updateField('deliveryMethod', e.target.value)}
                  aria-invalid={Boolean(errors.deliveryMethod)}
                  className="mt-1.5 w-full rounded-md border border-[#141413]/20 bg-white px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#7D5F29] focus:ring-2 focus:ring-[#C9A96E]/30 focus:outline-none"
                >
                  <option value="">Select delivery or collection option</option>
                  {DELIVERY_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.deliveryMethod && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-[#9B1C1C]">
                    {errors.deliveryMethod}
                  </p>
                )}
              </div>
            </div>

            {hasErrors && (
              <div
                role="alert"
                className="mt-5 rounded-md border border-[#9B1C1C]/30 bg-[#FEF2F2] px-4 py-3 text-sm text-[#9B1C1C]"
              >
                Please complete all required fields highlighted above before sending your enquiry.
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#111110] px-6 py-2.5 text-sm font-semibold text-[#F7F4EE] whitespace-nowrap shrink-0 transition-colors hover:bg-[#272522] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D5F29]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Submit Enquiry on WhatsApp
              </button>

              <a
                href={BUSINESS_CONFIG.contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#141413]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#141413] whitespace-nowrap shrink-0 transition-colors hover:border-[#141413] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D5F29]"
              >
                Message on Facebook
              </a>
            </div>

            {preparedMessage && (
              <div
                ref={statusRef}
                role="status"
                aria-live="polite"
                className="mt-7 border-t border-[#141413]/15 pt-6"
              >
                <p className="text-xs font-bold tracking-[0.14em] text-[#7D5F29] uppercase">
                  Enquiry Prepared — Pending Payment Verification
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4A4741]">
                  Your details are ready to send on WhatsApp. Please note that sending an enquiry
                  does not confirm an order — orders are only confirmed once payment instructions
                  are shared and full payment is verified.
                </p>

                <pre className="mt-4 overflow-x-auto border-y border-[#141413]/10 bg-white/70 px-4 py-3.5 font-sans text-xs leading-relaxed whitespace-pre-wrap text-[#141413]">
                  {preparedMessage}
                </pre>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={preparedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md bg-[#C9A96E] px-5 py-2 text-sm font-semibold text-[#111110] whitespace-nowrap shrink-0 transition-colors hover:bg-[#D8BC88] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D5F29]"
                  >
                    Open WhatsApp Enquiry
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md border border-[#141413]/20 bg-white px-4 py-2 text-sm font-medium text-[#141413] whitespace-nowrap shrink-0 transition-colors hover:border-[#141413]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#7D5F29]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        Copy Details
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </form>

          {/* Direct Channels Card */}
          <aside className="rounded-2xl border border-[#C9A96E]/30 bg-[#111110] p-7 text-[#F7F4EE] sm:p-8 lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#C9A96E] uppercase">
              Direct Contact
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-white sm:text-3xl">
              WhatsApp &amp; Facebook
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#CFC9BE]">
              Send product pictures or screenshots through our WhatsApp or Facebook inbox. Once
              reviewed, you will receive payment instructions covering the item total, per-item
              runner fee, and separate transport or courier charge.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#C9A96E] px-5 py-2.5 text-sm font-semibold text-[#111110] transition-colors hover:bg-[#D8BC88]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Order Enquiry on WhatsApp
              </a>
              <a
                href={BUSINESS_CONFIG.contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-[#F7F4EE]/30 px-5 py-2.5 text-sm font-semibold text-[#F7F4EE] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E]"
              >
                Facebook Page (Placeholder)
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <dl className="mt-7 space-y-3 border-t border-white/10 pt-6 text-sm">
              <div>
                <dt className="text-xs tracking-wider text-[#C9A96E] uppercase">WhatsApp</dt>
                <dd className="mt-0.5 text-[#F7F4EE]">{BUSINESS_CONFIG.contact.whatsappDisplay}</dd>
              </div>
              <div>
                <dt className="text-xs tracking-wider text-[#C9A96E] uppercase">Facebook</dt>
                <dd className="mt-0.5 text-[#F7F4EE]">{BUSINESS_CONFIG.contact.facebookDisplay}</dd>
              </div>
              <div>
                <dt className="text-xs tracking-wider text-[#C9A96E] uppercase">Order Confirmation</dt>
                <dd className="mt-0.5 text-[#CFC9BE]">
                  Orders are only placed after full payment is received and verified.
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
