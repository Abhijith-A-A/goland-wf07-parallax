import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion'
import { Compass, ArrowDown, Calendar, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DepthParallaxCanvas } from '@/components/parallax/DepthParallaxCanvas'
import { MagneticAction } from '@/components/parallax/ParallaxStage'
import { useDeviceTilt } from '@/hooks/useDeviceTilt'
import { COPY, OPENING_BANNER, SITE_META, type Lang } from '@/data/siteConfig'
import { cn } from '@/lib/utils'

interface HeroParallaxStageProps {
  lang: Lang
  onOpenBooking: (preset?: string) => void
  onScrollTo: (id: string) => void
}

/**
 * WORKFLOW #7 FLAGSHIP HERO — Transparent-Layer 2.5D Parallax Stack
 * ------------------------------------------------------------------
 * Z = -3.0  DepthParallaxCanvas (Three.js GLSL POM + 3x3 Sobel normal relight on real Kinneret/Golan sunset)
 * Z = -1.5  Overhanging dusk foliage silhouette cutout (layer-mid-foliage-frame.webp)
 * Z = -0.8  Reclaimed lodge timber top beam & side reveals (cropped from real venue bowling photo!)
 * Z =  0.0  Sandwiched bold Rubik "GO.Land" display wordmark + Amatic SC tagline
 * Z = +0.9  Hanging vintage Edison pendant bulbs cutout (layer-near-edison-lamps.webp)
 * Z = +1.5  Near-lens olive-leaf branches (real Mediterranean olive photo chroma-extracted, zero halo!)
 *
 * ZERO full-page venue photos. Asymmetric outward-tuck edge clamps on scroll & mobile.
 */
