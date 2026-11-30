export const site = {
  name: "CALEOT TRADING",
  shortName: "Caleot",
  tagline: "Premium wines, spirits & more — delivered across Nairobi",
  description:
    "Caleot Trading is Nairobi's premium online liquor store. Genuine whisky, wine, gin, cognac, champagne, beer and mixers delivered fast to your door.",
  url: "https://caleottrading.co.ke",
  phone: "+254 700 000 000",
  phoneHref: "tel:+254700000000",
  whatsapp: "254700000000",
  email: "orders@caleottrading.co.ke",
  address: "Westlands, Nairobi, Kenya",
  hours: [
    { days: "Mon – Thu", time: "10:00 AM – 12:00 AM" },
    { days: "Fri – Sun", time: "10:00 AM – 3:00 AM" },
  ],
  deliveryAreas: [
    "Westlands", "Kilimani", "Kileleshwa", "Lavington", "Karen", "Runda",
    "Gigiri", "Parklands", "South B", "South C", "Langata", "CBD",
    "Upper Hill", "Ngong Road", "Kasarani", "Ruaka", "Syokimau", "Embakasi",
  ],
  socials: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    x: "https://x.com/",
    tiktok: "https://tiktok.com/",
  },
} as const;

export const whatsappLink = (text = "Hello Caleot Trading, I'd like to make an enquiry.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
