export interface TeamMember {
  id: string;
  name: string;
  role: string;
  credentials: string;
  gdcNumber: string;
  languages: string[];
  bio: string;
  specialisms: string[];
  quote: string;
  image: string;
}

export const teamData: TeamMember[] = [
  {
    id: "dr-ray-pabla",
    name: "Dr. Ray Pabla",
    role: "Managing Director & Principal Surgeon",
    credentials: "BDS (Manchester), MFDS RCS (Eng)",
    gdcNumber: "GDC No. 83872",
    languages: ["English", "Punjabi", "Hindi"],
    bio: "Founder and Clinical Director of Didsbury Dental Practice. Renowned for pioneering 24-hour emergency care, full-arch dental implants (All-on-4), and comprehensive cosmetic smile transformations.",
    specialisms: [
      "Dental Implantology & Bone Augmentation",
      "All-on-4® Immediate Full-Arch Rehabilitation",
      "Cosmetic Porcelain Veneers & Smile Makeovers",
      "Advanced Surgical Triage & Emergency Trauma",
    ],
    quote: "Our mission is simple: uncompromising clinical excellence and total empathy.",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "dr-khurram-aziz",
    name: "Dr. Khurram Aziz",
    role: "Senior Associate & Restorative Specialist",
    credentials: "BDS (Hons), MSc Restorative Dentistry",
    gdcNumber: "GDC No. 103441",
    languages: ["English", "Urdu", "Punjabi"],
    bio: "Specialist in complex restorative dentistry, microscopic endodontics, and minimal-prep aesthetic treatments. Highly praised for unhurried consultations and comforting nervous patients.",
    specialisms: [
      "Microscopic Endodontics (Root Canal Therapy)",
      "Crown & Fixed Bridgework",
      "Aesthetic Composite Tooth Recontouring",
      "Restorative Occlusion & Bite Rehabilitation",
    ],
    quote: "Preserving natural tooth structure through precision micro-dentistry.",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "dr-minhaz-rehman",
    name: "Dr. Minhaz Rehman",
    role: "Cosmetic & Orthodontic Dental Surgeon",
    credentials: "BDS (Newcastle), Invisalign Certified Provider",
    gdcNumber: "GDC No. 177920",
    languages: ["English", "French", "Urdu"],
    bio: "Focuses on orthodontic tooth alignment and minimally invasive aesthetic enhancements. Certified in Invisalign®, Six Month Smiles, and Damon Clear systems.",
    specialisms: [
      "Invisalign® Clear Aligners & Digital Orthodontics",
      "Enlighten® & Philips ZOOM! Cosmetic Whitening",
      "Minimally Invasive Composite Edge Bonding",
      "Dental Phobia Management & Inhalation Sedation",
    ],
    quote: "A beautiful smile is about facial harmony, health, and renewed confidence.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "sarah-lindqvist",
    name: "Sarah Lindqvist",
    role: "Lead Dental Hygienist & Periodontal Therapist",
    credentials: "BSc Dental Hygiene & Therapy",
    gdcNumber: "GDC No. 248910",
    languages: ["English", "German"],
    bio: "Sarah is passionate about preventative gum health and Guided Biofilm Therapy. Using our Swiss Airflow system, she delivers gentle, thorough cleans that leave patients with exceptionally smooth enamel and vital, pink gums.",
    specialisms: [
      "Airflow® Guided Biofilm Stain Removal",
      "Non-Surgical Periodontal Debridement",
      "Implant Maintenance & Peri-Implantitis Prevention",
      "Desensitizing Fluoride Therapies",
    ],
    quote: "Healthy gums are the silent bedrock of every long-lasting smile.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
  },
];
