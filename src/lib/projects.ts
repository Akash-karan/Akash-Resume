export type DetailSection = {
  title: string;
  paragraphs: string[];
  /** Stack the paragraphs as consecutive lines instead of spaced blocks. */
  compact?: boolean;
};

/** The screenshot inside the tilted showcase card, cropped the way the design frames it. */
export type ShowcaseImage = {
  src: string;
  /** Width / height of the visible image box. */
  aspect: number;
  /** Image size and offset inside the box, as CSS percentages. */
  crop?: { width: string; height: string; left: string; top: string };
  /** Small extra tilt applied to the image inside the card, in degrees. */
  tilt?: number;
  /** Vertical breathing room around a tilted image, in px. */
  inset?: number;
  rounded?: boolean;
  backdrop?: string;
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  /** Labels on the homepage card; also drive the Work tab filters. */
  badges: string[];
  image: string;
  /** External project link (Behance, product site), opened from the detail page. */
  link: string;
  /** Green pill next to the detail page title. */
  status: string;
  /** Labels under the detail page title. */
  tags: string[];
  showcase: ShowcaseImage;
  sections: DetailSection[];
  /** Heading for an About section shown below the detail card. */
  aboutLabel?: string;
};

export const projects: Project[] = [
  {
    slug: "bolddesk",
    title: "BoldDesk",
    description:
      "BoldDesk is a modern help desk software that helps support teams manage tickets, automate workflows, and deliver great customer service.",
    badges: ["Professional", "Web App"],
    image: "/images/work/bolddesk.png",
    link: "https://www.bolddesk.com",
    status: "Present",
    tags: ["Syncfusion Product", "Professional", "Web App"],
    showcase: { src: "/images/work/detail/bolddesk.png", aspect: 1897 / 872 },
    sections: [
      {
        title: "Know more on the product",
        paragraphs: [
          "BoldDesk is Syncfusion's AI-powered customer service platform — a complete help desk that brings ticketing, live chat, a knowledge base, workflow automation, and reporting together in one place.",
          "Its AI agents resolve conversations end to end, triage every incoming ticket, and help human agents draft better replies, so support teams can automate the routine and spend their time on the requests that truly need a person.",
        ],
      },
      {
        title: "My Contribution",
        compact: true,
        paragraphs: [
          "Designed end-to-end flows for BoldDesk features — from research and wireframes through high-fidelity UI and developer handoff.",
          "Collaborated with product managers and engineers to validate designs and refine them against real support workflows.",
        ],
      },
    ],
  },
  {
    slug: "boldinsights",
    title: "BoldInsights",
    description: "BoldInsight is an internal BoldDesk tool that summarizes sales ticket conversations.",
    badges: ["Professional", "Web App"],
    image: "/images/work/boldinsights.png",
    link: "https://www.bolddesk.com",
    status: "2025",
    tags: ["Syncfusion Internal Product", "Professional", "Web App"],
    showcase: {
      src: "/images/work/detail/boldinsights.png",
      aspect: 590.52 / 278.41,
      crop: { width: "100%", height: "116.26%", left: "0%", top: "-1.29%" },
      tilt: -0.5,
      inset: 2.57,
    },
    sections: [
      {
        title: "Know more on the product",
        paragraphs: [
          "BoldInsights is an internal Syncfusion tool built alongside BoldDesk that turns long sales ticket conversations into clear, AI-generated summaries.",
          "Instead of reading through every message in a thread, the sales team can see a customer's request, history, and next steps at a glance — and respond faster with the full context in front of them.",
        ],
      },
      {
        title: "My Contribution",
        compact: true,
        paragraphs: [
          "Designed end-to-end flows for key BoldInsights features — from research and wireframes through high-fidelity UI and developer handoff.",
          "Collaborated with fellow designers and engineers to validate designs and refine them against real sales workflows.",
        ],
      },
    ],
  },
  {
    slug: "streamie",
    title: "Streamie",
    description:
      "A streaming app concept with real-time updates, personalized watchlists, and AI recommendations",
    badges: ["Personal", "Web & Mobile", "UI"],
    image: "/images/work/streamie.png",
    link: "https://www.behance.net/gallery/210110441/Streamie-AppStreaming-Platform",
    status: "2024 (Before AI)",
    tags: ["Personal", "Web & Mobile", "UI"],
    showcase: {
      src: "/images/work/detail/streamie.png",
      aspect: 590.52 / 280.99,
      crop: { width: "149.67%", height: "172.56%", left: "-24.84%", top: "-32.23%" },
      rounded: true,
      backdrop: "#00000099",
    },
    sections: [
      {
        title: "Know more on the product",
        paragraphs: [
          "Streamie is a personal concept for a streaming platform on web and mobile, shaped by studying how today's leading streaming services handle discovery and viewing.",
          "It focuses on helping viewers find the right title faster — with real-time updates on new releases, personalized watchlists that stay in sync across devices, and AI-powered recommendations based on what they already love.",
          "The goal was simple: cut down the time people spend scrolling and deciding, so more of it goes into actually watching.",
        ],
      },
      {
        title: "My Contribution",
        compact: true,
        paragraphs: [
          "Designed every screen end to end — from early wireframes to final, polished UI for both web and mobile.",
          "Created a cohesive brand identity for the product and applied it consistently across every screen.",
          "Presented the work with polished device mockups for each key experience.",
        ],
      },
    ],
  },
  {
    slug: "wizdom",
    title: "Wizdom",
    description:
      "A project focused on improving the app's onboarding experience through thoughtful interface design.",
    badges: ["Personal", "Mobile", "UI"],
    image: "/images/work/wizdom.png",
    link: "https://www.behance.net/gallery/202778451/Wizdom-AppRedesign",
    status: "2024 (Before AI)",
    tags: ["Personal", "Mobile", "UI & UX"],
    showcase: {
      src: "/images/work/detail/wizdom.png",
      aspect: 590.52 / 280.89,
      crop: { width: "100%", height: "128.8%", left: "0%", top: "-23.23%" },
    },
    sections: [
      {
        title: "Know more on the product",
        paragraphs: [
          "Wizdom is an education app that distils key insights from the best books, courses, and podcasts into 15-minute reads. This personal redesign focused on its onboarding — the very first experience a new user has with the app.",
          "The original flow didn't clearly communicate the app's value or what to do next, which made it easy for first-time users to drop off before they even got started.",
          "The redesign introduces clearer steps, focused messaging, and simpler sign-up with Google or email, guiding new users smoothly to their first win.",
        ],
      },
      {
        title: "My Contribution",
        compact: true,
        paragraphs: [
          "Studied the existing app and mapped its complete onboarding flow to pinpoint where users were getting stuck.",
          "Turned wireframes into a polished final design using Figma, Illustrator, and Photoshop.",
          "Built an interactive prototype of the redesigned flow to test and present the experience.",
        ],
      },
    ],
  },
  {
    slug: "mindspace",
    title: "Mindspace",
    description:
      "A mental fitness app concept combining wearable tech and personalized, neuroscience-backed insights to help people build better mental well-being.",
    badges: ["Personal", "Mobile", "UI"],
    image: "/images/work/mindspace.png",
    link: "https://www.behance.net/gallery/201238233/Mindspace-App-UI-Design",
    status: "2024 (Before AI)",
    tags: ["Personal", "Mobile", "UI"],
    showcase: {
      src: "/images/work/detail/mindspace.png",
      aspect: 590.52 / 281.36,
      crop: { width: "100%", height: "128.96%", left: "0%", top: "-28.96%" },
    },
    sections: [
      {
        title: "Know more on the product",
        paragraphs: [
          "Mindspace is a concept mental fitness app that pairs with a smartwatch to help people build calmer, healthier daily habits. I created it as a personal project to sharpen my UI skills early in my Figma journey.",
          "It covers the essential screens a wellness app needs — connecting a wearable device, a guided meditation session with a timer, and a results screen that reflects on each session.",
        ],
      },
      {
        title: "My Contribution",
        compact: true,
        paragraphs: [
          "Focused on the fundamentals of visual design — choosing the right typefaces and colour palette, and building every screen on a consistent layout grid.",
          "Designed the screens in Figma and used Photoshop to prepare the visuals and final presentation mockups.",
          "Kept the interface calm and uncluttered, with a dark theme and generous spacing that suit the app's mindful purpose.",
        ],
      },
    ],
  },
  {
    slug: "more-on-behance",
    title: "More on Behance",
    description: "Explore more of my visual projects and design work on Behance.",
    badges: ["Personal", "Visual Works"],
    image: "/images/work/uidesign.png",
    link: "https://www.behance.net/Akash_UX",
    status: "Since college days",
    tags: ["Personal", "Visual and other works"],
    aboutLabel: "Know Me Beyond Design",
    showcase: {
      src: "/images/work/detail/more-on-behance.png",
      aspect: 590.52 / 280.85,
      crop: { width: "100%", height: "128.91%", left: "0%", top: "-6.32%" },
    },
    sections: [
      {
        title: "Not every project fits a full case study",
        paragraphs: [
          "Some of my favourite work lives outside full case studies — visual explorations, quick concepts, UI experiments, and illustrations. My Behance collection brings them together alongside the case studies here, from my college days to now.",
        ],
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return {
    previous: index > 0 ? projects[index - 1] : undefined,
    next: index >= 0 && index < projects.length - 1 ? projects[index + 1] : undefined,
  };
}
