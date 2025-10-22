import { MapPin, Phone, Mail, Navigation } from 'lucide-react';

export const contactInfo = [
  {
    icon: MapPin,
    title: "Address",
    content: "Rruga Pedonale",
    subtitle: "Tirana, Albania",
    action: "Get Directions",
    actionIcon: Navigation
  },
  {
    icon: Phone,
    title: "Phone",
    content: "+355 69 123 4567",
    subtitle: "Call us for reservations",
    action: "Call Now",
    actionIcon: Phone
  },
  {
    icon: Mail,
    title: "Email",
    content: "info@ledistrict.al",
    subtitle: "We'd love to hear from you",
    action: "Send Email",
    actionIcon: Mail
  }
];

export const hours = [
  { day: "Monday - Friday", hours: "07:00 - 23:50" },
  { day: "Saturday", hours: "08:00 - 23:50" },
  { day: "Sunday", hours: "08:00 - 22:00" },
  { day: "Happy Hours", hours: "18:00 - 20:00", special: true }
];