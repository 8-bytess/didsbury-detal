export interface FeeItem {
  id: string;
  category: "examination" | "hygiene" | "fillings" | "extractions" | "crowns" | "dentures" | "endodontics" | "cosmetic" | "orthodontics" | "implants";
  title: string;
  price: string;
  description: string;
  highlight?: boolean;
}

export const feeCategories = [
  { id: "all", label: "Full Price Guide" },
  { id: "examination", label: "Consultation & Diagnostics" },
  { id: "hygiene", label: "Hygiene & Gum Care" },
  { id: "fillings", label: "Fillings & Restorations" },
  { id: "extractions", label: "Tooth Extractions" },
  { id: "crowns", label: "Crowns, Veneers & Bridges" },
  { id: "endodontics", label: "Root Canal Therapy" },
  { id: "dentures", label: "Dentures & Guards" },
  { id: "cosmetic", label: "Teeth Whitening" },
  { id: "orthodontics", label: "Braces & Aligners" },
  { id: "implants", label: "Dental Implants" },
] as const;

export const feesData: FeeItem[] = [
  // Examination & Diagnostics
  {
    id: "new-patient-exam",
    category: "examination",
    title: "New Patient Comprehensive Examination",
    price: "£65",
    description: "Includes digital X-rays, oral cancer screening, full periodontal assessment, and high-definition colour photo records.",
    highlight: true,
  },
  {
    id: "recall-exam",
    category: "examination",
    title: "Recall Examination",
    price: "£55",
    description: "Routine follow-up oral health review including oral cancer screening and periodontal health checks.",
  },
  {
    id: "bitewing-xray",
    category: "examination",
    title: "Digital Bitewing / Periapical X-Rays",
    price: "Included",
    description: "Small diagnostic digital radiographs included with consultation.",
  },
  {
    id: "opg-xray",
    category: "examination",
    title: "Large Digital Panoramic OPG X-Ray",
    price: "From £100",
    description: "Full jaw panoramic radiograph for wisdom teeth, jaw joints, and full implant viability.",
  },

  // Hygiene & Periodontics
  {
    id: "airflow-stain",
    category: "hygiene",
    title: "Airflow® Stain Removal",
    price: "From £20",
    description: "Next-generation warm-water and micro-powder air polishing for rapid stain lift.",
    highlight: true,
  },
  {
    id: "routine-hygiene",
    category: "hygiene",
    title: "Routine Hygiene Appointment",
    price: "From £80",
    description: "Professional ultrasonic descaling, biofilm removal, and personalized oral hygiene coaching.",
  },
  {
    id: "heavily-stained-hygiene",
    category: "hygiene",
    title: "Hygiene Appointment (Heavily Stained Cases)",
    price: "£120",
    description: "Extended thorough clean and Airflow stain removal for heavy smokers and coffee lovers.",
  },
  {
    id: "periodontitis-treatment",
    category: "hygiene",
    title: "Periodontitis Deep Scaling Treatment",
    price: "£180 Per quadrant",
    description: "Subgingival root surface debridement and bacterial decontamination under local anaesthetic.",
  },

  // Fillings & Direct Restorations
  {
    id: "white-fillings",
    category: "fillings",
    title: "Composite White Fillings",
    price: "From £120",
    description: "Direct white fillings built up in incremental natural layers and bonded securely to the tooth.",
  },
  {
    id: "temporary-fillings",
    category: "fillings",
    title: "Temporary Emergency Fillings",
    price: "From £50",
    description: "Protective soothing fillings placed in emergency situations until definitive treatment.",
  },

  // Extractions
  {
    id: "simple-extraction",
    category: "extractions",
    title: "Simple Tooth Extraction",
    price: "From £200",
    description: "Uncomplicated extraction of loose or single-rooted tooth not requiring surgical bone removal.",
  },
  {
    id: "surgical-extraction",
    category: "extractions",
    title: "Surgical / Broken Tooth Extraction",
    price: "From £400",
    description: "Complicated extraction of broken teeth, impacted wisdom teeth, or teeth requiring minor bone relief.",
  },

  // Crowns, Inlays, Veneers, Bridges
  {
    id: "pfm-crown",
    category: "crowns",
    title: "Porcelain Fused to Metal Crown",
    price: "From £590",
    description: "Durable high-strength crown consisting of porcelain fused to a precious or semi-precious substructure.",
  },
  {
    id: "all-porcelain-crown",
    category: "crowns",
    title: "All-Porcelain Cosmetic Crown (e.max/Zirconia)",
    price: "From £590",
    description: "Metal-free, ultra-aesthetic crown designed for visible smiles and lifelike light transmission.",
    highlight: true,
  },
  {
    id: "gold-crown",
    category: "crowns",
    title: "Full Gold Crown",
    price: "From £700",
    description: "Traditional gold crown recognized for unsurpassed durability and minimal opposing tooth wear on back molars.",
  },
  {
    id: "post-core",
    category: "crowns",
    title: "Post & Core Reinforcement",
    price: "From £100",
    description: "Fibreglass or cast post restoration providing vital structural support for endodontically treated teeth.",
  },
  {
    id: "veneers",
    category: "crowns",
    title: "Artisanal Porcelain Veneers",
    price: "From £590",
    description: "Thin custom porcelain shells to reshape, whiten, and perfect smile symmetry with minimal prep.",
  },
  {
    id: "inlays-onlays",
    category: "crowns",
    title: "Precision Inlays & Onlays",
    price: "From £450",
    description: "Laboratory-milled ceramic fillings for large cavities where sufficient healthy tooth structure remains.",
  },
  {
    id: "dental-bridges",
    category: "crowns",
    title: "Fixed Dental Bridges",
    price: "From £550 Per unit",
    description: "Permanent non-removable tooth replacement anchored securely to neighboring anchor teeth.",
  },

  // Root Canal Therapy
  {
    id: "incisor-root-canal",
    category: "endodontics",
    title: "Incisors & Canines Root Canal Treatment",
    price: "From £300 Per Stage",
    description: "Microscopic endodontic therapy for front teeth to remove infection and prevent extraction.",
  },
  {
    id: "premolar-root-canal",
    category: "endodontics",
    title: "Premolars Root Canal Treatment",
    price: "£300 Per Stage",
    description: "Dual-canal endodontic disinfection and hermetic bioceramic sealing.",
  },
  {
    id: "molar-root-canal",
    category: "endodontics",
    title: "Molars Root Canal Treatment",
    price: "From £650",
    description: "Complex multi-rooted molar therapy with advanced rotary instrumentation and ultrasonic irrigation.",
  },
  {
    id: "emergency-extirpation",
    category: "endodontics",
    title: "Emergency Nerve Extirpation & Pain Relief",
    price: "From £300",
    description: "Immediate removal of inflamed pulp and antibacterial dressing for instant severe pain relief.",
    highlight: true,
  },

  // Dentures & Guards
  {
    id: "acrylic-dentures",
    category: "dentures",
    title: "Acrylic Dentures (Full or Partial)",
    price: "From £550",
    description: "Natural-looking acrylic prosthetic teeth custom contoured for comfortable everyday wear.",
  },
  {
    id: "immediate-dentures",
    category: "dentures",
    title: "Immediate Dentures",
    price: "£350",
    description: "Provisional denture placed immediately following extractions so you never leave without teeth.",
  },
  {
    id: "cobalt-chrome",
    category: "dentures",
    title: "Cobalt Chrome Metal-Framed Dentures",
    price: "From £850",
    description: "Lightweight, ultra-thin chrome framework with discrete precision clasps for superior stability.",
  },
  {
    id: "valplast-denture",
    category: "dentures",
    title: "Valplast® Flexible Unbreakable Dentures",
    price: "From £950",
    description: "Metal-free flexible nylon denture that blends seamlessly with your natural gum tissue.",
  },
  {
    id: "denture-repair",
    category: "dentures",
    title: "Denture Repair & Reline",
    price: "From £150",
    description: "Rapid turnaround on fractured acrylics, tooth additions, and internal resurfacing for tighter fit.",
  },
  {
    id: "mouth-guard",
    category: "dentures",
    title: "Custom Nightguards & Sports Shields",
    price: "From £150",
    description: "Custom-moulded protective oral guards for bruxism (teeth grinding) and contact sports protection.",
  },

  // Cosmetic Whitening
  {
    id: "enlighten-whitening",
    category: "cosmetic",
    title: "Enlighten® Evolution Whitening System",
    price: "From £550",
    description: "Guaranteed Vita shade B1 results combining custom sealed trays, home wear, and in-surgery boost.",
    highlight: true,
  },
  {
    id: "enlighten-refill",
    category: "cosmetic",
    title: "Enlighten® Top-Up Refill Syringe",
    price: "From £95",
    description: "Refill syringes for patients maintaining their dazzling B1 smile brilliance throughout the year.",
  },
  {
    id: "zoom-whitening",
    category: "cosmetic",
    title: "Philips ZOOM! At-Home Whitening Kit",
    price: "£350",
    description: "Custom-fitted trays with clinically formulated carbamide peroxide gel for gentle home lightening.",
  },

  // Orthodontics
  {
    id: "ortho-consultation",
    category: "orthodontics",
    title: "Comprehensive Orthodontic Consultation",
    price: "Free with Plan",
    description: "Includes 3D intraoral simulation, photographic evaluation, and digital ClinCheck outcome review.",
  },
  {
    id: "invisalign-aligners",
    category: "orthodontics",
    title: "Invisalign® Clear Aligners (Dual Arch)",
    price: "From £3950",
    description: "Full dual-arch invisible aligner treatment with SmartTrack technology and progress checks.",
    highlight: true,
  },
  {
    id: "fastbraces",
    category: "orthodontics",
    title: "Fastbraces® & Ceramic Braces",
    price: "From £1500",
    description: "Rapid tooth movement technology with clear ceramic brackets for fast cosmetic alignment.",
  },
  {
    id: "ortho-retainer",
    category: "orthodontics",
    title: "Vivera® / Bonded Fixed Retainer",
    price: "From £140",
    description: "Custom retainers to prevent teeth from drifting back after orthodontic treatment.",
  },

  // Dental Implants
  {
    id: "implant-consultation",
    category: "implants",
    title: "Implant Assessment & Viability Scan",
    price: "£55",
    description: "Includes diagnostic X-rays, bone volume measurement, and tailored digital treatment outline.",
  },
  {
    id: "single-implant",
    category: "implants",
    title: "Single Titanium Dental Implant with Crown",
    price: "From £2500",
    description: "Surgical titanium fixture, custom abutment, and handcrafted natural porcelain crown complete.",
    highlight: true,
  },
  {
    id: "bone-grafting",
    category: "implants",
    title: "Surgical Bone Grafting / Sinus Lift",
    price: "From £500",
    description: "Rebuilding healthy bone volume to support long-term implant anchorage when bone is depleted.",
  },
  {
    id: "implant-bridge",
    category: "implants",
    title: "2-Implant Supported 3-Unit Bridge",
    price: "£4900",
    description: "Fixed non-removable ceramic bridge replacing 3 adjacent teeth on two titanium implants.",
  },
  {
    id: "all-on-four",
    category: "implants",
    title: "All-on-4® Full Arch Immediate Load",
    price: "From £8500",
    description: "Complete arch replacement with 4 implants and same-day immediate fixed aesthetic bridge.",
    highlight: true,
  },
];
