import { motion } from "framer-motion";

import { type ExperienceShowcaseListItemProps } from "@/components/experience/experience-showcase-list-item";

export interface HonorsShowcaseProps {
  honors: ExperienceShowcaseListItemProps[];
}

export default function HonorsShowcase({ honors }: HonorsShowcaseProps) {
  return (
    <section className="overflow-hidden px-6 py-16 sm:px-14 md:px-20">
      <div className="relative mx-auto max-w-7xl">
        <h2 className="text-xl font-semibold text-accent sm:text-4xl">
          Honors &amp; Patents
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {honors.map((honor, index) => {
            const orgName = honor.organisation?.name;
            // Skip the organisation when the honor title already names it.
            const showOrg = Boolean(orgName && !honor.title.includes(orgName));
            return (
              <motion.article
                key={honor.title}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex h-full flex-col rounded-2xl border border-accent/20 bg-zinc-50/80 p-6 shadow-sm transition-shadow duration-150 hover:shadow-md hover:shadow-accent/10 dark:bg-zinc-900/60"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  {honor.date && (
                    <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                      {honor.date}
                    </span>
                  )}
                  {showOrg && (
                    <span className="text-xs font-semibold text-muted-foreground sm:text-sm">
                      {orgName}
                    </span>
                  )}
                </div>
                <h3 className="mt-3 text-base font-bold leading-snug text-foreground sm:text-lg">
                  {honor.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-muted-foreground">
                  {honor.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
