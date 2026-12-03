export const siteConfig = {
  brand: 'Ubiparcel',
  domain: 'ubiparcel.com',
  url: 'https://ubiparcel.com',
  legalName: 'Media Delivery Solutions LLC',
  dba: 'Media Delivery Solutions LLC d/b/a Ubiparcel',
  address: '9 Johnston Dr, Bloomsbury, NJ 08804',
  addressLine1: '9 Johnston Dr',
  addressLine2: 'Bloomsbury, NJ 08804',
  phoneDisplay: '+1 (855) 726-7017',
  phoneHref: 'tel:+18557267017',
  email: 'support@ubiparcel.com',
  hours: 'Monday – Friday, 8am – 8pm ET',
  tagline: 'Less time on hold. More time for what matters.',
};

export const colors = {
  primary: '#064E3B', accent: '#047857', accentHover: '#065F46', accentBg: '#ECFDF5',
  amber: '#F59E0B', ivory: '#FAFAF7', text: '#1F2937', muted: '#6B7280', border: '#E5E7EB',
};

export const disclaimer =
  'Ubiparcel is a personal concierge and virtual assistance benefit operated by Media Delivery Solutions LLC. Your concierge researches, schedules and coordinates on your behalf; you approve each step and pay any provider directly. Ubiparcel does not make payments on your behalf and does not provide medical, insurance, legal, financial or childcare services.';

export const noSharingSentence =
  'No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.';

export const textsNeverLine =
  'Ubiparcel texts never ask for passwords, bank account numbers, card numbers, or Social Security numbers.';

export const sampleMessages = [
  { type: 'Account Notification', text: "Ubiparcel: You're subscribed to concierge updates from Ubiparcel. Msg frequency varies. Msg & data rates may apply. Reply HELP for help. Reply STOP to opt out." },
  { type: 'Account Notification', text: 'Ubiparcel: Your concierge confirmed your car service appointment for Thursday at 10am. Details are in your portal. Reply STOP to opt out.' },
  { type: 'Account Notification', text: 'Ubiparcel: Update on your request: 3 grocery delivery windows are open tomorrow. Pick one in your portal. Reply STOP to opt out.' },
  { type: 'Promotional', text: 'Ubiparcel: Busy season ahead? Hand off gift research and party planning to your concierge. Start a request at ubiparcel.com. Reply STOP to opt out.' },
  { type: 'Promotional', text: 'Ubiparcel: New this month: trip research help. Tell your concierge where you want to go and get options in your portal. Reply STOP to opt out.' },
];

export const keywordResponses = {
  START: 'Ubiparcel: You have been successfully subscribed to messages. Message & data rates may apply. Msg frequency varies. Reply HELP for help, STOP to cancel',
  HELP: 'Ubiparcel: support@ubiparcel.com for help. Message & data rates may apply. Msg frequency varies. Reply HELP for help, STOP to cancel.',
  STOP: 'Ubiparcel: You have successfully been unsubscribed & will not receive any more messages from this number. Reply START to resubscribe',
};
