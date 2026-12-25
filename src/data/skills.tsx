import { type SVGProps } from "react";

import { SiBootstrap, SiCplusplus, SiOpenai } from "react-icons/si";

import { type SkillsShowcaseProps } from "@/components/skills/skills-showcase";

// Languages
import HtmlSvg from "@/public/icons/html.svg";
import CsssSvg from "@/public/icons/css.svg";
import JavascriptSvg from "@/public/icons/javascript.svg";
import PythonSvg from "@/public/icons/python.svg";

// Cloud
import AwsSvg from "@/public/icons/aws.svg";

// Simple stroke icons (same style as lucide) for skills without a brand icon
const StrokeIcon = ({ children, ...props }: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {children}
  </svg>
);

export const VerilogIcon = (props: SVGProps<SVGSVGElement>) => (
  <StrokeIcon {...props}>
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <rect x="9" y="9" width="6" height="6" />
    <path d="M15 2v2" />
    <path d="M15 20v2" />
    <path d="M2 15h2" />
    <path d="M2 9h2" />
    <path d="M20 15h2" />
    <path d="M20 9h2" />
    <path d="M9 2v2" />
    <path d="M9 20v2" />
  </StrokeIcon>
);

export const CopilotIcon = (props: SVGProps<SVGSVGElement>) => (
  <StrokeIcon {...props}>
    <path d="M12 8V4H8" />
    <rect width="16" height="12" x="4" y="8" rx="2" />
    <path d="M2 14h2" />
    <path d="M20 14h2" />
    <path d="M15 13v2" />
    <path d="M9 13v2" />
  </StrokeIcon>
);

export const LanguageIcon = (props: SVGProps<SVGSVGElement>) => (
  <StrokeIcon {...props}>
    <path d="m5 8 6 6" />
    <path d="m4 14 6-6 2-3" />
    <path d="M2 5h12" />
    <path d="M7 2h1" />
    <path d="m22 22-5-10-5 10" />
    <path d="M14 18h6" />
  </StrokeIcon>
);

export const SKILLS_DATA: SkillsShowcaseProps["skills"] = [
  {
    sectionName: "Languages & Tools",
    skills: [
      {
        name: "C/C++",
        icon: SiCplusplus,
      },
      {
        name: "Python",
        icon: PythonSvg,
      },
      {
        name: "JavaScript",
        icon: JavascriptSvg,
      },
      {
        name: "HTML",
        icon: HtmlSvg,
      },
      {
        name: "CSS",
        icon: CsssSvg,
      },
      {
        name: "Verilog",
        icon: VerilogIcon,
      },
    ],
  },
  {
    sectionName: "Frameworks & Libraries",
    skills: [
      {
        name: "Bootstrap",
        icon: SiBootstrap,
      },
    ],
  },
  {
    sectionName: "Cloud & Certification",
    skills: [
      {
        name: "AWS Certified Cloud Practitioner",
        icon: AwsSvg,
      },
    ],
  },
  {
    sectionName: "AI Tools",
    skills: [
      {
        name: "ChatGPT",
        icon: SiOpenai,
      },
      {
        name: "GitHub Copilot",
        icon: CopilotIcon,
      },
    ],
  },
  {
    sectionName: "Spoken Languages (Fluent)",
    skills: [
      {
        name: "English",
        icon: LanguageIcon,
      },
      {
        name: "Korean",
        icon: LanguageIcon,
      },
      {
        name: "Mandarin",
        icon: LanguageIcon,
      },
      {
        name: "Japanese",
        icon: LanguageIcon,
      },
    ],
  },
];
