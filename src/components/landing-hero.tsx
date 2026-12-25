import { useEffect, useRef, useState } from "react";

import { AnimatePresence, motion } from "framer-motion";

import FadeUp from "@/animation/fade-up";

export default function LandingHero() {
  const [scrollY, setScrollY] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  let progress = 0;
  const { current: elContainer } = ref;

  if (elContainer) {
    progress = Math.min(1, scrollY / elContainer.clientHeight);
  }

  const handleScroll = () => {
    setScrollY(window.scrollY);
  };

  useEffect(() => {
    document.addEventListener("scroll", handleScroll);

    return () => document.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.section
      animate={{
        transform: `translateY(${progress * 20}vh)`,
      }}
      transition={{ type: "spring", stiffness: 100 }}
      ref={ref}
      className="pointer-events-none flex max-h-[1000px] min-h-[calc(100vh-200px)] items-center px-6 sm:px-14 md:h-[calc(100vh-200px)] md:min-h-max md:px-20"
    >
      <div className="w-full">
        <div className="mx-auto max-w-7xl">
          <AnimatePresence>
            <FadeUp key="title-main" duration={0.6}>
              <h1 className="bg-accent bg-clip-text pb-1 pt-2 text-5xl font-bold leading-tight text-transparent sm:text-6xl md:text-7xl xl:text-8xl">
                Junhyun Park
              </h1>
              <p className="mt-3 text-xl font-semibold leading-snug text-zinc-900 dark:text-zinc-100 sm:text-2xl md:text-3xl">
                Computer Science @ University of Michigan (&apos;28)
                <span className="block text-lg font-medium text-zinc-600 dark:text-zinc-400 sm:text-xl md:text-2xl">
                  Software, AI &amp; Gameplay Engineering
                </span>
              </p>
            </FadeUp>
            <FadeUp key="description" duration={0.6} delay={0.2}>
              <div className="mt-8 max-w-3xl text-base font-semibold text-zinc-900 dark:text-zinc-200 sm:text-base md:text-xl">
                I&apos;m a computer science student at the University of
                Michigan (I go by{" "}
                <span className="font-semibold text-accent">Aiden</span>) who
                works in{" "}
                <span className="font-semibold text-accent">C/C++</span>,{" "}
                <span className="font-semibold text-accent">Python</span>, and{" "}
                <span className="font-semibold text-accent">Verilog</span> —
                from CNN research on Riichi Mahjong to rhythm-game hardware and
                playtesting.
              </div>
            </FadeUp>
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
}
