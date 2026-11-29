export interface Treatment {
  id: string;
  slug: string;
  name: string;
  shortTitle: string;
  category: "emergency" | "implants" | "cosmetic" | "orthodontics" | "restorative" | "hygiene";
  tagline: string;
  description: string;
  fullOverview: string[];
  startingPrice: string;
  priceNote?: string;
  duration: string;
  suitableFor: string[];
  clinicalSteps: {
    title: string;
    description: string;
  }[];
  keyBenefits: string[];
  featuredImage: string;
  diagramFocus?: "crown" | "root" | "enamel" | "implant" | "alignment";
  emergencyFlag?: boolean;
}

export const treatmentCategories = [
  { id: "all", label: "All Treatments" },
  { id: "emergency", label: "Emergency 24/7" },
  { id: "implants", label: "Dental Implants" },
  { id: "cosmetic", label: "Cosmetic Dentistry" },
  { id: "orthodontics", label: "Orthodontics & Aligners" },
  { id: "restorative", label: "Restorative & Root Canals" },
  { id: "hygiene", label: "Hygiene & Laser Care" },
] as const;

export const treatmentsData: Treatment[] = [
  {
    id: "emergency-care",
    slug: "emergency-dentist-manchester",
    name: "24-Hour Emergency Dental Care",
    shortTitle: "Emergency 24/7",
    category: "emergency",
    tagline: "Immediate private out-of-hours dental relief, 365 days a year in Didsbury.",
    description: "Rapid pain relief, infection control, and trauma stabilization. Open late evenings and round-the-clock with guaranteed same-day appointments.",
    fullOverview: [
      "Dental emergencies are deeply distressing and often strike outside conventional business hours. At Didsbury Dental Practice, we operate a dedicated urgent triage service designed to provide rapid pain relief, clinical stability, and restorative solutions when you need them most.",
      "You do not need to be a previously registered patient with our practice to access emergency care. Anyone experiencing dental trauma, swelling, uncontrolled pain, or lost crowns/fillings can call our dedicated emergency helpline or attend our clinic."
    ],
    startingPrice: "From £50",
    priceNote: "Emergency examination & pain relief from £50; full breakdown provided upfront before any treatment.",
    duration: "30 – 60 minutes",
    suitableFor: [
      "Severe or persistent toothache keeping you awake at night",
      "Acute facial swelling, gum abscesses, or suspected dental infections",
      "Broken, fractured, or chipped incisors and molars",
      "Knocked-out (avulsed) teeth following sports injuries or accidents",
      "Dislodged crowns, broken bridges, or damaged dentures"
    ],
    clinicalSteps: [
      {
        title: "1. Rapid Triage & Contact",
        description: "Call 0161 445 0005 directly. We assess your urgency and allocate an immediate appointment slot."
      },
      {
        title: "2. Comprehensive Diagnostic Assessment",
        description: "High-resolution digital X-rays and vitality testing to pinpoint the source of pain."
      },
      {
        title: "3. Immediate Pain Eradication",
        description: "Profound local anaesthesia, emergency nerve extirpation, drainage, or temporary restoration."
      },
      {
        title: "4. Definitive Follow-Up Plan",
        description: "Clear printed restorative plan outlining long-term care."
      }
    ],
    keyBenefits: [
      "Available 24 hours a day, 7 days a week, including bank holidays",
      "No pre-registration or referral needed",
      "Gentle compassionate care tailored for anxious patients",
      "On-site surgical, endodontic, and restorative capability"
    ],
    featuredImage: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
    diagramFocus: "root",
    emergencyFlag: true,
  },
  {
    id: "dental-implants",
    slug: "dental-implants",
    name: "Precision Titanium & Ceramic Dental Implants",
    shortTitle: "Dental Implants",
    category: "implants",
    tagline: "The gold standard for permanent, natural tooth replacement that lasts a lifetime.",
    description: "Biocompatible medical-grade titanium fixtures topped with handcrafted porcelain crowns, restoring bite strength, facial structure, and aesthetics.",
    fullOverview: [
      "A missing tooth affects more than just your smile—it impacts your bite, nutritional health, facial bone structure, and everyday confidence. Dental implants represent the most scientifically proven and enduring solution for missing teeth.",
      "Unlike conventional dentures or bridges, an implant replaces the entire anatomical tooth structure, including the root. This stimulates the alveolar bone, preventing bone loss and preserving facial fullness."
    ],
    startingPrice: "From £2500",
    priceNote: "Single implant with custom porcelain crown.",
    duration: "3 – 6 months total cycle",
    suitableFor: [
      "Single or multiple missing teeth due to trauma, decay, or gum disease",
      "Patients frustrated with loose, shifting acrylic dentures",
      "Those wishing to avoid cutting down healthy adjacent teeth for a bridge",
      "Complete arch restoration with bone preservation"
    ],
    clinicalSteps: [
      {
        title: "1. 3D Digital Assessment",
        description: "High-resolution 3D CBCT scans to evaluate bone density and plan surgical placement."
      },
      {
        title: "2. Gentle Precision Placement",
        description: "The titanium implant is placed into the jawbone under profound local anaesthesia or IV sedation."
      },
      {
        title: "3. Osseointegration Period",
        description: "Bone fuses directly to the implant surface, creating a permanent anchor."
      },
      {
        title: "4. Bespoke Porcelain Crown",
        description: "Custom porcelain crown shaded and contoured to match your natural smile."
      }
    ],
    keyBenefits: [
      "Looks, feels, and functions indistinguishably from natural teeth",
      "Preserves adjacent natural teeth without filing or reduction",
      "Maintains youthful jawline structure and halts facial bone loss",
      "0% interest-free finance options available"
    ],
    featuredImage: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80",
    diagramFocus: "implant",
  },
  {
    id: "all-on-4",
    slug: "all-on-four-dental-implants",
    name: "All-on-4® Full-Arch Smile Rehabilitation",
    shortTitle: "All-on-4 Implants",
    category: "implants",
    tagline: "Same-day complete arch tooth replacement on four strategically placed implants.",
    description: "Fixed, non-removable full arch replacement in a single session. Eliminates loose dentures and restores complete chewing function.",
    fullOverview: [
      "All-on-4 is an advanced surgical technique that anchors a complete arch of fixed teeth onto four strategically tilted implants, often eliminating the need for bone grafting.",
      "On the day of surgery, failing teeth are removed, four implants are placed, and your fixed aesthetic bridge is secured in place."
    ],
    startingPrice: "From £8500",
    duration: "Same-day immediate load",
    suitableFor: [
      "Patients with failing dentitions or loose teeth",
      "Denture wearers seeking permanent fixed stability",
      "Patients with depleted bone volume"
    ],
    clinicalSteps: [
      {
        title: "1. 3D Virtual Planning",
        description: "Comprehensive 3D scans and digital smile design."
      },
      {
        title: "2. Same-Day Transformation",
        description: "Implants placed and fixed temporary bridge secured."
      },
      {
        title: "3. Definitive Zirconia Handover",
        description: "Final museum-grade ceramic bridge fitted."
      }
    ],
    keyBenefits: [
      "Fixed, non-removable solution with no palate coverage",
      "Completed in a single day ('Teeth in a Day')",
      "Avoids costly bone grafts in most cases"
    ],
    featuredImage: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80",
    diagramFocus: "implant",
  },
  {
    id: "porcelain-veneers",
    slug: "cosmetic",
    name: "Artisanal Cosmetic Dentistry & Porcelain Veneers",
    shortTitle: "Cosmetic Dentistry",
    category: "cosmetic",
    tagline: "Ultra-thin, bespoke ceramic shells crafted to redesign smile proportion, shade, and harmony.",
    description: "Individually handcrafted from lithium disilicate porcelain, correcting discoloration, minor misalignment, chips, and irregular spacing.",
    fullOverview: [
      "Cosmetic dentistry at Didsbury Dental is an artistic discipline. Our bespoke porcelain veneers and composite smile makeovers are designed to replicate the subtle translucency and light reflection of youthful natural enamel.",
      "We practice minimally invasive dentistry. Before touching any natural enamel, we create an intra-oral diagnostic mock-up so you can test and approve your new smile in 3D."
    ],
    startingPrice: "From £590",
    duration: "2 – 3 visits over 2 weeks",
    suitableFor: [
      "Discolored or fluorosis-stained teeth",
      "Chipped, cracked, or worn down edges",
      "Gaps (diastemas) and uneven spacing",
      "Mildly crooked teeth seeking rapid alignment"
    ],
    clinicalSteps: [
      {
        title: "1. Smile Architecture Consultation",
        description: "Facial analysis, photography, and digital 3D smile design."
      },
      {
        title: "2. Conservative Micro-Preparation",
        description: "Minimal 0.3mm enamel prep and provisional aesthetic veneers."
      },
      {
        title: "3. Master Ceramist Handcrafting",
        description: "Layered e.max porcelain with natural mamelon characteristics."
      },
      {
        title: "4. Precision Resin Bonding",
        description: "Permanently bonded under isolation for decades of beauty."
      }
    ],
    keyBenefits: [
      "Hyper-realistic translucency indistinguishable from natural enamel",
      "Stain-resistant non-porous ceramic surface",
      "Reversible 'trial smile' preview before final fabrication"
    ],
    featuredImage: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1200&q=80",
    diagramFocus: "enamel",
  },
  {
    id: "teeth-whitening",
    slug: "teeth-whitening",
    name: "Professional Dual-Action Teeth Whitening",
    shortTitle: "Teeth Whitening",
    category: "cosmetic",
    tagline: "Enlighten® B1 Guaranteed Whitening & Philips ZOOM! in-surgery brilliance.",
    description: "Safely lift stubborn stains from coffee, tea, and age. Clinically formulated whitening systems with near-zero tooth sensitivity.",
    fullOverview: [
      "We are proud providers of Enlighten® Evolution—the only whitening system worldwide that guarantees Vita shade B1 regardless of starting tooth color.",
      "We also offer Philips ZOOM! in-practice laser whitening for an immediate lift of up to 8 shades in just 60 minutes."
    ],
    startingPrice: "From £95",
    duration: "1 hour in-clinic or 2-week home protocol",
    suitableFor: [
      "Yellowing or dull enamel from aging",
      "Coffee, tea, and red wine surface stains",
      "Pre-wedding or special event smile boost"
    ],
    clinicalSteps: [
      {
        title: "1. Custom Whitening Trays",
        description: "Digital scans produce precision-sealed micro-trays."
      },
      {
        title: "2. Overnight Home Priming",
        description: "Active carbamide peroxide gel worn gently over 14 nights."
      },
      {
        title: "3. In-Chair Booster Application",
        description: "Final 40-minute in-surgery power boost locks in the B1 shade."
      }
    ],
    keyBenefits: [
      "Guaranteed B1 shade with Enlighten system",
      "Integrated desensitizing agents protect enamel",
      "Long-lasting results easily maintained at home"
    ],
    featuredImage: "https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=1200&q=80",
    diagramFocus: "enamel",
  },
  {
    id: "invisalign",
    slug: "orthodontics",
    name: "Invisalign® Clear Aligners & Orthodontics",
    shortTitle: "Invisalign & Aligners",
    category: "orthodontics",
    tagline: "Straighten your smile discreetly without metal brackets or dietary restrictions.",
    description: "Custom-milled from patented SmartTrack® material, clear aligners gently shift teeth into optimal functional alignment with complete discretion.",
    fullOverview: [
      "Orthodontics at Didsbury Dental is subtle and comfortable. With modern clear aligner technology, adults and teenagers can achieve beautifully aligned teeth without metal brackets.",
      "Our high-speed 3D intraoral scanner maps out your entire treatment, showing you a step-by-step animation of how your teeth will move before you commit."
    ],
    startingPrice: "From £1500",
    duration: "4 – 12 months average",
    suitableFor: [
      "Crowded or overlapping front teeth",
      "Gaps and uneven spacing between teeth",
      "Overbite, underbite, and crossbite alignment",
      "Orthodontic relapse from childhood braces"
    ],
    clinicalSteps: [
      {
        title: "1. 3D ClinCheck® Digital Scan",
        description: "Digital simulation maps out precise micro-movements."
      },
      {
        title: "2. Custom Aligner Sets",
        description: "Receive sets of clear, virtually invisible aligners."
      },
      {
        title: "3. Progressive Alignment",
        description: "Switch trays every 7 to 10 days for gentle movement."
      },
      {
        title: "4. Retention Safeguard",
        description: "Vivera retainers keep your teeth straight for life."
      }
    ],
    keyBenefits: [
      "Virtually invisible in social and professional environments",
      "Removable for effortless eating and brushing",
      "Digital 3D outcome preview before starting"
    ],
    featuredImage: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1200&q=80",
    diagramFocus: "alignment",
  },
  {
    id: "root-canal",
    slug: "restorative",
    name: "Microscopic Root Canal Therapy (Endodontics)",
    shortTitle: "Root Canal Therapy",
    category: "restorative",
    tagline: "Pain-free root canal treatment using dental operating microscopes to save your natural tooth.",
    description: "Microscopic endodontics removes bacterial infection from the pulp canal system, instantly relieving pain and preventing tooth extraction.",
    fullOverview: [
      "Root canal therapy has an undeserved reputation for discomfort. In modern endodontics, the procedure is no more uncomfortable than having a routine filling—in fact, it provides immediate relief from excruciating toothache.",
      "Our practice uses advanced rotary nickel-titanium instruments and operating microscopes to thoroughly sterilize and seal the root canals, preserving your natural tooth."
    ],
    startingPrice: "From £300",
    duration: "1 – 2 appointments",
    suitableFor: [
      "Severe throbbing or spontaneous toothache",
      "Lingering sensitivity to hot and cold liquids",
      "Darkening of a traumatized tooth",
      "Swelling or abscess on the gum line"
    ],
    clinicalSteps: [
      {
        title: "1. Complete Pain-Free Numbness",
        description: "Profound local anaesthesia guarantees complete comfort."
      },
      {
        title: "2. Microscopic Cleaning & Disinfection",
        description: "High magnification access removes infected pulp tissue."
      },
      {
        title: "3. Hermetic Bioceramic Sealing",
        description: "Canals sealed with biocompatible gutta-percha."
      },
      {
        title: "4. Protective Ceramic Crown",
        description: "Reinforces the tooth to prevent fractures."
      }
    ],
    keyBenefits: [
      "Pain-free procedure that eliminates toothache immediately",
      "Preserves your natural tooth and natural jawbone support",
      "High clinical success rate exceeding 95%"
    ],
    featuredImage: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
    diagramFocus: "root",
  },
  {
    id: "crowns-bridges",
    slug: "crown-and-bridges",
    name: "Crowns, Inlays & Fixed Dental Bridges",
    shortTitle: "Crowns & Bridges",
    category: "restorative",
    tagline: "Restore structural strength and aesthetic vitality to heavily filled, fractured, or missing teeth.",
    description: "Custom-milled from zirconia, e.max, or porcelain-fused-to-gold, protecting weakened tooth structure and bridging missing spaces.",
    fullOverview: [
      "When a tooth has undergone extensive decay or fractures, a dental crown acts as a protective cap that encases the tooth.",
      "Dental bridges bridge the gap created by missing teeth, anchored securely to neighboring teeth."
    ],
    startingPrice: "From £550",
    duration: "2 visits over 10 days",
    suitableFor: [
      "Large, broken, or failing amalgam fillings",
      "Cracked tooth syndrome with pain on biting",
      "Teeth treated with root canal therapy needing reinforcement"
    ],
    clinicalSteps: [
      {
        title: "1. Precision Preparation",
        description: "Tooth gently prepared under local anaesthetic."
      },
      {
        title: "2. Optical 3D Impression",
        description: "High-definition digital scan without messy putty."
      },
      {
        title: "3. Permanent Bonding",
        description: "Custom milled crown bonded with dental resin."
      }
    ],
    keyBenefits: [
      "Restores full chewing capacity to heavily damaged teeth",
      "Natural shade matching with lifelike optical translucency"
    ],
    featuredImage: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80",
    diagramFocus: "crown",
  },
  {
    id: "hygiene-airflow",
    slug: "hygiene",
    name: "Airflow® Dental Hygiene & Periodontal Care",
    shortTitle: "Hygiene & Airflow",
    category: "hygiene",
    tagline: "Next-generation guided biofilm therapy and warm-water stain removal.",
    description: "Swiss Airflow® technology effortlessly sweeps away plaque, tartar, and stubborn coffee or tobacco stains using a gentle jet of warm water and micronized powder.",
    fullOverview: [
      "Healthy gums are the essential foundation of any beautiful smile. Periodontal disease is the leading cause of adult tooth loss and is linked to systemic health issues.",
      "Our dental hygiene department utilizes Airflow® Guided Biofilm Therapy—a gentle cleaning protocol that uses warm water and erythritol powder to clean every crevice without scraping sensitive enamel."
    ],
    startingPrice: "From £20",
    duration: "30 – 45 minutes",
    suitableFor: [
      "Bleeding, tender, or inflamed gums",
      "Heavy tea, coffee, nicotine, or red wine stains",
      "Patients with implants, veneers, or braces"
    ],
    clinicalSteps: [
      {
        title: "1. Biofilm Disclosure",
        description: "Organic dye highlights invisible bacterial biofilm."
      },
      {
        title: "2. Warm Airflow® Decontamination",
        description: "Pleasant spray of warm water and powder lifts stains."
      },
      {
        title: "3. Ultrasonic Micro-Scaling",
        description: "Gentle removal of hardened calculus deposits."
      }
    ],
    keyBenefits: [
      "Warm-water cleaning suitable for highly sensitive teeth",
      "Instant removal of heavy dark stains without enamel scraping",
      "Essential protection against gum recession and periodontitis"
    ],
    featuredImage: "https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=1200&q=80",
    diagramFocus: "enamel",
  },
  {
    id: "dental-sedation",
    slug: "sedation",
    name: "Conscious Dental Sedation for Anxious Patients",
    shortTitle: "Dental Sedation",
    category: "hygiene",
    tagline: "Complete relaxation and calm for nervous, phobic, or anxious dental patients.",
    description: "Gentle IV conscious sedation and inhalation sedation allow you to receive comprehensive dental care in a state of tranquil, worry-free dreaminess.",
    fullOverview: [
      "Dental phobia is common. At Didsbury Dental Practice, we have cultivated a reputation as Manchester’s premier sanctuary for nervous patients.",
      "Under conscious sedation, you remain responsive but deeply relaxed, with zero anxiety or awareness of time passing."
    ],
    startingPrice: "From £150",
    duration: "Varies by procedure",
    suitableFor: [
      "Severe dental anxiety or phobia",
      "Overactive gag reflex",
      "Lengthy surgical implant procedures"
    ],
    clinicalSteps: [
      {
        title: "1. Compassionate Consultation",
        description: "Review medical history and anxieties in a relaxed setting."
      },
      {
        title: "2. Gentle Sedation Administration",
        description: "Certified sedationist induces immediate deep calm."
      },
      {
        title: "3. Peaceful Care & Recovery",
        description: "Treatment performed with continuous vital sign monitoring."
      }
    ],
    keyBenefits: [
      "Transforms dental appointments into a peaceful, relaxing experience",
      "Allows extensive multi-stage treatments in a single visit",
      "Managed by certified sedationists with continuous monitoring"
    ],
    featuredImage: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80",
    diagramFocus: "root",
  }
];

