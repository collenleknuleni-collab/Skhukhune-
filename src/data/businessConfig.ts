export const BUSINESS_CONFIG = {
  brandName: 'Exclusive Thumamina',
  tagline: 'Personal Shopping & Sourcing',
  headline: 'Connecting You to What You Need, Wherever You Are.',
  supportingText:
    'Reliable personal shopping and sourcing services, bringing products from Gauteng closer to customers across South Africa.',
  contact: {
    whatsappNumber: '27000000000',
    whatsappDisplay: '+27 00 000 0000 (Placeholder)',
    facebookUrl: 'https://www.facebook.com/exclusive-thumamina-placeholder',
    facebookDisplay: 'Exclusive Thumamina Facebook (Placeholder)',
    emailDisplay: 'info@exclusivethumamina-placeholder.co.za',
    operatingBase: 'Sourcing from Gauteng · Serving South Africa',
  },
  images: {
    heroPrimary: '/assets/aistudio/1796545193755_0464e437.jpg',
    heroSecondaryOne: '/assets/aistudio/1796545127651_1988c8ea.jpg',
    heroSecondaryTwo: '/assets/aistudio/1796545133068_21021c40.jpg',
    gallery: [
      {
        src: '/assets/aistudio/1796545156014_8ae0ce31.jpg',
        alt: 'Wrapped white and charcoal chests of drawers and bedside pedestals with gold legs lined up at Gauteng supplier',
        caption: 'Chests of drawers & gold-leg pedestals wrapped for sourcing',
        category: 'Wrapped & Dispatch',
        featured: true,
      },
      {
        src: '/assets/aistudio/1796733329703_f8fe1419.jpg',
        alt: 'Four wrapped red swivel barstools and a grey velvet shell accent chair with gold legs ready for transport',
        caption: 'Red barstools & grey velvet accent chair ready for transport',
        category: 'Dining & Seating',
        featured: true,
      },
      {
        src: '/assets/aistudio/1796545127651_1988c8ea.jpg',
        alt: 'Cream upholstered channel-tufted bed frame and headboard styled in bedroom',
        caption: 'Cream upholstered channel-tufted bed & headboard',
        category: 'Bedroom & Storage',
        featured: false,
      },
      {
        src: '/assets/aistudio/1796545193755_0464e437.jpg',
        alt: 'Charcoal grey upholstered panel headboard and bed frame',
        caption: 'Charcoal upholstered panel headboard & bed frame',
        category: 'Bedroom & Storage',
        featured: false,
      },
      {
        src: '/assets/aistudio/1796733338745_92897f5b.jpg',
        alt: 'Grey upholstered channel-tufted bed frame and protective plastic-wrapped headboard outside workshop',
        caption: 'Grey upholstered channel-tufted bed frame & wrapped headboard',
        category: 'Bedroom & Storage',
        featured: false,
      },
      {
        src: '/assets/aistudio/1796545146098_a8f07a42.jpg',
        alt: 'Protective plastic-wrapped blush pink and cream tufted velvet headboards',
        caption: 'Tufted velvet headboards wrapped for safe transport',
        category: 'Bedroom & Storage',
        featured: false,
      },
      {
        src: '/assets/aistudio/1796545299589_25433209.jpg',
        alt: 'Six-seater dark dining table set with emerald-green and patterned upholstered dining chairs',
        caption: 'Six-seater dining set with emerald-green upholstered chairs',
        category: 'Dining & Seating',
        featured: true,
      },
      {
        src: '/assets/aistudio/1796545294541_e94d5369.jpg',
        alt: 'Black dining table with six tufted brown and patterned upholstered dining chairs',
        caption: 'Black dining table with six upholstered dining chairs',
        category: 'Dining & Seating',
        featured: false,
      },
      {
        src: '/assets/aistudio/1796545247434_f98cc114.jpg',
        alt: 'Protective plastic-wrapped upholstered dining chairs ready for customer delivery',
        caption: 'Wrapped dining chairs prepared for customer handover',
        category: 'Dining & Seating',
        featured: false,
      },
      {
        src: '/assets/aistudio/1796545280580_a0bdd121.jpg',
        alt: 'Modern four-door white wardrobe with two bottom drawers',
        caption: 'Four-door white wardrobe with bottom storage drawers',
        category: 'Bedroom & Storage',
        featured: false,
      },
      {
        src: '/assets/aistudio/1796733358786_e1e25f07.jpg',
        alt: 'Protective plastic-wrapped white chest of drawers and two bedside pedestals with gold legs loaded on bakkie',
        caption: 'White chest of drawers & gold-leg pedestals loaded for delivery',
        category: 'Wrapped & Dispatch',
        featured: false,
      },
      {
        src: '/assets/aistudio/1796545133068_21021c40.jpg',
        alt: 'Wrapped three-door white wardrobe loaded beside interprovincial taxi transport',
        caption: 'Three-door wardrobe dispatched via taxi transport',
        category: 'Wrapped & Dispatch',
        featured: false,
      },
      {
        src: '/assets/aistudio/1796545137000_af8757e5.jpg',
        alt: 'Wrapped white bedside pedestals, headboard, and accent chair beside taxi transport',
        caption: 'Pedestals, headboard & accent chair ready for dispatch',
        category: 'Wrapped & Dispatch',
        featured: false,
      },
    ],
    portfolioRunner: '/assets/aistudio/1796545156014_8ae0ce31.jpg',
  },
} as const;

