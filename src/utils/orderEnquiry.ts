export const DELIVERY_OPTIONS = [
  'The Courier Guy',
  'PEP',
  'Taxi transport',
  'Door-to-door delivery',
  'Collection at Block A',
  'Collection at an agreed collection point',
] as const;

export type DeliveryOption = (typeof DELIVERY_OPTIONS)[number];

export interface OrderEnquiryInput {
  fullName: string;
  phoneNumber: string;
  itemName: string;
  colour: string;
  size: string;
  deliveryLocation: string;
  deliveryMethod: string;
}

export type OrderEnquiryErrors = Partial<Record<keyof OrderEnquiryInput, string>>;

export interface OrderEnquiryResult {
  valid: boolean;
  errors: OrderEnquiryErrors;
  formattedMessage: string;
}

export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}

export function isValidDeliveryOption(value: string): value is DeliveryOption {
  return (DELIVERY_OPTIONS as readonly string[]).includes(value);
}

export function formatWhatsAppEnquiryMessage(input: OrderEnquiryInput): string {
  const fullName = input.fullName.trim();
  const phoneNumber = input.phoneNumber.trim();
  const itemName = input.itemName.trim();
  const colour = input.colour.trim() || 'Not specified';
  const size = input.size.trim() || 'Not specified';
  const deliveryLocation = input.deliveryLocation.trim();
  const deliveryMethod = input.deliveryMethod.trim();

  return [
    'Hello Exclusive Thumamina, I would like to submit an order enquiry:',
    '',
    `Full name and surname: ${fullName}`,
    `Phone number: ${phoneNumber}`,
    `Item name: ${itemName}`,
    `Colour: ${colour}`,
    `Size: ${size}`,
    `Delivery location: ${deliveryLocation}`,
    `Preferred delivery method: ${deliveryMethod}`,
    '',
    'I will attach the product picture(s) or screenshot(s) here. Please share payment instructions including applicable runner and transport fees.',
  ].join('\n');
}

export function validateOrderEnquiry(input: OrderEnquiryInput): OrderEnquiryResult {
  const errors: OrderEnquiryErrors = {};

  if (!input.fullName.trim()) {
    errors.fullName = 'Please enter your full name and surname.';
  }

  const phoneDigits = normalizePhoneDigits(input.phoneNumber);
  if (!input.phoneNumber.trim()) {
    errors.phoneNumber = 'Please enter your phone number.';
  } else if (phoneDigits.length < 9 || phoneDigits.length > 15) {
    errors.phoneNumber = 'Please enter a valid phone number (9 to 15 digits).';
  }

  if (!input.itemName.trim()) {
    errors.itemName = 'Please enter the item name you want sourced.';
  }

  if (!input.deliveryLocation.trim()) {
    errors.deliveryLocation = 'Please enter your delivery location.';
  }

  if (!input.deliveryMethod.trim()) {
    errors.deliveryMethod = 'Please select your preferred delivery method.';
  } else if (!isValidDeliveryOption(input.deliveryMethod.trim())) {
    errors.deliveryMethod = 'Please select one of the available delivery options.';
  }

  const valid = Object.keys(errors).length === 0;
  return {
    valid,
    errors,
    formattedMessage: valid ? formatWhatsAppEnquiryMessage(input) : '',
  };
}

export function buildWhatsAppUrl(whatsappNumber: string, message: string): string {
  const cleanNumber = normalizePhoneDigits(whatsappNumber);
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