export function getTreatmentBySlug(slug: string): Treatment {
  if (!slug) return treatmentsData[1];
  const s = slug.toLowerCase().trim().replace(/^\/+|\/+$/g, '');

  // 1. Exact match on slug or id
  const exact = treatmentsData.find((t) => t.slug === s || t.id === s);
  if (exact) return exact;

  // 2. Exact match on category
  const catMatch = treatmentsData.find((t) => t.category === s);
  if (catMatch) return catMatch;

  // 3. Aliases matching
  if (s === 'cosmetic' || s === 'veneers' || s === 'dental-veneers' || s === 'cosmetic-dentistry') {
    return treatmentsData.find((t) => t.id === 'porcelain-veneers')!;
  }
  if (s === 'orthodontics' || s === 'aligners' || s === 'invisalign' || s === 'invisible-braces-invisalign' || s === 'braces') {
    return treatmentsData.find((t) => t.id === 'invisalign')!;
  }
  if (s === 'restorative' || s === 'root' || s === 'root-canal' || s === 'root-canals' || s === 'endodontics') {
    return treatmentsData.find((t) => t.id === 'root-canal')!;
  }
  if (s === 'hygiene' || s === 'hygn' || s === 'dental-hygienist' || s === 'dental-hygiene' || s === 'airflow') {
    return treatmentsData.find((t) => t.id === 'hygiene-airflow')!;
  }
  if (s === 'implants' || s === 'dental-implants' || s === 'implant-dentistry') {
    return treatmentsData.find((t) => t.id === 'dental-implants')!;
  }
  if (s === 'emergency' || s === 'emergency-care' || s === 'emergency-dentist-manchester') {
    return treatmentsData.find((t) => t.id === 'emergency-care')!;
  }

  // 4. Substring match
  const subMatch = treatmentsData.find(
    (t) => t.slug.includes(s) || t.id.includes(s) || t.name.toLowerCase().includes(s)
  );
  if (subMatch) return subMatch;

  return treatmentsData[1];
}