export const RUNNER_SERVICES = [
  {
    number: '01',
    title: 'Personal shopping',
    description:
      'Dedicated shopping tailored to the exact product pictures, screenshots, item names, colours, and sizes you share.',
  },
  {
    number: '02',
    title: 'Product sourcing',
    description:
      'Locating your requested products across Gauteng stores and suppliers without you needing to make the trip.',
  },
  {
    number: '03',
    title: 'Shopping on behalf of customers',
    description:
      'Organised Thursday shopping runs completed once full payment and confirmed delivery details are received.',
  },
  {
    number: '04',
    title: 'Interprovincial order coordination',
    description:
      'Structured communication through a dedicated WhatsApp group created specifically to keep you updated on your order.',
  },
  {
    number: '05',
    title: 'Courier and transport arrangements',
    description:
      'Coordinated Friday to Sunday dispatch through trusted courier, taxi, door-to-door, or collection options.',
  },
] as const;

export const ORDERING_STEPS = [
  {
    step: 'STEP 1',
    instruction: 'Send product pictures or screenshots through Facebook inbox or WhatsApp.',
  },
  {
    step: 'STEP 2',
    instruction: 'Provide product details, including item name, colour and size where applicable.',
  },
  {
    step: 'STEP 3',
    instruction:
      'Receive the payment instructions and pay the full amount, including applicable runner and transport fees.',
  },
  {
    step: 'STEP 4',
    instruction: 'Send proof of payment and your delivery information.',
  },
  {
    step: 'STEP 5',
    instruction: 'Receive updates through a dedicated WhatsApp group created for your order.',
  },
  {
    step: 'STEP 6',
    instruction: 'Receive your order using your selected delivery or collection method.',
  },
] as const;

export const WEEKLY_SCHEDULE = [
  {
    days: 'MONDAY – WEDNESDAY',
    phase: 'Order Intake & Payment',
    details: 'Customers submit product pictures and complete payments.',
    isShoppingDay: false,
  },
  {
    days: 'THURSDAY',
    phase: 'Shopping Day',
    details: 'Shopping day. No new orders are placed on Thursday.',
    isShoppingDay: true,
  },
  {
    days: 'FRIDAY – SUNDAY',
    phase: 'Order Dispatch',
    details: 'Orders are dispatched.',
    isShoppingDay: false,
  },
] as const;

export const CUSTOMER_POLICIES = [
  'Full payment is required before orders are placed.',
  'No deposits.',
  'No cash on delivery.',
  'No cash payments sent through informal arrangements.',
  'Runner fees are charged per item.',
  'Transport and courier charges are separate.',
  'No clothes or hair orders.',
  'No meet-ups or collections in Gauteng.',
  'No refunds, subject to applicable South African consumer protection laws.',
  'Customers must be patient and allow time for their orders to be processed.',
] as const;

export interface BusinessVenture {
  id: string;
  name: string;
  category: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  targetSection: string;
  ctaLabel: string;
}

/**
 * CONFIRMED BUSINESS PORTFOLIO
 * Only confirmed businesses are listed here. Add future confirmed ventures to this array.
 */
export const CONFIRMED_VENTURES: BusinessVenture[] = [
  {
    id: 'exclusive-thumamina-runner',
    name: 'Exclusive Thumamina Runner',
    category: 'Personal Shopping & Sourcing',
    description:
      'Personal shopping, product sourcing from Gauteng, shopping on behalf of customers, interprovincial order coordination, and organised courier and transport arrangements.',
    imageSrc: BUSINESS_CONFIG.images.portfolioRunner,
    imageAlt: 'Exclusive Thumamina Runner curated shopping parcels ready for dispatch',
    targetSection: '#runner-services',
    ctaLabel: 'Explore Runner Services',
  },
];
