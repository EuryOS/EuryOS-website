"use client"

import { motion, type Variants } from "motion/react"

import { cn } from "@/lib/utils"

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number]
const staticWhenReduced =
  "motion-reduce:opacity-100! motion-reduce:transform-none!"

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.22, delayChildren: 0.1 } },
}
const crashed: Variants = {
  hidden: { opacity: 0, y: 4 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE } },
}
const arrow: Variants = {
  hidden: { opacity: 0, x: -4 },
  show: { opacity: 1, x: 0, transition: { duration: 0.3, ease: EASE } },
}
const restarted: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 460, damping: 18 },
  },
}
const caption: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.4, ease: EASE } },
}

/**
 * A visual concept for an isolated component recovery path.
 */
function SelfHealing() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
    >
      <div className="flex flex-wrap items-center gap-2 text-muted-foreground">
        <motion.span
          variants={crashed}
          className={cn(
            staticWhenReduced,
            "rounded-md border border-destructive/40 bg-destructive/10 px-2 py-1 text-destructive"
          )}
        >
          component fails
        </motion.span>
        <motion.span variants={arrow} className={staticWhenReduced}>
          →
        </motion.span>
        <motion.span
          variants={restarted}
          className={cn(
            staticWhenReduced,
            "rounded-md border border-success/20 bg-success/5 px-2 py-1 text-success"
          )}
        >
          recovery attempt
        </motion.span>
      </div>
      <motion.div
        variants={caption}
        className={cn(staticWhenReduced, "mt-3 text-muted-foreground")}
      >
        intended behavior · implementation details still being defined
      </motion.div>
    </motion.div>
  )
}

export { SelfHealing }
