
export const products = [
  {
    id: "aurel-001",
    slug: "aurel",
    name: "AUREL",
    category: "Creative Agency",
    type: "Website Template",
    description:
      "A premium creative studio website template with editorial layouts, refined typography and modern interactions.",
    longDescription:
      "AUREL is designed for creative agencies, independent designers and digital professionals who want a distinctive online presence. Its planned structure includes a homepage, about page, projects, journal, contact page and reusable interface components.",
    price: null,
    compareAtPrice: null,
    status: "Coming soon",
    featured: true,
    isNew: true,
    technologies: ["React", "Tailwind CSS", "Framer Motion", "Lucide"],
    features: [
      "Responsive multi-page layout",
      "Reusable React components",
      "Light and dark themes",
      "Animated interface elements",
      "Organized source code",
      "Setup documentation",
    ],
    pages: [
      "Home",
      "About",
      "Projects",
      "Journal",
      "Contact",
      "FAQ",
    ],
    previewUrl: "",
    image: "/images/products/aurel-cover.jpg",
    accent: "#C5A66A",
    gradient: "from-[#28231D] via-[#3A3025] to-[#17191D]",
    initials: "A.",
  },
  {
    id: "forme-002",
    slug: "forme",
    name: "FORME",
    category: "Portfolio",
    type: "Website Concept",
    description:
      "A minimal portfolio direction focused on visual balance, typography and presentation.",
    longDescription:
      "FORME is a visual concept for a future portfolio template. Its direction explores restrained layouts, generous spacing and a strong presentation of creative work.",
    price: null,
    compareAtPrice: null,
    status: "Concept",
    featured: false,
    isNew: false,
    technologies: ["React", "Tailwind CSS"],
    features: ["Portfolio-focused layout", "Responsive design direction"],
    pages: ["Home", "Work", "About", "Contact"],
    previewUrl: "",
    image: "/images/products/forme-cover.jpg",
    accent: "#D8D5CA",
    gradient: "from-[#343638] via-[#24282C] to-[#18191D]",
    initials: "F",
  },
  {
    id: "monograph-003",
    slug: "monograph",
    name: "MONOGRAPH",
    category: "Editorial",
    type: "Website Concept",
    description:
      "An editorial website direction for publishing stories, insights and creative work.",
    longDescription:
      "MONOGRAPH explores a refined publishing experience with a strong typographic identity and a structured reading layout.",
    price: null,
    compareAtPrice: null,
    status: "Concept",
    featured: false,
    isNew: false,
    technologies: ["React", "Tailwind CSS"],
    features: ["Editorial layout direction", "Article-focused presentation"],
    pages: ["Home", "Journal", "Article", "About", "Contact"],
    previewUrl: "",
    image: "/images/products/monograph-cover.jpg",
    accent: "#C9A76A",
    gradient: "from-[#3A3027] via-[#25221F] to-[#17191D]",
    initials: "M.",
  },
];

export const productCategories = [
  "All",
  "Creative Agency",
  "Portfolio",
  "Editorial",
];

export const productSortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Name: A to Z", value: "name-asc" },
  { label: "Name: Z to A", value: "name-desc" },
  { label: "Newest", value: "newest" },
];
