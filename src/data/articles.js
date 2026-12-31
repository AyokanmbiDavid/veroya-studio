
export const articles = [
  {
    id: "article-001",
    slug: "designing-with-intention",
    title: "Designing with intention: beyond visual aesthetics",
    excerpt:
      "Why strong digital design is about more than appearance, and how thoughtful decisions shape better experiences.",
    category: "Design",
    author: "Veyora Studio",
    date: "2026-12-10",
    readTime: "5 min read",
    featured: true,
    initials: "D.",
    gradient: "from-[#30291F] via-[#25231F] to-[#17191D]",
    content: [
      {
        heading: "Design is more than decoration",
        paragraphs: [
          "A well-designed website should do more than look attractive. It should help visitors understand what is being offered, find important information and complete their intended actions without unnecessary friction.",
          "Visual decisions become meaningful when they support the purpose of the experience. Typography, spacing, colour and layout should work together rather than compete for attention.",
        ],
      },
      {
        heading: "Start with clarity",
        paragraphs: [
          "Before choosing colours or decorative elements, establish the message the interface needs to communicate. Clear content structure makes it easier to decide what deserves attention and how the page should guide its visitors.",
          "A strong hierarchy helps users understand where they are, what matters and what they can do next.",
        ],
      },
      {
        heading: "Make every detail contribute",
        paragraphs: [
          "Small details can have a significant effect on how an interface feels. Consistent spacing, readable text, responsive layouts and predictable interactions all contribute to a more complete experience.",
          "The goal is not to add more visual effects. It is to make deliberate choices that improve the product as a whole.",
        ],
      },
    ],
  },
  {
    id: "article-002",
    slug: "building-better-react-components",
    title: "Building better React components",
    excerpt:
      "A practical look at reusable components, clean structure and creating interfaces that are easier to maintain.",
    category: "Development",
    author: "Veyora Studio",
    date: "2026-11-22",
    readTime: "6 min read",
    featured: false,
    initials: "R.",
    gradient: "from-[#292D35] via-[#25272B] to-[#17191D]",
    content: [
      {
        heading: "Think in reusable pieces",
        paragraphs: [
          "React makes it possible to build interfaces from smaller components. Each component should have a clear responsibility and a predictable interface.",
          "Instead of repeating the same markup throughout an application, identify patterns that can become reusable components.",
        ],
      },
      {
        heading: "Keep component responsibilities clear",
        paragraphs: [
          "A component becomes difficult to maintain when it handles too many unrelated responsibilities. Separate presentation, application state and data operations where doing so makes the code easier to understand.",
          "Reusable components should accept meaningful props and avoid unnecessary assumptions about the page where they are used.",
        ],
      },
      {
        heading: "Build for maintenance",
        paragraphs: [
          "Readable naming, consistent file organization and predictable component APIs make future changes easier.",
          "Good architecture is not about creating the largest number of files. It is about making the project understandable and practical to extend.",
        ],
      },
    ],
  },
  {
    id: "article-003",
    slug: "the-role-of-motion-in-web-design",
    title: "The role of motion in modern web design",
    excerpt:
      "How subtle animation can guide attention, communicate feedback and make interactions feel more natural.",
    category: "Interaction",
    author: "Veyora Studio",
    date: "2026-10-15",
    readTime: "4 min read",
    featured: false,
    initials: "M.",
    gradient: "from-[#342B24] via-[#272522] to-[#17191D]",
    content: [
      {
        heading: "Motion should communicate",
        paragraphs: [
          "Animation can help visitors understand how an interface changes. A menu opening, a dialog appearing or a button responding to a click can all benefit from carefully considered motion.",
          "Motion works best when it supports an interaction rather than distracting from the content.",
        ],
      },
      {
        heading: "Keep transitions purposeful",
        paragraphs: [
          "Not every element needs an animation. Prioritize moments where movement helps communicate hierarchy, state or continuity.",
          "Consistent timing and restrained movement help create a coherent experience.",
        ],
      },
      {
        heading: "Respect the user",
        paragraphs: [
          "Animation should not make an interface difficult to use. Consider performance, accessibility and reduced-motion preferences when implementing transitions.",
          "A thoughtful motion system makes an interface feel responsive while keeping the experience comfortable.",
        ],
      },
    ],
  },
];

export const articleCategories = [
  "All",
  "Design",
  "Development",
  "Interaction",
];
