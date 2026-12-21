"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Webhook } from "lucide-react";
import { heroSkills } from "@/lib/data";

// Vertical slots and horizontal offsets, staggered so the chips trace the photo's outline
const SLOTS = {
  left: [
    { top: "26%", offset: "-2.5rem" },
    { top: "43%", offset: "-4.5rem" },
    { top: "60%", offset: "-3.5rem" },
    { top: "77%", offset: "-1.5rem" },
  ],
  right: [
    { top: "30%", offset: "-2.5rem" },
    { top: "47%", offset: "-4.5rem" },
    { top: "64%", offset: "-3.5rem" },
    { top: "81%", offset: "-1.5rem" },
  ],
} as const;

const chip =
  "absolute z-10 hidden items-center gap-2 whitespace-nowrap rounded-2xl border border-line bg-card/90 px-3.5 py-2.5 text-sm font-semibold text-ink shadow-card-lg backdrop-blur sm:inline-flex";

export default function HeroChips() {
  const reduce = useReducedMotion();
  const count = { left: 0, right: 0 };

  return (
    <>
      {heroSkills.map((s, i) => {
        const slot = SLOTS[s.side][count[s.side]++];
        // Offset outside the photo, tucked inside it on narrow desktops (lg) where the side columns are close
        const style = { top: slot.top, "--chip-x": slot.offset } as React.CSSProperties;
        const x = s.side === "left" ? "left-(--chip-x) lg:left-4 xl:left-(--chip-x)" : "right-(--chip-x) lg:right-4 xl:right-(--chip-x)";
        const icon = s.icon ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={s.icon} alt="" width={18} height={18} className="size-[18px]" />
        ) : (
          <Webhook className="size-[18px] text-accent" aria-hidden />
        );
        return (
          <motion.span
            key={s.name}
            className={`${chip} ${x}`}
            style={style}
            initial={reduce ? false : { opacity: 0, scale: 0.6, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9 + i * 0.08, ease: [0.34, 1.4, 0.64, 1] }}
          >
            {icon}
            {s.name}
          </motion.span>
        );
      })}
    </>
  );
}
