export interface CategoryOption {
  id: string;
  label: string;
}

export interface ReviewLengthOption {
  id: "short" | "medium" | "long";
  label: string;
  linesText: string;
}

export const SHOP_CONFIG = {
  name: "MANGLAM DANDGWAL BANDHU SARAF",
  parentGroup: "मंगलम दंडगव्हाळ बंधु सराफ / Manglam Dandgwal Bandhu Saraf (Since 1997)",
  marathiTagline: "कलात्मकतेला जोड विश्वासाची, पिढ्यांपिढ्यांच्या परंपरेची!",
  brandLine: "BIS Hallmarked Gold · Silver · Diamond · Bridal · Temple Jewellery",
  logoUrl: "/dandgwal-logo.png?v=gold",

  // Contact & Location Details
  phone: "8888760029",
  phoneDisplay: "+91 88887 60029",
  whatsappNumber: "918888760029",
  whatsappMessage: "Hello Manglam Dandgwal Bandhu Saraf!",

  // Google Review & Maps
  googlePlaceId: "ChIJ32LghvTs3TsRBOUSFI88FFg",
  googleReviewUrl:
    "https://search.google.com/local/writereview?placeid=ChIJ32LghvTs3TsRBOUSFI88FFg",
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Dandgavhal+Bandhu+Saraf&query_place_id=ChIJ32LghvTs3TsRBOUSFI88FFg",
  mapCoordinates: {
    lat: 19.98918,
    lng: 73.721263,
  },
  // Official Google Maps Satellite Embed (5e1) pinned directly to Place ID ChIJ32LghvTs3TsRBOUSFI88FFg (0x3bddecf486e062df:0x58143c8f1412e504)
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d800!2d73.721263!3d19.98918!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddecf486e062df%3A0x58143c8f1412e504!2sDandgavhal%20Bandhu%20Saraf!5e1!3m2!1sen!2sin!4v1735300000000!5m2!1sen!2sin",

  // Social Links
  socials: {
    instagram:
      "https://www.instagram.com/dandgwalbandhusaraf1997?igsh=MXRxMjUxMTZjMG1reg==",
    facebook: "https://www.facebook.com/share/18A76LqUSM/",
    whatsapp: "https://wa.me/918888760029",
    whatsappChannel:
      "https://whatsapp.com/channel/0029Vb84MLxGk1Fk9TVPBn1k",
  },

  // Address
  address:
    "Shop No. 4, Aadinath Apartment, Near Anand Chaya Bus Stop, Balwant Nagar, MHB Colony, Satpur Colony, Nashik, Maharashtra 422007",

  categories: [
    { id: "all", label: "All" },
    { id: "gold", label: "Gold Jewellery" },
    { id: "silver", label: "Silver Ornaments" },
    { id: "bridal", label: "Bridal & Wedding" },
    { id: "purity", label: "BIS Hallmark Purity" },
    { id: "designs", label: "Unique Designs" },
    { id: "staff", label: "Polite Staff" },
    { id: "pricing", label: "Fair Making Charges" },
    { id: "custom", label: "Custom Orders" },
  ] as CategoryOption[],

  reviewLengths: [
    { id: "short", label: "1–2 Lines", linesText: "Short & Crisp" },
    { id: "medium", label: "2–3 Lines", linesText: "Balanced" },
    { id: "long", label: "4–5 Lines", linesText: "Detailed" },
  ] as ReviewLengthOption[],

  offerings: [
    "916 BIS Hallmarked Gold Jewellery & Ornaments",
    "Bridal, Wedding, Mangalsutra & Ranihaar Sets",
    "Pure Silver Jewellery, Idol Articles & Pooja Sahitya",
    "Diamond, Temple & Traditional Maharashtrian Jewellery",
    "Customised Jewellery Design & Old Gold Exchange",
    "Trusted Legacy of Purity & Craftsmanship Since 1997",
  ],
};

export type ShopConfig = typeof SHOP_CONFIG;
