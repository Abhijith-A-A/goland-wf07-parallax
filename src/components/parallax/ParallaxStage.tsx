import React, { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ParallaxFloatProps {
  children: React.ReactNode
  className?: string
  yFrom?: number
  yTo?: number
  xFrom?: number
  xTo?: number
  rotateFrom?: number
  rotateTo?: number
  scaleFrom?: number
  scaleTo?: number
}

/**
 * Pure reversible scroll-driven parallax layer (GPU-only transform).
 * Automatically renders resting end-state under prefers-reduced-motion.
 */
export function ParallaxFloat({
  children,
  className,
  yFrom = 24,
  yTo = -24,
  xFrom = 0,
  xTo = 0,
  rotateFrom = 0,
  rotateTo = 0,
  scaleFrom = 1,
  scaleTo = 1,
}: ParallaxFloatProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const smooth = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.4,
  })

  const y = useTransform(smooth, [0, 1], [yFrom, yTo])
  const x = useTransform(smooth, [0, 1], [xFrom, xTo])
  const rotate = useTransform(smooth, [0, 1], [rotateFrom, rotateTo])
  const scale = useTransform(smooth, [0, 1], [scaleFrom, scaleTo])

  return (
    <div ref={ref} className={cn('relative', className)}>
      <motion.div
        style={
          reduce
            ? undefined
            : {
                y,
                x,
                rotate,
                scale,
                willChange: 'transform',
              }
        }
      >
        {children}
      </motion.div>
    </div>
  )
}

interface TextRevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'h2' | 'h3' | 'p'
}

/** Crisp Motion Primitives entrance — never uses scale(0), honors reduced motion. */
export function RevealBlock({ children, className, delay = 0 }: TextRevealProps) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      initial={reduce ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.52, delay, ease: [0.23, 1, 0.32, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/**
 * Animated tabular numeral counter for Party / Event configurator prices (₪).
 */
export function AnimatedShekelPrice({ value, className }: { value: number; className?: string }) {
  const [display, setDisplay] = useState(value)
  const reduce = useReducedMotion()
  const prevRef = useRef(value)

  useEffect(() => {
    if (reduce) {
      setDisplay(value)
      prevRef.current = value
      return
    }
    const start = prevRef.current
    const diff = value - start
    if (diff === 0) return
    const dur = 380
    const t0 = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / dur)
      const eased = 1 - Math.pow(1 - p, 3)
      setDisplay(Math.round(start + diff * eased))
      if (p < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        prevRef.current = value
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value, reduce])

  return (
    <span className={cn('tabular-nums', className)}>
      ₪{display.toLocaleString('en-US')}
    </span>
  )
}

/**
 * Minimal single-stroke Golan olive sprig divider ornament (used sparingly inside parchment sections).
 */
export function OliveSprigDivider({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center justify-center gap-4 text-[#4a5e3b]/65', className)} aria-hidden="true">
      <span className="h-px w-14 sm:w-24 bg-gradient-to-l from-[#8b5a2b]/50 to-transparent" />
      <svg width="28" height="18" viewBox="0 0 28 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path d="M2 14C9 10 17 7 26 4" />
        <ellipse cx="9" cy="7.5" rx="3.2" ry="1.6" transform="rotate(-32 9 7.5)" />
        <ellipse cx="16.5" cy="5.5" rx="3.1" ry="1.5" transform="rotate(-24 16.5 5.5)" />
        <ellipse cx="14" cy="11.5" rx="3.2" ry="1.5" transform="rotate(14 14 11.5)" />
        <ellipse cx="21" cy="8.8" rx="2.8" ry="1.3" transform="rotate(18 21 8.8)" />
      </svg>
      <span className="h-px w-14 sm:w-24 bg-gradient-to-r from-[#8b5a2b]/50 to-transparent" />
    </div>
  )
}

/**
 * Tactile spring-tracked Magnetic wrapper for hero / primary CTAs (fine pointer only).
 */
export function MagneticAction({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 280, damping: 22, mass: 0.4 })
  const sy = useSpring(my, { stiffness: 280, damping: 22, mass: 0.4 })

  return (
    <motion.div
      ref={ref}
      className={cn('inline-block', className)}
      style={reduce ? undefined : { x: sx, y: sy }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType === 'touch' || !ref.current) return
        const r = ref.current.getBoundingClientRect()
        mx.set(((e.clientX - r.left) / r.width - 0.5) * 10)
        my.set(((e.clientY - r.top) / r.height - 0.5) * 8)
      }}
      onPointerLeave={() => {
        mx.set(0)
        my.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}
