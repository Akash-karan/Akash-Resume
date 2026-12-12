export type DetailSection = {
  title: string;
  paragraphs: string[];
  /** Stack the paragraphs as consecutive lines instead of spaced blocks. */
  compact?: boolean;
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
  /** Full tilted showcase card (frame, tape and shadow included), exported from Figma at 2x. */
  showcase: string;
  sections: DetailSection[];
  /** Heading for an About section shown below the detail card. */
  aboutLabel?: string;
};

export const projects: Project[] = [
  {
    slug: "bolddesk",
    title: "Bold Desk",
    description:
      "Bold Desk is a modern help desk software that helps support teams manage tickets, automate workflows, and deliver great customer service.",
    badges: ["Professional", "Web App"],
    image: "/images/work/bolddesk.png",
    link: "https://www.bolddesk.com",
    status: "Present",
    tags: ["Syncfusion Product", "Professional", "Web App"],
    showcase: "/images/work/detail/bolddesk-card.png",
    sections: [
      {
        title: "AI-Powered Customer Service",
        paragraphs: [
          "Bold Desk is Syncfusion's AI-powered customer service platform — a complete help desk that brings ticketing, live chat, a knowledge base, workflow automation, and reporting together in one place.",
          "Its AI agents resolve conversations now, end to end. They also triage every incoming ticket and help human agents draft better replies, so support teams can automate the routine and spend their time on the requests that truly need a person.",
        ],
      },
      {
        title: "My Contribution",
        compact: true,
        paragraphs: [
          "Designed end-to-end flows for Bold Desk features — from competitive analysis and wireframes through high-fidelity UI and developer handoff.",
          "Created high-fidelity UIs built on a structured design system, keeping every screen consistent across the product.",
          "Collaborated with the team lead and engineers to validate designs and refine them against real support workflows.",
        ],
      },
    ],
  },
  {
    slug: "boldinsights",
    title: "Bold Insights",
    description: "Bold Insights is an internal Bold Desk tool that summarizes sales ticket conversations.",
    badges: ["Professional", "Web App"],
    image: "/images/work/boldinsights.png",
    link: "https://boldinsights.syncfusion.com/",
    status: "2025",
    tags: ["Syncfusion Internal Product", "Professional", "Web App"],
    showcase: "/images/work/detail/boldinsights-card.png",
    sections: [
      {
        title: "Sales Conversations at a Glance",
        paragraphs: [
          "Bold Insights is an internal Syncfusion tool built alongside Bold Desk that turns long sales ticket conversations into clear, AI-generated summaries.",
          "Instead of reading through every message in a thread, the sales team can see a customer's request, history, and next steps at a glance — and respond faster with the full context in front of them.",
        ],
      },
      {
        title: "My Contribution",
        compact: true,
        paragraphs: [
          "Shaped the core Bold Insights experience, taking each key feature from early wireframes to polished, developer-ready screens.",
          "Used dedicated, structured design components to keep the interface consistent across the product.",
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
    status: "2024",
    tags: ["Personal", "Web & Mobile", "UI"],
    showcase: "/images/work/detail/streamie-card.png",
    sections: [
      {
        title: "Discovery and Viewing",
        paragraphs: [
          "Streamie is a personal concept for a streaming platform on web and mobile, shaped by studying how today's leading streaming services handle discovery and viewing. It focuses on helping viewers find the right title faster.",
          "It brings real-time updates on new releases, personalized watchlists that stay in sync across devices, and AI-powered recommendations based on what viewers already love.",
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
    status: "2024",
    tags: ["Personal", "Mobile", "UI & UX"],
    showcase: "/images/work/detail/wizdom-card.png",
    sections: [
      {
        title: "Rethinking the Onboarding",
        paragraphs: [
          "Wizdom is an education app that turns the key ideas from the best books, courses, and podcasts into 15-minute reads. This personal redesign focused on its onboarding — the very first experience a new user has with the app.",
          "The original flow didn't clearly explain the app's value or what to do next, so the redesign introduces clear steps, focused messaging, and a simpler sign-up with Google or email, guiding new users smoothly to their first win.",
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
    status: "2024",
    tags: ["Personal", "Mobile", "UI"],
    showcase: "/images/work/detail/mindspace-card.png",
    sections: [
      {
        title: "Designing for Mental Well-being",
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
    showcase: "/images/work/detail/more-on-behance-card.png",
    sections: [
      {
        title: "Not every project fits a full case study",
        paragraphs: [
          "Beyond the case studies here, my Behance profile gathers the visual explorations, quick concepts, UI experiments, and illustrations I've created from my college days to now.",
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
