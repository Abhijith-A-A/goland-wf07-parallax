import React, { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface TiltCard3DProps {
  children: React.ReactNode
  className?: string
  innerClassName?: string
  maxTilt?: number
  glowColor?: string
  onClick?: () => void
  role?: string
  tabIndex?: number
}

/**
 * Aceternity UI 3D Card + Magic UI radial spotlight effect, calibrated for
 * warm Golan lodge tactile depth. Disables tilt automatically on touch / reduced motion.
 */
export function TiltCard3D({
  children,
  className,
  innerClassName,
  maxTilt = 7,
  glowColor = 'rgba(243, 193, 103, 0.22)',
  onClick,
  role,
  tabIndex,
}: TiltCard3DProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [hovered, setHovered] = useState(false)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const spotX = useMotionValue(50)
  const spotY = useMotionValue(50)

  const rotateX = useSpring(rawY, { stiffness: 220, damping: 24, mass: 0.7 })
  const rotateY = useSpring(rawX, { stiffness: 220, damping: 24, mass: 0.7 })

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType === 'touch' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    rawX.set((px - 0.5) * maxTilt * 2)
    rawY.set((0.5 - py) * maxTilt * 2)
    spotX.set(px * 100)
    spotY.set(py * 100)
  }

  const handleLeave = () => {
    setHovered(false)
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <div
      className={cn('group/tilt [perspective:1100px]', className)}
      onPointerMove={handleMove}
      onPointerEnter={(e) => e.pointerType !== 'touch' && setHovered(true)}
      onPointerLeave={handleLeave}
      onClick={onClick}
      role={role}
      tabIndex={tabIndex}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onClick()
              }
            }
          : undefined
      }
    >
      <motion.div
        ref={ref}
        style={
          reduce
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className={cn(
          'relative size-full rounded-2xl transition-shadow duration-300',
          innerClassName,
        )}
      >
        {children}
        {!reduce && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
            style={{
              opacity: hovered ? 1 : 0,
              background: `radial-gradient(360px circle at 50% 25%, ${glowColor}, transparent 68%)`,
              mixBlendMode: 'soft-light',
            }}
          />
        )}
      </motion.div>
    </div>
  )
}

interface LodgePhotoFrameProps {
  src: string
  alt: string
  caption?: string
  accent?: 'amber' | 'vr' | 'laser' | 'olive'
  aspectClass?: string
  className?: string
  depthOffset?: number
  priority?: boolean
  children?: React.ReactNode
}

const ACCENT_RINGS = {
  amber: 'ring-[#d98a2b]/45 shadow-[0_26px_64px_-22px_rgba(26,21,17,0.65),0_0_0_1px_rgba(243,193,103,0.28)]',
  olive: 'ring-[#647c50]/50 shadow-[0_26px_64px_-22px_rgba(26,21,17,0.62),0_0_0_1px_rgba(100,124,80,0.34)]',
  vr: 'ring-[#38bdf8]/45 shadow-[0_28px_68px_-22px_rgba(26,21,17,0.72),0_0_32px_-12px_rgba(139,92,246,0.45)]',
  laser: 'ring-[#34d399]/40 shadow-[0_28px_68px_-22px_rgba(26,21,17,0.72),0_0_30px_-12px_rgba(217,138,43,0.42)]',
}

/**
 * Vignetted warm timber-and-basalt lodge frame for the 6 real uploaded venue photos.
 * NEVER renders them as flat full-page backgrounds — keeps every photo physically
 * mounted as a tactile 2.5D window inside the lodge architecture.
 */
export function LodgePhotoFrame({
  src,
  alt,
  caption,
  accent = 'amber',
  aspectClass = 'aspect-[16/10]',
  className,
  priority = false,
  children,
}: LodgePhotoFrameProps) {
  return (
    <figure
      className={cn(
        'relative rounded-2xl p-2 bg-gradient-to-br from-[#5a3c22] via-[#34261a] to-[#1e1712] ring-1',
        ACCENT_RINGS[accent],
        className,
      )}
    >
      <div className={cn('relative w-full overflow-hidden rounded-[0.7rem] bg-[#1a1511]', aspectClass)}>
        <img
          src={src}
          alt={alt}
          loading="eager"
          className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/tilt:scale-[1.04]"
        />
        {/* Subtle warm lodge corner vignette matching our Lighting Bible */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 72% 28%, transparent 48%, rgba(26,21,17,0.48) 100%)',
          }}
        />
        {children}
      </div>
      {caption && (
        <figcaption className="px-2 pt-2.5 pb-1 text-xs font-medium text-[#e5d8c4] flex items-center justify-between gap-2">
          <span>{caption}</span>
        </figcaption>
      )}
    </figure>
  )
}
