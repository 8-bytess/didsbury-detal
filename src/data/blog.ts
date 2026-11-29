export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  readTime: string;
  image: string;
  content: string[];
}

export const blogPostsData: BlogPost[] = [
  {
    id: "blog-1",
    slug: "can-braces-fix-an-overbite",
    title: "Can Braces Fix an Overbite? Treatment Options & What to Expect",
    excerpt: "An overbite occurs when the upper front teeth overlap significantly with the lower teeth. Explore how Invisalign and modern orthodontics achieve balanced bite harmony.",
    category: "Orthodontics",
    date: "February 2025",
    author: "Dr. Minhaz Rehman",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1000&q=80",
    content: [
      "While a small degree of overbite is completely normal in human dentition, an excessive vertical overlap (deep bite) can lead to premature tooth wear, jaw muscle strain, speech difficulties, and cosmetic self-consciousness.",
      "The good news is that modern orthodontics offers several discreet, efficient pathways to correct overbites in adults and teenagers alike. From clear aligner therapy like Invisalign® to ceramic fixed appliances, bite correction is now more comfortable and predictable than ever before.",
      "During your initial 3D digital scan at Didsbury Dental Practice, our software analyzes the relationship between your maxillary and mandibular arches. Using clear aligners equipped with precision bite ramps, we gently intrude the incisors while allowing posterior teeth to erupt into an ideal vertical height.",
      "Correction not only transforms the aesthetics of your profile but also safeguards your natural teeth from lifelong attrition and temporomandibular joint (TMJ) discomfort."
    ],
  },
  {
    id: "blog-2",
    slug: "what-can-you-eat-first-week-with-braces",
    title: "What Can You Eat in the First Week with Braces? A Comfort Guide",
    excerpt: "Starting your teeth-straightening journey? Discover the most delicious, nutritious, and soothing soft foods to enjoy while your teeth adjust to new aligners or brackets.",
    category: "Patient Care",
    date: "February 2025",
    author: "Sarah Lindqvist",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=1000&q=80",
    content: [
      "The first few days of starting orthodontic treatment—whether wearing Invisalign aligners or fixed clear brackets—are an adaptation period. Your periodontal ligaments are responding to gentle, continuous biological forces, making your teeth feel slightly tender on biting.",
      "The key to smooth sailing during week one is planning a diet centered around gentle, comforting textures that require minimal chewing force: velvety vegetable soups, fruit smoothies with Greek yogurt, scrambled eggs, mashed avocado, and warm oatmeal.",
      "Avoid hard, crunchy foods such as crusty sourdough, nuts, popcorn kernels, and sticky toffee that could dislodge attachments or aggravate tender teeth.",
      "Remember: mild discomfort typically peaks at 48 hours and completely settles within five to seven days as your mouth adapts."
    ],
  },
  {
    id: "blog-3",
    slug: "is-sparkling-water-bad-for-your-teeth",
    title: "Is Sparkling Water Bad for Your Teeth? Dental Enamel & Carbonation",
    excerpt: "Many people choose sparkling water as a healthier alternative to sugary soft drinks. But does carbonic acid erode natural tooth enamel?",
    category: "Preventative Health",
    date: "January 2025",
    author: "Dr. Khurram Aziz",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=80",
    content: [
      "Plain carbonated water is created by infusing ordinary water with carbon dioxide under pressure, forming a weak carbonic acid with a pH typically between 5.0 and 6.0.",
      "Compared to traditional sugary soda (which has a damagingly low pH around 2.5 and contains high phosphoric acid and sugar), plain sparkling water is dramatically safer. However, continuous sipping throughout the day can slightly lower mouth pH below the critical demineralization threshold (pH 5.5).",
      "If you love fizzy water, enjoy it alongside meals rather than grazing on it continuously over hours, and choose plain varieties over citrus-flavored fizzy drinks that contain added citric acid.",
      "Finishing with a sip of tap water helps stimulate alkaline saliva, which naturally remineralizes and buffers your enamel."
    ],
  },
  {
    id: "blog-4",
    slug: "how-many-teeth-do-adults-have",
    title: "How Many Teeth Do Adults Have? Anatomy of the Human Dentition",
    excerpt: "From incisors and canines to premolars and wisdom teeth, explore how each group of teeth functions together to support chewing, speech, and facial structure.",
    category: "Dental Anatomy",
    date: "January 2025",
    author: "Dr. Ray Pabla",
    readTime: "3 min read",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=80",
    content: [
      "Most adult humans develop 32 permanent teeth by early adulthood: 8 incisors for cutting food, 4 sharp canines for tearing, 8 premolars for crushing, and 12 molars (including 4 third molars, commonly called wisdom teeth) for grinding.",
      "However, many adults naturally have fewer than 32 teeth. In modern evolutionary biology, it is increasingly common for one or more wisdom teeth to be congenitally missing or impacted due to smaller human jaw arches.",
      "Every tooth plays an interconnected role in maintaining bone density and bite alignment. When a single molar is lost, adjacent teeth tilt into the open space, altering your entire bite force. This is why prompt tooth replacement with dental implants is so crucial to long-term oral stability."
    ],
  },
];
