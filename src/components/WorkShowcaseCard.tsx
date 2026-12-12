"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/lib/projects";

// The showcase art is a 2x export of the tilted card, so it renders at half its pixel size.
const ART_W = 1279;
const ART_H = 722;

export default function WorkShowcaseCard({ project, className = "" }: { project: Project; className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? { opacity: 0 } : { x: 760, y: -280, rotate: 12, opacity: 1 }}
      animate={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
      transition={
        reduceMotion
          ? { duration: 0.4, delay: 0.2 }
          : { type: "spring", stiffness: 60, damping: 15, mass: 1.1, delay: 0.2 }
      }
      style={{ aspectRatio: `${ART_W} / ${ART_H}` }}
      className={`relative w-full will-change-transform ${className}`}
    >
      <Image
        src={project.showcase}
        alt={`${project.title} preview`}
        fill
        unoptimized
        loading="eager"
        draggable={false}
        className="pointer-events-none select-none"
      />

      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute left-[9.85%] top-[77.93%] flex origin-top-left -rotate-6 items-center gap-[6px] rounded-full border border-[#d0d5dd] bg-white px-[14px] py-[7px] font-sans text-[14px] font-black leading-[20px] text-[#344054] shadow-[0px_5px_1px_0px_#1018280d] transition-[translate,box-shadow,background-color] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-[3px] hover:bg-neutral-50 hover:shadow-[0px_6px_0px_0px_#000] active:translate-y-0 active:shadow-none sm:px-[20px] sm:py-[10px]"
      >
        Visit
        <img src="/images/work/detail/link-external.svg" alt="" aria-hidden="true" width={18} height={18} />
      </a>
    </motion.div>
  );
}
