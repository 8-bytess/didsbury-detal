export interface NavChild {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  badge?: string;
  children?: NavChild[];
}

export const navigationItems: NavItem[] = [
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Treatments",
    href: "/treatments",
    children: [
      { label: "Emergency 24/7 Care", href: "/emergency" },
      { label: "Dental Implants", href: "/treatments/dental-implants" },
      { label: "Cosmetic Dentistry", href: "/treatments/cosmetic" },
      { label: "Invisalign & Aligners", href: "/treatments/orthodontics" },
      { label: "Root Canal Therapy", href: "/treatments/restorative" },
      { label: "Hygiene & Airflow", href: "/treatments/hygiene" },
    ],
  },
  {
    label: "Fees",
    href: "/fees",
  },
  {
    label: "Emergency 24/7",
    href: "/emergency",
  },
  {
    label: "Gallery",
    href: "/gallery",
  },
  {
    label: "More",
    href: "#",
    children: [
      { label: "Clinical FAQs", href: "/faqs" },
      { label: "Practice Journal", href: "/blog" },
      { label: "Contact & Directions", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy-policy" },
    ],
  },
];

// All pages for mobile drawer and sitemap
export const allPagesNavigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Treatments",
    href: "/treatments",
    children: [
      { label: "Emergency 24/7 Care", href: "/emergency" },
      { label: "Dental Implants", href: "/treatments/dental-implants" },
      { label: "Cosmetic Dentistry", href: "/treatments/cosmetic" },
      { label: "Invisalign & Aligners", href: "/treatments/orthodontics" },
      { label: "Root Canal Therapy", href: "/treatments/restorative" },
      { label: "Hygiene & Airflow", href: "/treatments/hygiene" },
    ],
  },
  { label: "Treatment Fees", href: "/fees" },
  { label: "Emergency 24/7", href: "/emergency" },
  { label: "Smile Gallery", href: "/gallery" },
  { label: "Clinical FAQs", href: "/faqs" },
  { label: "Journal & Insights", href: "/blog" },
  { label: "Contact Practice", href: "/contact" },
];
