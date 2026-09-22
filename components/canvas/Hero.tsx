"use client";

import { motion } from "framer-motion";
import { EMAIL } from "@/lib/contact";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="flex min-h-[640px] flex-col justify-center px-8 py-24 sm:px-14 md:min-h-[720px] md:px-20"
    >
      <motion.span
        variants={item}
        data-layer-id="hero.kicker"
        className="mb-5 w-fit font-mono text-[12px] tracking-wide text-inkSoft"
      >
        umet-ale-portfolio.fig · Kathmandu, Nepal
      </motion.span>

      <motion.h1
        variants={item}
        data-layer-id="hero.title"
        className="w-fit max-w-3xl font-display text-[13vw] font-semibold leading-[0.98] tracking-tight text-ink sm:text-[64px] md:text-[76px]"
      >
        Umet Ale
      </motion.h1>

      <motion.p
        variants={item}
        data-layer-id="hero.tagline"
        className="mt-5 w-fit max-w-xl font-display text-[19px] font-medium leading-snug text-inkSoft sm:text-[22px]"
      >
        Research. Ideate. Design. Iterate.
      </motion.p>

      <motion.p
        variants={item}
        data-layer-id="hero.bio"
        className="mt-6 max-w-lg text-[15px] leading-relaxed text-inkSoft"
      >
        UI/UX Designer at Sireto Technology, teaching part-time at Broadway
        Infosys. Five years of product design across SaaS, fintech, and case
        management — plus an ongoing interest in AI alignment and ML safety.
      </motion.p>

      <motion.div
        variants={item}
        data-layer-id="hero.cta"
        className="mt-9 flex w-fit flex-wrap items-center gap-3"
      >
        <a
          href="#work"
          className="rounded-md bg-ink px-4 py-2.5 text-[13.5px] font-medium text-paper transition-transform hover:-translate-y-0.5"
        >
          See selected work
        </a>
        <a
          href={`mailto:${EMAIL}`}
          className="rounded-md border border-ink/15 px-4 py-2.5 text-[13.5px] font-medium text-ink transition-colors hover:bg-ink/5"
        >
          {EMAIL}
        </a>
      </motion.div>
    </motion.div>
  );
}
