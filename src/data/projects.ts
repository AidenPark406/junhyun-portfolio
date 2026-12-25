import { type ProjectCardProps } from "@/components/projects/project-card";
import { type ProjectShowcaseListItem } from "@/components/projects/project-showcase-list";

export const PROJECT_SHOWCASE: ProjectShowcaseListItem[] = [
  {
    index: 0,
    title: "Riichi Mahjong CNN",
    href: "/projects",
    tags: ["Python", "CNN", "Machine Learning"],
    image: {
      LIGHT: "/images/projects/mahjongCnnDiscards.webp",
      DARK: "/images/projects/mahjongCnnDiscards.webp",
    },
  },
  {
    index: 1,
    title: "Rhythm Game Hardware",
    href: "/projects",
    tags: ["Hardware", "Rotary Encoders", "Mechanical Switches"],
    image: {
      LIGHT: "/images/projects/rhythmHardware.webp",
      DARK: "/images/projects/rhythmHardware.webp",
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
      "/images/projects/mahjongCnnDiscards.webp",
      "/images/projects/mahjongCnnTraining.webp",
    ],
    description:
      'Researcher (Jun 2024 – Aug 2024). Developed convolutional neural network models to predict optimal tile discards in Riichi Mahjong across 1,222,206 game states, reaching 60% prediction accuracy (59.99% with the Large model) — within ~10 percentage points of leading models, including Microsoft-developed systems. Authored the research paper "Using Supervised Learning and Convolutional Neural Networks to Optimize Discard Gameplay in Riichi Mahjong", documenting the Tenhou dataset, the 34-class CNN architecture, training/validation curves, and final test results.',
    links: [
      {
        label: "Read the Paper",
        href: "https://docs.google.com/document/d/116Zkp-VSDTxB4A4fOs-PL0EelapwCffbEzC492mxVEY/",
      },
    ],
  },
  {
    name: "Rhythm Game Hardware — University of Michigan Rhythm Game Club",
    favicon: "/favicon.ico",
    imageUrl: ["/images/projects/rhythmHardware.webp"],
    description:
      "Treasurer & Hardware Lead (Aug 2025 – Present). Coordinated production of mini Sound Voltex controllers using rotary encoders and mechanical switches (initial units completed), while advancing a full-size maimai arcade cabinet build into active construction. The club has also been running a Pocket SDVX Pico controller workshop (pictured on the club's Instagram), and I manage club finances and university funding requests to support hardware fabrication, club events, and intercollegiate rhythm-game partnerships.",
    links: [
      {
        label: "Instagram Post",
        href: "https://www.instagram.com/rhythmgamesclubatmichigan/p/Dg-yPjmOVs0/",
      },
      {
        label: "@rhythmgamesclubatmichigan",
        href: "https://www.instagram.com/rhythmgamesclubatmichigan/",
      },
    ],
  },
  {
    name: "TutorMatch — Startup Web Platform",
    favicon: "/favicon.ico",
    imageUrl: [
      "/images/projects/tutorMatchLight.webp",
      "/images/projects/tutorMatchDark.webp",
    ],
    description:
      "Creator (Jul 2026 – Present). Built a full-stack tutoring platform with Flask, Flask-Login, SQLAlchemy/Flask-Migrate (Alembic), Flask-WTF, and Bootstrap, featuring role-based portals for parents, tutors, and admins — covering student profiles, tutoring requests, tutor approval, availability, and session scheduling, plus Google Calendar API OAuth sync for sessions. Completed initial alpha testing, incorporated user feedback in preparation for broader testing, and published the source code on GitHub.",
    sourceCodeHref: "https://github.com/AidenPark406/tutor-match",
  },
  {
    name: "Game Playtesting — Skyline Dreams: City Builder & Antimatter Dimensions: Endgame",
    favicon: "/favicon.ico",
    imageUrl: ["/images/projects/playtesting.webp"],
    description:
      "Playtester for Skyline Dreams: City Builder (Roblox, Oct 2026 – Present): evaluated core building mechanics, resource systems, and UI/input flows across playtests, documenting reproducible bug reports and gameplay feedback for developers. Playtester for Antimatter Dimensions: Endgame (Incremental Mod, Jan 2026 – Present): stress-tested progression pacing, prestige/reset loops, and high-magnitude scaling states to identify logic edge cases and balance issues.",
    links: [
      {
        label: "Skyline Dreams: City Builder",
        href: "https://www.roblox.com/games/124341868035564/Skyline-Dreams-City-Builder",
      },
      {
        label: "Antimatter Dimensions: Endgame",
        href: "https://supersonic-seven.github.io/AntimatterDimensionsEndgameUpdate/",
      },
    ],
  },
  {
    name: "King Academy / Reboot Youth & Learn Together Dream Together — Online STEM Tutor & Webmaster",
    favicon: "/favicon.ico",
    imageUrl: [
      "/images/projects/websitesRebootHome.webp",
      "/images/projects/websitesRebootPrograms.webp",
      "/images/projects/websitesLtdHome.webp",
    ],
    description:
      "Online STEM Tutor & Webmaster — King Academy / Reboot Youth (Sep 2021 – Present). Instructed 40+ middle- and high-school students online across AP Physics, AP Calculus, AP Statistics, and AP Chemistry, coaching a previously failing student to an A. Built and maintained responsive websites for King Academy / Reboot Youth and Learn Together Dream Together (Founder, Sep 2021 – Present) using HTML, CSS, JavaScript, and Bootstrap — including Formspree-powered contact forms — deployed live on GitHub Pages.",
    links: [
      {
        label: "Reboot Youth",
        href: "https://aidenpark406.github.io/Reboot-Youth/",
      },
      {
        label: "Learn Together Dream Together",
        href: "https://aidenpark406.github.io/Learn-Together-Dream-Together/",
      },
    ],
  },
  {
    name: "U.S. Design Patents — Ergonomic Game Controller & Multi-Purpose Eraser",
    favicon: "/favicon.ico",
    imageUrl: [
      "/images/projects/designPatentLight.webp",
      "/images/projects/designPatentDark.webp",
    ],
    description:
      "Designer (2023). Designed two original concepts — an ergonomic game controller and a multi-purpose eraser — filed as U.S. design patents.",
  },
];
