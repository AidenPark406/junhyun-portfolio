import Image from "next/image";

import { motion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";

import Corosel from "@/components/utility/corosel";
import { GithubIcon } from "@/components/icons";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectCardProps {
  name: string;
  favicon: string;
  imageUrl: string[];
  description: string;
  sourceCodeHref?: string;
  liveWebsiteHref?: string;
  links?: ProjectLink[];
}

export default function ProjectCard(props: ProjectCardProps) {
  const hasLinks = Boolean(
    props.sourceCodeHref || props.liveWebsiteHref || props.links?.length,
  );

  return (
    <motion.div
      initial={{ y: 80 }}
      whileInView={{ y: 0 }}
      transition={{
        type: "spring",
        duration: 0.4,
      }}
      className="w-full overflow-hidden rounded-lg border border-accent/20 bg-background shadow-md transition-shadow duration-150 hover:shadow-md hover:shadow-accent/20 dark:bg-zinc-800 dark:hover:shadow-lg"
    >
      <Corosel images={props.imageUrl} aspectRatio={2.1} />
      <div className="p-3 text-foreground sm:p-4">
        <div className="flex items-center gap-3">
          <span className="relative h-5 w-5">
            <Image src={props.favicon} alt="logo" fill />
          </span>
          <span className="text-sm font-semibold">{props.name}</span>
        </div>
        <div className="mt-3">
          <p className="text-xs md:text-sm">{props.description}</p>
        </div>
        {hasLinks && (
          <div className="mt-6 flex flex-wrap items-center justify-end gap-x-5 gap-y-2">
            {props.sourceCodeHref && (
              <a
                href={props.sourceCodeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs underline md:text-sm"
              >
                <GithubIcon className="h-5 w-5" /> Source code
              </a>
            )}
            {props.liveWebsiteHref && (
              <a
                href={props.liveWebsiteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs underline md:text-sm"
              >
                <FiExternalLink className="h-5 w-5" /> Live
              </a>
            )}
            {props.links?.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs underline md:text-sm"
              >
                <FiExternalLink className="h-4 w-4 shrink-0" /> {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
