export interface Testimonial {
  id: string;
  name: string;
  location: string;
  treatment: string;
  rating: number;
  /** Google-style relative time, e.g. "a week ago" */
  timeAgo: string;
  comment: string;
  verified: boolean;
  highlightSnippet: string;
}

export const allReviewsUrl =
  "https://footfallreviews.com/business/didsbury-dental-practice-manchester-dg6ow?view=google";

export const testimonialsData: Testimonial[] = [
  {
    id: "test-1",
    name: "Charlotte Davenport",
    location: "Didsbury, Manchester",
    treatment: "24-Hour Emergency Extraction & Pain Relief",
    rating: 5,
    timeAgo: "a week ago",
    comment: "I woke up at 2:00 AM with the most excruciating toothache I've ever experienced in my life. I was sobbing in tears. I found Didsbury Dental Practice online, called their 0161 445 0005 number, and spoke to a real person immediately. By 3:15 AM I was in their surgery chair. The dentist was exceptionally calming, completely froze the pain within minutes, and sorted the problem. Their late-night team saved me from pure agony. Cannot thank them enough.",
    verified: true,
    highlightSnippet: "By 3:15 AM I was in their surgery chair. The dentist completely froze the pain within minutes.",
  },
  {
    id: "test-2",
    name: "Marcus Sterling",
    location: "Altrincham, Greater Manchester",
    treatment: "All-on-4® Full Upper Implant Restoration",
    rating: 5,
    timeAgo: "a month ago",
    comment: "After years of hiding my mouth behind my hand and struggling with failing teeth, Dr. Ray Pabla gave me my dignity back. The All-on-4 procedure seemed daunting at first, but with the sedation and Ray's calm confidence, I felt zero pain. I walked into the clinic in the morning and walked out that afternoon with a complete set of fixed, gorgeous teeth. The practice feels like a tranquil boutique hotel rather than a scary clinic.",
    verified: true,
    highlightSnippet: "I walked into the clinic in the morning and walked out with a complete set of fixed, gorgeous teeth.",
  },
  {
    id: "test-3",
    name: "Priya Chauhan",
    location: "Wilmslow, Cheshire",
    treatment: "Invisalign® & Enlighten Whitening",
    rating: 5,
    timeAgo: "2 weeks ago",
    comment: "Dr. Minhaz Rehman took care of my Invisalign treatment over 8 months. Every step was mapped out digitally beforehand so I could see the final result on screen before starting. We finished with Enlighten whitening and the shade is honestly breathtaking. People constantly ask me who my dentist is. Worth every single penny.",
    verified: true,
    highlightSnippet: "Every step was mapped out digitally beforehand. People constantly ask me who my dentist is.",
  },
  {
    id: "test-4",
    name: "David Hetherington",
    location: "Chorlton, Manchester",
    treatment: "IV Sedation & Root Canal Therapy",
    rating: 5,
    timeAgo: "3 weeks ago",
    comment: "I had not visited a dentist for over 12 years due to extreme childhood dental phobia. Dr. Khurram Aziz understood immediately without making me feel guilty. We arranged conscious IV sedation for my root canal. I closed my eyes feeling totally relaxed, and what felt like 5 minutes later, it was completely finished. No pain, no stress. If you are terrified of dentists, this is the only practice in Manchester you should ever go to.",
    verified: true,
    highlightSnippet: "I had not visited a dentist for 12 years. If you are terrified of dentists, this is the only practice to go to.",
  },
  {
    id: "test-5",
    name: "Sophie van der Linden",
    location: "Manchester City Centre",
    treatment: "Airflow® Guided Biofilm Stain Removal",
    rating: 5,
    timeAgo: "2 months ago",
    comment: "The Airflow cleaning with Sarah is unbelievable! As a regular coffee and green tea drinker, my front teeth had dark staining. Standard scraping at my old dentist always made my teeth sensitive and sore. Airflow was like a warm gentle spa treatment for my gums and lifted 100% of the stains in 25 minutes. Smooth, shiny, and spotless.",
    verified: true,
    highlightSnippet: "Like a warm gentle spa treatment for my gums. Lifted 100% of the stains in 25 minutes.",
  },
];
