import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { MotionConfig } from 'framer-motion'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Toaster } from '@/components/ui/sonner'
import { HeaderNav } from '@/components/sections/HeaderNav'
import { HeroParallaxStage } from '@/components/sections/HeroParallaxStage'
import { ActivitySections } from '@/components/sections/ActivitySections'
import { CommunityAndFoodSections } from '@/components/sections/CommunityAndFoodSections'
import { ClosingSections } from '@/components/sections/ClosingSections'
import { AccessibilityDialog, InquirySheet } from '@/components/sections/FormsAndModals'
import { SITE_META, type Lang } from '@/data/siteConfig'

declare global {
  interface Window {
    __motionQA?: {
      seek: (progress: number) => void
      setLang: (lang: Lang) => void
      openInquiry: (open: boolean) => void
      progress: () => number
    }
  }
}

export function App() {
  const [lang, setLang] = useState<Lang>(SITE_META.defaultLang)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingPreset, setBookingPreset] = useState('Birthday Party')
  const [a11yOpen, setA11yOpen] = useState(false)

  // Mirror document direction & lang immediately (RTL Hebrew <-> LTR English)
  useEffect(() => {
    document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
  }, [lang])

  // Smooth buttery Lenis scroll (disabled automatically under prefers-reduced-motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      window.__motionQA = {
        seek: (p: number) => {
          const clamped = Math.max(0, Math.min(1, p))
          const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
          window.scrollTo({ top: clamped * maxScroll, behavior: 'instant' as ScrollBehavior })
        },
        setLang: (l: Lang) => setLang(l),
        openInquiry: (o: boolean) => setBookingOpen(o),
        progress: () => {
          const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
          return window.scrollY / maxScroll
        },
      }
      return
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.5,
      smoothWheel: true,
    })

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    // Deterministic Motion QA API required for Playwright / Chrome verification
    window.__motionQA = {
      seek: (p: number) => {
        const clamped = Math.max(0, Math.min(1, p))
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
        const targetY = clamped * maxScroll
        lenis.scrollTo(targetY, { immediate: true, force: true })
        window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior })
      },
      setLang: (l: Lang) => setLang(l),
      openInquiry: (o: boolean) => setBookingOpen(o),
      progress: () => {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
        return window.scrollY / maxScroll
      },
    }

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      delete window.__motionQA
    }
  }, [])

  const openBooking = (preset = 'Birthday Party') => {
    setBookingPreset(preset)
    setBookingOpen(true)
  }

  const scrollToSection = (id: string) => {
    if (id === 'accessibility') {
      setA11yOpen(true)
      return
    }
    const el = document.getElementById(id)
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <MotionConfig reducedMotion="user">
      <TooltipProvider>
        <div
          dir={lang === 'he' ? 'rtl' : 'ltr'}
          className="min-h-screen w-full overflow-x-clip bg-[#1a1511] text-[#221b15]"
        >
          <HeaderNav
            lang={lang}
            onToggleLang={() => setLang((prev) => (prev === 'en' ? 'he' : 'en'))}
            onOpenBooking={openBooking}
            onOpenAccessibility={() => setA11yOpen(true)}
          />

          <main>
            <HeroParallaxStage
              lang={lang}
              onOpenBooking={openBooking}
              onScrollTo={scrollToSection}
            />
            <ActivitySections
              lang={lang}
              onOpenBooking={openBooking}
              onScrollTo={scrollToSection}
            />
            <CommunityAndFoodSections
              lang={lang}
              onOpenBooking={openBooking}
            />
            <ClosingSections
              lang={lang}
              onOpenAccessibility={() => setA11yOpen(true)}
              onScrollTo={scrollToSection}
            />
          </main>

          <InquirySheet
            open={bookingOpen}
            onOpenChange={setBookingOpen}
            lang={lang}
            defaultType={bookingPreset}
          />
          <AccessibilityDialog open={a11yOpen} onOpenChange={setA11yOpen} lang={lang} />
          <Toaster position={lang === 'he' ? 'bottom-left' : 'bottom-right'} />
        </div>
      </TooltipProvider>
    </MotionConfig>
  )
}

export default App
