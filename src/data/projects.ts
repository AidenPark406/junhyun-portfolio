import { type ProjectCardProps } from "@/components/projects/project-card";
import { type ProjectShowcaseListItem } from "@/components/projects/project-showcase-list";

export const PROJECT_SHOWCASE: ProjectShowcaseListItem[] = [
  {
    index: 0,
    title: "Riichi Mahjong CNN",
    href: "/projects",
    tags: ["Python", "CNN", "Machine Learning"],
    image: {
      LIGHT: "/images/projects/mahjongCnnLight.webp",
      DARK: "/images/projects/mahjongCnnDark.webp",
    },
  },
  {
    index: 1,
    title: "Rhythm Game Hardware",
    href: "/projects",
    tags: ["Hardware", "Rotary Encoders", "Mechanical Switches"],
    image: {
      LIGHT: "/images/projects/rhythmHardwareLight.webp",
      DARK: "/images/projects/rhythmHardwareDark.webp",
    },
  },
  {
    index: 2,
    title: "TutorMatch",
    href: "/projects",
    tags: ["Web Platform", "Alpha Testing"],
    image: {
      LIGHT: "/images/projects/tutorMatchLight.webp",
      DARK: "/images/projects/tutorMatchDark.webp",
    },
  },
];

export const PROJECTS_CARD: ProjectCardProps[] = [
  {
    name: "Riichi Mahjong CNN — Pioneer Research Program",
    favicon: "/favicon.ico",
    imageUrl: [
      "/images/projects/mahjongCnnLight.webp",
      "/images/projects/mahjongCnnDark.webp",
    ],
    description:
      "Researcher (Jun 2024 – Aug 2024). Developed CNN models to investigate tile-discarding strategies in Riichi Mahjong across 1,222,206 game states, achieving 60% prediction accuracy — within ~10 percentage points of leading models, including Microsoft-developed systems.",
  },
  {
    name: "Rhythm Game Hardware — University of Michigan Rhythm Game Club",
    favicon: "/favicon.ico",
    imageUrl: [
      "/images/projects/rhythmHardwareLight.webp",
      "/images/projects/rhythmHardwareDark.webp",
    ],
    description:
      "Treasurer & Hardware Lead (Aug 2025 – Present). Coordinated production of mini Sound Voltex controllers using rotary encoders and mechanical switches (initial units completed), and am advancing a full-size maimai arcade cabinet build. Managed club finances and university funding requests to support hardware fabrication, club events, and intercollegiate rhythm-game partnerships.",
  },
  {
    name: "TutorMatch — Startup Web Platform",
    favicon: "/favicon.ico",
    imageUrl: [
      "/images/projects/tutorMatchLight.webp",
      "/images/projects/tutorMatchDark.webp",
    ],
    description:
      "Creator (Jul 2026 – Present). Built a web platform that matches students with tutors based on specific academic needs. Completed initial alpha testing and incorporated user feedback in preparation for broader testing.",
  },
  {
    name: "Game Playtesting — Skyline Dreams: City Builder & Antimatter Dimensions: Endgame",
    favicon: "/favicon.ico",
    imageUrl: ["/images/projects/playtesting.webp"],
    description:
      "Playtester for Skyline Dreams: City Builder (Roblox, Oct 2026 – Present): evaluated core building mechanics, resource systems, and UI/input flows across playtests, documenting reproducible bug reports and gameplay feedback for developers. Playtester for Antimatter Dimensions: Endgame (Incremental Mod, Jan 2026 – Present): stress-tested progression pacing, prestige/reset loops, and high-magnitude scaling states to identify logic edge cases and balance issues.",
  },
  {
    name: "Reboot Youth / King Academy — Online STEM Tutor & Webmaster",
    favicon: "/favicon.ico",
    imageUrl: ["/images/projects/websites.webp"],
    description:
      "Online STEM Tutor & Webmaster (Jun 2026 – Present). Instructed 40+ middle- and high-school students online across AP Physics, AP Calculus, AP Statistics, and AP Chemistry, coaching a previously failing student to an A. Developed and maintained responsive websites using HTML, CSS, JavaScript, and Bootstrap, managing hosting and deployment.",
  },
  {
    name: "U.S. Design Patents — Ergonomic Game Controller & Multi-Purpose Eraser",
    favicon: "/favicon.ico",
    imageUrl: ["/images/projects/designPatent.webp"],
    description:
      "Designer (2023). Designed two original concepts — an ergonomic game controller and a multi-purpose eraser — filed as U.S. design patents.",
  },
];
