export interface PhoneContact {
  display: string;
  href: string;
  label: string;
}

export const CONTACT_INFO = {
  restaurantName: 'Little Arabia Restaurant',
  addressLine1: 'Al Amin Tower, 140/141 Shantinagar',
  addressLine2: 'Dhaka-1217, Bangladesh',
  fullAddress: 'Al Amin Tower, 140/141 Shantinagar, Dhaka-1217, Bangladesh',
  hours: 'Every day, 11:00 AM – 12:00 AM',
  phones: [
    { display: '+880 1713-222677', href: 'tel:+8801713222677', label: 'Primary Reservations & Takeaway' },
    { display: '+880 1713-222688', href: 'tel:+8801713222688', label: 'Dining & Family Platters' },
    { display: '+880 1745-760673', href: 'tel:+8801745760673', label: 'Group Inquiries' },
    { display: '+880 1745-760675', href: 'tel:+8801745760675', label: 'Restaurant Desk' },
  ] as PhoneContact[],
  emails: [
    { display: 'info@littlearabia.com.bd', href: 'mailto:info@littlearabia.com.bd', label: 'General Inquiries' },
    { display: 'mostafiz31@live.com', href: 'mailto:mostafiz31@live.com', label: 'Management Contact' },
  ],
  whatsappNumber: '8801713222677',
  whatsappDisplay: '+880 1713-222677',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Al+Amin+Tower+140%2F141+Shantinagar+Dhaka+1217+Bangladesh',
  existingWebsiteUrl: 'https://littlearabia.com.bd/site/',
};
