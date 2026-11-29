export interface FAQItem {
  id: string;
  category: "registration" | "emergency" | "pricing" | "phobia" | "treatments";
  question: string;
  answer: string;
}

export const faqsData: FAQItem[] = [
  {
    id: "faq-1",
    category: "registration",
    question: "Do private dentists take on NHS patients?",
    answer: "At Didsbury Dental Practice, we operate purely as a private dental practice. While traditional NHS dental practices frequently carry lengthy multi-month waiting lists, our goal is to guarantee appointment access for both planned treatments and acute emergencies—regardless of whether or not you have previously registered with us. Our reason for remaining purely private is to ensure our patients receive extended, unhurried appointment times, hospital-grade materials, and advanced cosmetic and implant services that simply cannot be accommodated under NHS funding restrictions.",
  },
  {
    id: "faq-2",
    category: "registration",
    question: "Are private dentists better than NHS ones?",
    answer: "While dentists across both systems receive rigorous clinical training, choosing a private practice provides decisive advantages: 1) Significantly wider range of modern treatments, including Invisalign, dental implants, laser therapy, and advanced porcelain veneers; 2) Extended appointment lengths where you are never rushed and every question is answered in depth; 3) A relaxed, non-clinical boutique environment specifically designed to alleviate anxiety; and 4) Bespoke treatment plans that prioritize biological preservation rather than restrictive formulaic bands.",
  },
  {
    id: "faq-3",
    category: "pricing",
    question: "How much do private dentists cost?",
    answer: "The cost of private dental care reflects the superior clinical materials, bespoke dental laboratory craft, and extended one-to-one clinician time. At Didsbury Dental Practice, our fee guide is completely transparent: New Patient Comprehensive Examinations are £65 (including digital X-rays and cancer screening), routine hygiene starts from £80, composite white fillings start from £120, cosmetic porcelain crowns start from £590, and professional whitening starts from £95. You receive a fully itemized written quote before any clinical treatment commences.",
  },
  {
    id: "faq-4",
    category: "pricing",
    question: "Are private dentists expensive? Do you offer finance?",
    answer: "We understand that investing in your health and smile is a major decision. That is why we offer flexible dental payment plans, including 0% interest-free finance over 6 to 12 months, as well as extended low-interest options over up to 36 months. This allows you to spread the cost of complex procedures like implants, veneers, or orthodontics into manageable monthly payments with zero surprise charges.",
  },
  {
    id: "faq-5",
    category: "treatments",
    question: "Can private dentists do tooth fillings? What materials do you use?",
    answer: "Yes, absolutely. Private dentists carry out all general dental restorative treatments. Unlike standard NHS amalgam silver fillings (which contain mercury and require removing healthy tooth structure to create mechanical undercuts), we exclusively place biomimetic composite resin white fillings. These are layered in natural tooth shades, bonded directly to enamel and dentin, and preserve maximum healthy tooth tissue.",
  },
  {
    id: "faq-6",
    category: "emergency",
    question: "How do I access your 24-hour emergency dentist service?",
    answer: "If you are experiencing severe toothache, acute swelling, bleeding, broken teeth, or a dislodged crown, simply call our emergency telephone line on 0161 445 0005. Our clinic operates out-of-hours triage every single evening after 6:00 PM and throughout weekends and bank holidays. We guarantee same-day urgent care appointments, and you do not need to be a previously registered patient.",
  },
  {
    id: "faq-7",
    category: "emergency",
    question: "What happens during an emergency dental appointment?",
    answer: "During an emergency appointment, our immediate priority is rapid pain eradication and clinical stabilization. We begin with a focused clinical examination and digital radiography to diagnose the underlying infection or trauma. We then administer local anaesthesia or gentle sedation, perform emergency nerve extirpation, temporary stabilization, or extraction as required, and provide prescriptions for pain relief or antibiotics.",
  },
  {
    id: "faq-8",
    category: "phobia",
    question: "I have extreme dental phobia. How can you help me?",
    answer: "You are not alone—over half of adult patients experience varying degrees of dental anxiety. Didsbury Dental Practice was deliberately designed as a peaceful, leafy sanctuary to counter clinical fear. We offer IV conscious sedation and gentle inhalation sedation for anxious patients. Under sedation, you enter a deeply peaceful, dreamy state where time flies by and you will remember little to nothing of the procedure, while your smile is safely restored.",
  },
  {
    id: "faq-9",
    category: "treatments",
    question: "What is the difference between Enlighten Whitening and regular whitening?",
    answer: "Enlighten® Evolution is the only patented whitening system worldwide that guarantees Vita shade B1 (the lightest natural shade available) regardless of your starting tooth colour. It combines custom-made sealed micro-trays worn at home for 14 nights with an in-surgery power boost. Its specialized desensitizing agents ensure exceptional comfort, unlike over-the-counter kits that frequently trigger painful tooth sensitivity.",
  },
  {
    id: "faq-10",
    category: "registration",
    question: "Where is Didsbury Dental Practice located and is there parking?",
    answer: "We are located at 90 Barlow Moor Road in the vibrant, leafy suburb of Didsbury in South Manchester (postcode M20 2PN). We are easily accessible from Manchester City Centre, the M60, and Manchester Airport. Free dedicated patient parking is available directly at the practice premises.",
  },
];
