import { useEffect, useState } from 'react'
import { Menu, Phone, MessageCircle, Globe, Calendar, Tag, X } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { NAV_ITEMS, SITE_META, COPY, type Lang } from '@/data/siteConfig'
import { cn } from '@/lib/utils'

interface HeaderNavProps {
  lang: Lang
  onToggleLang: () => void
  onOpenBooking: (preset?: string) => void
  onOpenAccessibility: () => void
}

export function HeaderNav({
  lang,
  onToggleLang,
  onOpenBooking,
  onOpenAccessibility,
}: HeaderNavProps) {
  const [scrolled, setScrolled] = useState(false)
  const [sheetOpen, setSheetOpen] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToSection = (id: string) => {
    setSheetOpen(false)
    if (id === 'accessibility') {
      onOpenAccessibility()
      return
    }
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-colors duration-300',
          scrolled
            ? 'bg-[#1a1511]/92 backdrop-blur-md border-b border-[#8b5a2b]/30 shadow-[0_10px_32px_-18px_rgba(0,0,0,0.65)]'
            : 'bg-gradient-to-b from-[#1a1511]/72 via-[#1a1511]/28 to-transparent',
        )}
      >
        {/* Scroll-driven golden amber hairline (GPU transform only) */}
        <div
          aria-hidden="true"
          className="scroll-progress-bar h-[2px] w-full bg-gradient-to-r from-[#d98a2b] via-[#f3c167] to-[#647c50]"
        />

        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
          {/* Brand wordmark — ALWAYS GO.Land in Latin letters */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('home')
            }}
            className="flex min-h-[44px] items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f3c167]"
          >
            <span className="flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-[#647c50] to-[#3c4d30] ring-2 ring-[#f3c167]/60 shadow-inner">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f7f1e7" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="8.5" />
                <path d="M5 14c2.8-2.6 5.2-3.4 7-1.6 1.8 1.8 4.2.9 7-1.8" />
                <circle cx="16.5" cy="7.5" r="1.4" fill="#f3c167" stroke="none" />
              </svg>
            </span>
            <span dir="ltr" className="font-display text-xl font-black tracking-tight text-[#f7f1e7]">
              GO.<span className="text-[#f3c167]">Land</span>
            </span>
          </a>

          {/* Desktop nav links */}
          <nav
            aria-label={lang === 'he' ? 'תפריט ראשי' : 'Main navigation'}
            className="hidden xl:flex items-center gap-1"
          >
            {NAV_ITEMS.main.slice(1, 8).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="btn-detent min-h-[40px] rounded-lg px-2.5 py-1.5 text-sm font-medium text-[#ede2d0]/90 hover:bg-[#f7f1e7]/10 hover:text-[#f3c167] cursor-pointer whitespace-nowrap"
              >
                {item.label[lang]}
              </button>
            ))}
          </nav>

          {/* Actions: Language Switcher + CTA + Drawer Trigger */}
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onToggleLang}
              aria-label={lang === 'en' ? 'Switch to Hebrew' : 'Switch to English'}
              className="btn-detent min-h-[44px] min-w-[68px] border-[#f3c167]/40 bg-[#261f19]/85 text-[#f7f1e7] hover:bg-[#33261b] hover:text-[#f3c167] hover:border-[#f3c167] cursor-pointer"
            >
              <Globe data-icon="inline-start" />
              <span className="font-semibold">{lang === 'en' ? 'עברית' : 'EN'}</span>
            </Button>

            <Button
              type="button"
              onClick={() => onOpenBooking('Party / General Inquiry')}
              className="btn-detent shimmer-sweep relative overflow-hidden hidden sm:inline-flex min-h-[44px] bg-[#d98a2b] text-[#1a1511] font-bold hover:bg-[#e79d3e] shadow-[0_8px_24px_-10px_rgba(217,138,43,0.75)] cursor-pointer"
            >
              <Calendar data-icon="inline-start" />
              {COPY.ctas.checkDate[lang]}
            </Button>

            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={lang === 'he' ? 'פתח תפריט' : 'Open menu'}
                  className="btn-detent xl:hidden size-12 rounded-xl border border-[#8b5a2b]/45 bg-[#261f19]/90 text-[#f7f1e7] hover:bg-[#3a2c20] hover:text-[#f3c167] cursor-pointer"
                >
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent
                side={lang === 'he' ? 'left' : 'right'}
                className="w-[86vw] max-w-sm border-[#8b5a2b]/35 bg-[#1f1813] text-[#f7f1e7] overflow-y-auto p-5"
              >
                <SheetHeader className="text-start pb-2">
                  <SheetTitle className="flex items-center justify-between text-[#f7f1e7]">
                    <span dir="ltr" className="font-display text-2xl font-black">
                      GO.<span className="text-[#f3c167]">Land</span>
                    </span>
                  </SheetTitle>
                  <p className="font-script text-2xl text-[#f3c167] tracking-wide">
                    {SITE_META.tagline[lang]}
                  </p>
                </SheetHeader>

                <Separator className="bg-[#8b5a2b]/30 my-3" />

                <div className="flex flex-col gap-1">
                  {NAV_ITEMS.main.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className="btn-detent flex min-h-[48px] w-full items-center justify-between rounded-xl px-3.5 text-base font-medium text-[#f7f1e7] hover:bg-[#33261b] hover:text-[#f3c167] cursor-pointer text-start"
                    >
                      <span>{item.label[lang]}</span>
                    </button>
                  ))}
                </div>

                <Separator className="bg-[#8b5a2b]/30 my-4" />

                <div className="flex flex-col gap-1">
                  {NAV_ITEMS.secondary.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className="btn-detent flex min-h-[46px] w-full items-center rounded-xl px-3.5 text-sm font-medium text-[#d5c5b0] hover:bg-[#33261b] hover:text-[#f3c167] cursor-pointer text-start"
                    >
                      {item.label[lang]}
                    </button>
                  ))}
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  <Button
                    type="button"
                    onClick={() => {
                      setSheetOpen(false)
                      onOpenBooking('Birthday / Bar Mitzvah')
                    }}
                    className="btn-detent min-h-[48px] w-full bg-[#d98a2b] text-[#1a1511] font-bold hover:bg-[#e79d3e] cursor-pointer"
                  >
                    <Calendar data-icon="inline-start" />
                    {COPY.ctas.checkDate[lang]}
                  </Button>
                  <div className="grid grid-cols-2 gap-2">
                    <Button asChild variant="outline" className="min-h-[48px] border-[#647c50]/60 bg-[#2b3624] text-[#f7f1e7] hover:bg-[#3b4a31]">
                      <a href={SITE_META.whatsappHref} target="_blank" rel="noreferrer">
                        <MessageCircle data-icon="inline-start" />
                        {COPY.ctas.whatsapp[lang]}
                      </a>
                    </Button>
                    <Button asChild variant="outline" className="min-h-[48px] border-[#8b5a2b]/55 bg-[#2d231a] text-[#f7f1e7] hover:bg-[#3d2f22]">
                      <a href={SITE_META.phoneHref}>
                        <Phone data-icon="inline-start" />
                        {COPY.ctas.call[lang]}
                      </a>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Thumb-friendly Mobile Bottom Lodge Dock (hidden on desktop) */}
      <motion.nav
        aria-label={lang === 'he' ? 'גישה מהירה' : 'Quick actions'}
        initial={reduce ? undefined : { y: 80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1], delay: 0.25 }}
        className="fixed inset-x-0 bottom-0 z-30 md:hidden border-t border-[#8b5a2b]/45 bg-[#1a1511]/95 backdrop-blur-md pb-[max(0.45rem,env(safe-area-inset-bottom))] pt-1.5 px-2"
      >
        <div className="grid grid-cols-4 gap-1">
          <a
            href={SITE_META.phoneHref}
            className="btn-detent flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-medium text-[#ede2d0] active:bg-[#33261b]"
          >
            <Phone className="size-[18px] text-[#f3c167]" />
            <span>{COPY.ctas.call[lang]}</span>
          </a>
          <a
            href={SITE_META.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="btn-detent flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-medium text-[#ede2d0] active:bg-[#2b3624]"
          >
            <MessageCircle className="size-[18px] text-[#4ade80]" />
            <span>{COPY.ctas.whatsapp[lang]}</span>
          </a>
          <button
            type="button"
            onClick={() => scrollToSection('prices')}
            className="btn-detent flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-medium text-[#ede2d0] active:bg-[#33261b] cursor-pointer"
          >
            <Tag className="size-[18px] text-[#f3c167]" />
            <span>{lang === 'he' ? 'מחירים' : 'Prices'}</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenBooking('Party / General Inquiry')}
            className="btn-detent flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl bg-[#d98a2b] text-[11px] font-bold text-[#1a1511] active:bg-[#c57b22] cursor-pointer"
          >
            <Calendar className="size-[18px]" />
            <span>{lang === 'he' ? 'תאריך' : 'Book'}</span>
          </button>
        </div>
      </motion.nav>

      {/* Persistent Desktop Floating WhatsApp Button (required on every view) */}
      <a
        href={SITE_META.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label={`WhatsApp GO.Land ${SITE_META.phoneDisplay}`}
        className={cn(
          'btn-detent fixed z-40 hidden md:flex items-center gap-2 rounded-full bg-[#2f5e3a] px-4 py-3 text-sm font-semibold text-[#f7f1e7] ring-2 ring-[#f3c167]/55 shadow-[0_18px_36px_-12px_rgba(0,0,0,0.65)] hover:bg-[#397046]',
          lang === 'he' ? 'bottom-6 left-6' : 'bottom-6 right-6',
        )}
      >
        <MessageCircle className="size-5 text-[#86efac]" />
        <span className="tabular-nums" dir="ltr">{SITE_META.phoneDisplay}</span>
      </a>
    </>
  )
}
