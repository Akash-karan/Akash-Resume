"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/lib/projects";

// The card keeps the design's fixed proportions; its content may run into the bottom padding.
const CARD_W = 600.56;
const CARD_H = 291.92;

export default function WorkShowcaseCard({ project, className = "" }: { project: Project; className?: string }) {
  const reduceMotion = useReducedMotion();
  const { showcase } = project;
  const crop = showcase.crop ?? { width: "100%", height: "100%", left: "0%", top: "0%" };
  const zoom = parseFloat(crop.width) / 100;
  const sizes = `(min-width: 1024px) ${Math.round(CARD_W * zoom)}px, ${Math.round(90 * zoom)}vw`;

  return (
    <motion.div
      initial={reduceMotion ? { opacity: 0 } : { x: 760, y: -280, rotate: 12, opacity: 1 }}
      animate={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
      transition={
        reduceMotion
          ? { duration: 0.4, delay: 0.2 }
          : { type: "spring", stiffness: 60, damping: 15, mass: 1.1, delay: 0.2 }
      }
      style={{ aspectRatio: `${CARD_W} / ${CARD_H}` }}
      className={`relative w-full rounded-[8px] border border-[#eaecf0] bg-white [filter:drop-shadow(10px_6.63px_0.94px_#1018281a)_drop-shadow(0px_0.63px_0.63px_#1018280f)] will-change-transform ${className}`}
    >
      <div className="absolute inset-x-[5px] top-[5px] overflow-hidden rounded-[7.5px]">
        <div style={{ paddingBlock: showcase.inset }}>
          <div
            style={{ aspectRatio: showcase.aspect, rotate: showcase.tilt ? `${showcase.tilt}deg` : undefined }}
            className={`relative w-full overflow-hidden ${showcase.rounded ? "rounded-[8.45px]" : ""}`}
          >
            {showcase.backdrop && <div className="absolute inset-0" style={{ background: showcase.backdrop }} />}
            <div className="absolute" style={crop}>
              <Image
                src={showcase.src}
                alt={`${project.title} preview`}
                fill
                sizes={sizes}
                loading="eager"
                className="max-w-none"
              />
            </div>
          </div>
        </div>
      </div>

      <img
        src="/images/work/detail/tape.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-[6.19%] top-[-5.71%] h-auto w-[13.48%]"
      />

      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-[9.24%] left-[6.46%] flex items-center gap-[6px] rounded-full border border-[#d0d5dd] bg-white px-[14px] py-[7px] font-sans text-[14px] font-black leading-[20px] text-[#344054] shadow-[0px_5px_1px_0px_#1018280d] transition-[transform,box-shadow,background-color] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-[3px] hover:bg-neutral-50 hover:shadow-[0px_6px_0px_0px_#000] active:translate-y-0 active:shadow-none sm:px-[20px] sm:py-[10px]"
      >
        Visit
        <img src="/images/work/detail/link-external.svg" alt="" aria-hidden="true" width={18} height={18} />
      </a>
    </motion.div>
  );
}
