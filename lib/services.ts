import {
  Calendar, ShoppingCart, Car, Home, Plane, Ticket, Gift, Search,
  type LucideIcon,
} from 'lucide-react';

export type Service = {
  icon: LucideIcon;
  label: string;
  desc: string;
};

// The 8 service categories — single source of truth for Home and Product.
export const services: Service[] = [
  { icon: Calendar, label: 'Appointment Scheduling', desc: "Car service, salon visits, DMV and other everyday appointments. (We don't schedule medical appointments.)" },
  { icon: ShoppingCart, label: 'Grocery & Errands', desc: 'We find delivery windows, build your list and coordinate pickups. You place and pay for the order.' },
  { icon: Car, label: 'Transportation', desc: "Ride and car-service scheduling and reminders so you're never scrambling." },
  { icon: Home, label: 'Home Services', desc: 'We gather quotes and schedule visits from providers you choose. You approve and pay the provider directly.' },
  { icon: Plane, label: 'Travel Research', desc: 'Options for flights, hotels and itineraries that fit your budget. You book and pay.' },
  { icon: Ticket, label: 'Events & Tickets', desc: 'Find events, compare seats and track on-sale dates. You make the purchase.' },
  { icon: Gift, label: 'Gifts & Occasions', desc: 'Gift ideas, party planning and reminders for birthdays and holidays.' },
  { icon: Search, label: 'Research & Information', desc: 'Comparisons, recommendations and answers to everyday questions.' },
];
