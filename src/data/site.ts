export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  editorialSubtitle: string;
  address: {
    street: string;
    neighborhood: string;
    city: string;
    postcode: string;
    full: string;
    googleMapsUrl: string;
  };
  contact: {
    phone: string;
    phoneFormatted: string;
    emergencyPhone: string;
    emergencyPhoneFormatted: string;
    email: string;
  };
  hours: {
    regular: string;
    emergency: string;
    days: string;
    extended: string;
  };
  social: {
    facebook: string;
    twitter: string;
    instagram: string;
  };
  credentials: {
    cqc: string;
    registration: string;
    languages: string[];
    guarantee: string;
  };
  stats: {
    label: string;
    value: string;
    sublabel: string;
  }[];
}

export const siteConfig: SiteConfig = {
  name: "Didsbury Dental Practice",
  shortName: "Didsbury Dental",
  tagline: "State-of-the-Art Private & 24-Hour Emergency Dentistry in Manchester",
  editorialSubtitle: "Reinventing the dental experience through compassionate expertise, artistic precision, and round-the-clock emergency care.",
  address: {
    street: "90 Barlow Moor Road",
    neighborhood: "Didsbury",
    city: "Manchester",
    postcode: "M20 2PN",
    full: "90 Barlow Moor Road, Didsbury, Manchester M20 2PN",
    googleMapsUrl: "https://maps.google.com/?q=90+Barlow+Moor+Road+Manchester+M20+2PN",
  },
  contact: {
    phone: "01614450005",
    phoneFormatted: "0161 445 0005",
    emergencyPhone: "01614450005",
    emergencyPhoneFormatted: "0161 445 0005",
    email: "info@didsburydentalpractice.dentist",
  },
  hours: {
    days: "Monday – Sunday",
    regular: "08:00 to 23:30",
    emergency: "24 Hours / 365 Days a Year",
    extended: "Out-of-Hours Emergency Clinic After 6:00 PM Every Evening",
  },
  social: {
    facebook: "https://www.facebook.com/DidsburyDentalPractice",
    twitter: "https://twitter.com/DidsburyDent24",
    instagram: "https://www.instagram.com/didsburydentalpractice",
  },
  credentials: {
    cqc: "Care Quality Commission (CQC) Registered & Inspected",
    registration: "General Dental Council (GDC) Certified Practitioners",
    languages: ["English", "German", "French", "Polish", "Hindi", "Urdu", "Punjabi"],
    guarantee: "Same-Day Emergency Appointments Guaranteed — No Prior Registration Required",
  },
  stats: [
    { value: "24/7", label: "Urgent Care", sublabel: "Direct emergency access 365 days a year" },
    { value: "30k+", label: "Smiles Restored", sublabel: "Over two decades of clinical trust in Didsbury" },
    { value: "7", label: "Languages Spoken", sublabel: "Multilingual team welcoming diverse communities" },
    { value: "0%", label: "Finance Available", sublabel: "Flexible bespoke payment plans for treatments" },
  ],
};