export function HeroParallaxStage({ lang, onOpenBooking, onScrollTo }: HeroParallaxStageProps) {
  const stageRef = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { tilt, enabled: tiltOn, supported: tiltSupported, requestPermission } = useDeviceTilt()
  const [scrollVal, setScrollVal] = useState(0)

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.45,
  })

  // Keep WebGL shader synced to scroll velocity/progress without React state churn spam
  smoothProgress.on('change', (v) => {
    if (Math.abs(v - scrollVal) > 0.015) setScrollVal(v)
  })

  // Multi-plane opposing parallax speeds (pure GPU transform!)
  const midY = useTransform(smoothProgress, [0, 1], ['0%', '14%'])
  const midScale = useTransform(smoothProgress, [0, 1], [1.02, 1.1])
  const titleY = useTransform(smoothProgress, [0, 1], ['0%', '26%'])
  const titleOpacity = useTransform(smoothProgress, [0, 0.78], [1, 0.15])
  const lampsY = useTransform(smoothProgress, [0, 1], ['0%', '-16%'])
  // Asymmetric outward-tuck clamp: olive sprigs glide freely OUTWARD past anchored corners
  const oliveLeftX = useTransform(smoothProgress, [0, 1], ['0%', '-28%'])
  const oliveLeftY = useTransform(smoothProgress, [0, 1], ['0%', '-18%'])
  const oliveRightX = useTransform(smoothProgress, [0, 1], ['0%', '28%'])
  const oliveRightY = useTransform(smoothProgress, [0, 1], ['0%', '18%'])

  return (
    <section
      id="home"
      ref={stageRef}
      className="relative min-h-[100svh] w-full overflow-clip bg-[#1a1511] text-[#f7f1e7]"
    >
      {/* Z = -3.0: World Anchor with live WebGL GLSL Depth-Map Parallax + Sobel Amber Relighting */}
      <div className="absolute inset-0 z-0">
        <DepthParallaxCanvas
          imageSrc="./layers/layer-anchor-horizon.webp"
          depthSrc="./layers/layer-anchor-horizon-depth.png"
          strength={0.036}
          relightStrength={1.0}
          scrollProgress={scrollVal}
          tiltOffset={tilt}
          priority
          className="size-full"
          alt="Golden hour sunset over the Sea of Galilee and Golan Heights hills"
        />
        {/* Subtle warm lower vignette grounding copy cleanly at WCAG AA+ */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(26,21,17,0.42) 0%, rgba(26,21,17,0.16) 40%, rgba(26,21,17,0.62) 78%, rgba(26,21,17,0.96) 100%)',
          }}
        />
      </div>

      {/* Z = -1.5: Midground dusk foliage framing silhouette */}
      <motion.img
        src="./layers/layer-mid-foliage-frame.webp"
        alt=""
        aria-hidden="true"
        style={reduce ? undefined : { y: midY, scale: midScale, willChange: 'transform' }}
        className="pointer-events-none absolute inset-0 z-[2] size-full object-cover object-center opacity-80 select-none"
      />

      {/* Z = -0.8: Real reclaimed timber lodge top header beam (extracted from venue bowling photo) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-5 sm:h-7 lodge-timber-strip opacity-90 shadow-[0_12px_28px_-8px_rgba(0,0,0,0.85)]"
      />

      {/* Z = +0.5: Hanging Edison filament pendant lamps (atmospheric behind headline/pill so text stays razor-crisp!) */}
      <motion.img
        src="./layers/layer-near-edison-lamps.webp"
        alt=""
        aria-hidden="true"
        style={reduce ? undefined : { y: lampsY, willChange: 'transform' }}
        className={cn(
          'lamp-glow pointer-events-none absolute top-0 z-[5] w-[170px] sm:w-[270px] lg:w-[340px] select-none opacity-72 sm:opacity-90 drop-shadow-[0_16px_28px_rgba(0,0,0,0.5)]',
          lang === 'he' ? 'left-[2%] sm:left-[10%]' : 'right-[2%] sm:right-[10%]',
        )}
      />

      {/* Z = 0.0: SANDWICHED HERO COPY & OVERSIZED WORDMARK (sits between mid-horizon and foreground olive branches!) */}
      <motion.div
        style={reduce ? undefined : { y: titleY, opacity: titleOpacity }}
        className="relative z-[8] mx-auto flex min-h-[100svh] max-w-6xl flex-col items-center justify-center px-5 pt-24 pb-28 text-center sm:px-8 sm:pt-28"
      >
        {/* Subtle opening banner inline announcement (no eyebrow pill spam!) */}
        {OPENING_BANNER.enabled && (
          <button
            type="button"
            onClick={() => onScrollTo('newsletter-club')}
            className="btn-detent mb-4 inline-flex items-center gap-2 rounded-full border border-[#f3c167]/40 bg-[#1a1511]/65 px-4 py-1.5 text-xs sm:text-sm font-medium text-[#f3c167] backdrop-blur-sm hover:bg-[#2a2018]/85 cursor-pointer"
          >
            <Sparkles className="size-3.5 shrink-0" />
            <span>
              <strong className="font-bold">{OPENING_BANNER.headline[lang]}</strong>{' '}
              <span className="text-[#f7f1e7]/90 hidden sm:inline">{OPENING_BANNER.description[lang]}</span>
            </span>
          </button>
        )}

        {/* Oversized rounded Rubik wordmark — ALWAYS GO.Land in Latin letters */}
        <motion.h1
          dir="ltr"
          initial={reduce ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
          className="font-display font-black tracking-[-0.03em] text-[#f7f1e7] leading-[0.94] select-none drop-shadow-[0_14px_38px_rgba(20,14,10,0.75)]"
          style={{
            fontSize: 'clamp(3.6rem, 12.5vw, 8.8rem)',
          }}
        >
          GO.<span className="text-[#f3c167]">Land</span>
        </motion.h1>

        {/* Handwritten brush tagline in Amatic SC (full Hebrew + English!) */}
        <motion.p
          initial={reduce ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.23, 1, 0.32, 1] }}
          className="font-script mt-1 sm:mt-2 font-bold tracking-wide text-[#f3c167] drop-shadow-[0_6px_18px_rgba(20,14,10,0.85)]"
          style={{
            fontSize: 'clamp(2.1rem, 5.2vw, 3.6rem)',
            lineHeight: 1.05,
          }}
        >
          {SITE_META.tagline[lang]}
        </motion.p>

        {/* Concise grounded neighborhood lead */}
        <motion.p
          initial={reduce ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: [0.23, 1, 0.32, 1] }}
          className="mt-5 max-w-[60ch] text-base sm:text-lg leading-relaxed text-[#f7f1e7]/95 drop-shadow-[0_4px_16px_rgba(15,10,8,0.85)]"
        >
          {COPY.heroLead[lang]}
        </motion.p>

        {/* Primary Action Cluster (exact brief CTAs) */}
        <motion.div
          initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.34, ease: [0.23, 1, 0.32, 1] }}
          className="mt-8 flex w-full max-w-md flex-col items-stretch justify-center gap-3 sm:max-w-none sm:w-auto sm:flex-row sm:flex-wrap sm:items-center"
        >
          <MagneticAction>
            <Button
              type="button"
              size="lg"
              onClick={() => onOpenBooking('Birthday Party')}
              className="btn-detent shimmer-sweep relative overflow-hidden min-h-[50px] w-full sm:w-auto rounded-xl bg-[#d98a2b] px-7 text-base font-bold text-[#1a1511] hover:bg-[#eab053] shadow-[0_18px_36px_-12px_rgba(217,138,43,0.68)] cursor-pointer"
            >
              <Calendar data-icon="inline-start" />
              {COPY.ctas.bookParty[lang]}
            </Button>
          </MagneticAction>

          <MagneticAction>
            <Button
              type="button"
              size="lg"
              variant="outline"
              onClick={() => onScrollTo('groups')}
              className="btn-detent min-h-[50px] w-full sm:w-auto rounded-xl border-[#f7f1e7]/45 bg-[#1f1813]/72 px-6 text-base font-semibold text-[#f7f1e7] backdrop-blur-sm hover:bg-[#33261b] hover:border-[#f3c167] hover:text-[#f3c167] cursor-pointer"
            >
              {COPY.ctas.planEvent[lang]}
            </Button>
          </MagneticAction>

          <Button
            type="button"
            size="lg"
            variant="ghost"
            onClick={() => onScrollTo('prices')}
            className="btn-detent min-h-[50px] rounded-xl px-5 text-base font-semibold text-[#f3c167] hover:bg-[#f7f1e7]/10 hover:text-[#f7f1e7] cursor-pointer"
          >
            {COPY.ctas.seePrices[lang]}
            <ArrowDown data-icon="inline-end" />
          </Button>
        </motion.div>

        {/* Permission-gated mobile DeviceOrientationEvent tilt toggle (touch devices only) */}
        {tiltSupported && !reduce && (
          <button
            type="button"
            onClick={requestPermission}
            className={cn(
              'btn-detent mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium backdrop-blur-sm cursor-pointer',
              tiltOn
                ? 'border-[#f3c167] bg-[#d98a2b]/25 text-[#f3c167]'
                : 'border-[#f7f1e7]/25 bg-[#1a1511]/55 text-[#ede2d0]',
            )}
          >
            <Compass className="size-4" />
            <span>{tiltOn ? COPY.ctas.tiltActive[lang] : COPY.ctas.tiltEnable[lang]}</span>
          </button>
        )}
      </motion.div>

      {/* Z = +1.5: Near-lens REAL Mediterranean olive-leaf branches (feathered inner edges + outward-tuck asymmetric clamp!) */}
      <motion.img
        src="./layers/layer-near-olive-left.webp"
        alt=""
        aria-hidden="true"
        style={reduce ? undefined : { x: oliveLeftX, y: oliveLeftY, willChange: 'transform' }}
        className="pointer-events-none absolute top-14 sm:top-16 -left-10 z-[11] w-[200px] sm:w-[320px] lg:w-[440px] select-none drop-shadow-[0_18px_30px_rgba(0,0,0,0.45)] opacity-88"
      />
      <motion.img
        src="./layers/layer-near-olive-right.webp"
        alt=""
        aria-hidden="true"
        style={reduce ? undefined : { x: oliveRightX, y: oliveRightY, willChange: 'transform' }}
        className="pointer-events-none absolute bottom-10 -right-8 z-[11] w-[210px] sm:w-[330px] lg:w-[450px] select-none drop-shadow-[0_18px_30px_rgba(0,0,0,0.5)] opacity-88"
      />

      {/* Organic brushstroke edge stepping into warm Golan parchment below */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-[16] -mt-12 h-14 w-full bg-[#f6efe4] brush-edge-top"
      />
    </section>
  )
}
