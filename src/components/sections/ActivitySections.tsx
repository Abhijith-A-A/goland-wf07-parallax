import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Clock, Shield, Users, Zap, Sparkles, Crosshair } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { TiltCard3D, LodgePhotoFrame } from '@/components/parallax/TiltCard3D'
import { ParallaxFloat, RevealBlock, OliveSprigDivider } from '@/components/parallax/ParallaxStage'
import { VenueCarousel, type GallerySlide } from '@/components/sections/VenueCarousel'
import {
  BOWLING_DEALS,
  COPY,
  LASER_GAME_MODES,
  SITE_META,
  type Lang,
} from '@/data/siteConfig'
import { cn } from '@/lib/utils'

interface ActivitySectionsProps {
  lang: Lang
  onOpenBooking: (preset?: string) => void
  onScrollTo: (id: string) => void
}

const ARENA_SLIDES: GallerySlide[] = [
  {
    src: './photos/laser-tag-western.webp',
    alt: {
      en: 'Two-level western themed laser tag arena at GO.Land',
      he: 'זירת לייזר טאג דו-מפלסית בסגנון מערבון ב-GO.Land',
    },
    caption: {
      en: 'Two-level western arena — real timber cover & electronic vests',
      he: 'זירה דו-מפלסית בסגנון מערבון — מחסות עץ אמיתיים ואפודים אלקטרוניים',
    },
    accent: 'laser',
  },
  {
    src: './photos/laser-tag-mezzanine.webp',
    alt: {
      en: 'Mezzanine view overlooking the rustic timber and stone laser tag interior',
      he: 'מבט ממפלס הביניים על זירת הלייזר טאג מעץ ואבן',
    },
    caption: {
      en: 'View from the mezzanine — up to 24 players across two levels',
      he: 'מבט ממפלס הביניים — עד 24 שחקנים בשני מפלסים',
    },
    accent: 'amber',
  },
  {
    src: './photos/laser-tag-entrance.webp',
    alt: {
      en: 'Rustic stone and timber entrance to the laser tag arena',
      he: 'הכניסה מעץ ואבן לזירת הלייזר טאג',
    },
    caption: {
      en: 'Hand-built stone & timber arena entrance inside the lodge',
      he: 'כניסת עץ ואבן בזירה בתוך המתחם',
    },
    accent: 'amber',
  },
  {
    src: './photos/vr-arena-lodge.webp',
    alt: {
      en: 'GO.Land VR Arena framed inside the warm timber lodge',
      he: 'זירת ה-VR של GO.Land בתוך מתחם העץ החם',
    },
    caption: {
      en: 'Shared virtual-reality missions, battles & team adventures',
      he: 'משימות, קרבות והרפתקאות צוות בעולמות וירטואליים',
    },
    accent: 'vr',
  },
]

export function ActivitySections({ lang, onOpenBooking, onScrollTo }: ActivitySectionsProps) {
  const [activePillar, setActivePillar] = useState(0)
  const current = COPY.pillars[activePillar]

  return (
    <>
      {/* 1. FOUR ACTIVITY PILLARS (Warm Golan Parchment + 2.5D Layered Lodge Frames) */}
      <section className="relative bg-[#f6efe4] text-[#221b15] px-4 py-16 sm:px-6 sm:py-24 lg:px-8 overflow-clip">
        {/* Subtle floating olive corner accent on desktop */}
        <ParallaxFloat
          yFrom={-20}
          yTo={28}
          rotateFrom={-3}
          rotateTo={3}
          className="pointer-events-none hidden lg:block absolute -top-12 -right-24 w-72 opacity-50 z-0"
        >
          <img src="./layers/layer-near-olive-right.webp" alt="" aria-hidden="true" className="w-full h-auto select-none" />
        </ParallaxFloat>

        <div className="relative z-10 mx-auto max-w-7xl">
          <RevealBlock className="mx-auto max-w-3xl text-center">
            <p className="font-script text-3xl sm:text-4xl font-bold text-[#4a5e3b]">
              {COPY.heroSub[lang].split('.')[0]}.
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-black tracking-[-0.02em] text-[#221b15]">
              {COPY.pillarsIntro[lang].split('.')[0]}.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#5c4e41] leading-relaxed">
              {COPY.pillarsIntro[lang]}
            </p>
          </RevealBlock>

          {/* Interactive layoutId Pillar Tabs (Aceternity / Motion Primitives feel) */}
          <div
            role="tablist"
            aria-label={lang === 'he' ? 'בחרו פעילות' : 'Choose activity'}
            className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          >
            {COPY.pillars.map((pillar, idx) => {
              const active = idx === activePillar
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActivePillar(idx)}
                  className={cn(
                    'btn-detent relative min-h-[48px] rounded-xl px-5 py-2.5 text-sm sm:text-base font-bold cursor-pointer',
                    active ? 'text-[#f7f1e7]' : 'text-[#3a3027] hover:bg-[#eae0cf]',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="pillarActivePill"
                      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                      className={cn(
                        'absolute inset-0 rounded-xl shadow-[0_10px_24px_-12px_rgba(26,21,17,0.65)]',
                        pillar.accent === 'vr'
                          ? 'bg-gradient-to-r from-[#2e3959] to-[#4a3766]'
                          : pillar.accent === 'laser'
                            ? 'bg-gradient-to-r from-[#2c3b30] to-[#3f4f3c]'
                            : pillar.accent === 'olive'
                              ? 'bg-[#4a5e3b]'
                              : 'bg-[#8b5a2b]',
                      )}
                    />
                  )}
                  <span className="relative z-10">{pillar.title[lang]}</span>
                </button>
              )
            })}
          </div>

          {/* Animated Active Pillar Spotlight Frame */}
          <div className="mt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 14, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.985 }}
                transition={{ duration: 0.34, ease: [0.23, 1, 0.32, 1] }}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                <div className="lg:col-span-7">
                  <TiltCard3D maxTilt={6}>
                    <LodgePhotoFrame
                      src={current.photo}
                      alt={current.title[lang]}
                      caption={current.meta[lang]}
                      accent={current.accent}
                      aspectClass="aspect-[16/10]"
                    />
                  </TiltCard3D>
                </div>

                <div className="lg:col-span-5 flex flex-col items-start gap-4 text-start">
                  <Badge
                    className={cn(
                      'font-semibold px-3 py-1 text-xs',
                      current.accent === 'vr'
                        ? 'bg-[#2a334e] text-[#bae6fd] border border-[#38bdf8]/40'
                        : current.accent === 'laser'
                          ? 'bg-[#233228] text-[#a7f3d0] border border-[#34d399]/35'
                          : 'bg-[#eae0cf] text-[#3a3027] border border-[#c9b496]',
                    )}
                  >
                    {current.meta[lang]}
                  </Badge>
                  <h3 className="font-display text-3xl sm:text-4xl font-black text-[#221b15]">
                    {current.title[lang]}
                  </h3>
                  <p className="text-lg text-[#4b3f34] leading-relaxed">
                    {current.line[lang]}
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Button
                      type="button"
                      onClick={() => onScrollTo(current.id)}
                      className="btn-detent min-h-[48px] bg-[#4a5e3b] text-[#f7f1e7] font-bold hover:bg-[#3b4c2f] cursor-pointer"
                    >
                      <span>{lang === 'he' ? `גלו את ${current.title.he}` : `Explore ${current.title.en}`}</span>
                      <ArrowUpRight data-icon="inline-end" />
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => onOpenBooking(current.title.en)}
                      className="btn-detent min-h-[48px] border-[#8b5a2b]/50 text-[#221b15] hover:bg-[#eae0cf] cursor-pointer"
                    >
                      {COPY.ctas.checkDate[lang]}
                    </Button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 4-column responsive preview strip with genuine venue photos (click to jump!) */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COPY.pillars.map((pillar, idx) => (
              <TiltCard3D
                key={pillar.id}
                maxTilt={5}
                onClick={() => setActivePillar(idx)}
                role="button"
                tabIndex={0}
                className="cursor-pointer"
              >
                <div
                  className={cn(
                    'flex h-full flex-col overflow-hidden rounded-2xl bg-[#fbf7f0] border transition-colors duration-200 shadow-[0_14px_34px_-22px_rgba(26,21,17,0.45)]',
                    idx === activePillar ? 'border-[#d98a2b] ring-2 ring-[#d98a2b]/25' : 'border-[#d7c7af] hover:border-[#8b5a2b]',
                  )}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#1a1511]">
                    <img
                      src={pillar.photo}
                      alt={pillar.title[lang]}
                      loading="eager"
                      className="size-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/tilt:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-2 p-4 text-start">
                    <div>
                      <h3 className="font-display text-lg font-extrabold text-[#221b15]">
                        {pillar.title[lang]}
                      </h3>
                      <p className="mt-1 text-sm text-[#5c4e41] leading-snug">
                        {pillar.line[lang]}
                      </p>
                    </div>
                    <p className="text-xs font-bold text-[#8b5a2b] tabular-nums pt-1">
                      {pillar.meta[lang]}
                    </p>
                  </div>
                </div>
              </TiltCard3D>
            ))}
          </div>

          <OliveSprigDivider className="mt-16" />

          {/* Home neighbor narrative */}
          <RevealBlock className="mx-auto mt-10 max-w-2xl text-center">
            <p className="text-base sm:text-lg text-[#4b3f34] leading-relaxed">
              {COPY.heroSub[lang]}
            </p>
          </RevealBlock>
        </div>
      </section>

      {/* 2. BOWLING DEEP-DIVE (Asymmetric 2.5D layered spread on deep warm timber basalt) */}
      <section
        id="bowling"
        className="relative bg-[#1f1914] text-[#f7f1e7] px-4 py-20 sm:px-6 sm:py-28 lg:px-8 overflow-clip"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-8 lodge-timber-strip opacity-70"
        />

        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <RevealBlock className="lg:col-span-5 text-start flex flex-col gap-5">
              <p className="font-script text-3xl text-[#f3c167]">
                {lang === 'he' ? 'עשרה מסלולי עץ וחברים' : 'Ten modern lanes in Katzrin'}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-black tracking-[-0.02em] leading-[1.06]">
                {COPY.bowlingTitle[lang]}
              </h2>
              <p className="text-base sm:text-lg text-[#ded0bc] leading-relaxed">
                {COPY.bowlingBody[lang]}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Button
                  type="button"
                  onClick={() => onOpenBooking('Bowling Lane / League')}
                  className="btn-detent shimmer-sweep relative overflow-hidden min-h-[48px] bg-[#d98a2b] text-[#1a1511] font-bold hover:bg-[#e8a346] cursor-pointer"
                >
                  {COPY.ctas.checkDate[lang]}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onScrollTo('prices')}
                  className="btn-detent min-h-[48px] border-[#8b5a2b]/60 bg-transparent text-[#f7f1e7] hover:bg-[#33261b] hover:text-[#f3c167] cursor-pointer"
                >
                  {COPY.ctas.seePrices[lang]}
                </Button>
              </div>
            </RevealBlock>

            {/* Layered overlapping photo frames gliding at opposing z-depths! */}
            <div className="lg:col-span-7 relative pb-8 sm:pb-14">
              <ParallaxFloat yFrom={20} yTo={-20}>
                <TiltCard3D maxTilt={5}>
                  <LodgePhotoFrame
                    src="./photos/bowling-lanes-lodge.webp"
                    alt="GO.Land bowling lanes with reclaimed timber columns, stone bar, and Golan hills outside"
                    caption={lang === 'he' ? 'מסלולי הבאולינג, הבר ונוף הגולן' : 'Lanes, reclaimed timber columns & stone bar'}
                    accent="amber"
                    aspectClass="aspect-[16/10]"
                  />
                </TiltCard3D>
              </ParallaxFloat>

              {/* Secondary depth cutout plate sliding smoothly past the lower corner */}
              <ParallaxFloat
                yFrom={40}
                yTo={-36}
                xFrom={lang === 'he' ? 14 : -14}
                xTo={0}
                className={cn(
                  'relative sm:absolute sm:bottom-0 mt-4 sm:mt-0 w-[68%] sm:w-[44%] z-20',
                  lang === 'he' ? 'sm:right-4' : 'sm:left-4',
                )}
              >
                <LodgePhotoFrame
                  src="./layers/obj-bowling-pins.webp"
                  alt="Bowling pins lined up on a polished timber lane deck"
                  accent="amber"
                  aspectClass="aspect-[4/3]"
                />
              </ParallaxFloat>
            </div>
          </div>

          {/* 4 Bowling Deals Grid */}
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BOWLING_DEALS.map((deal, idx) => (
              <RevealBlock key={deal.id} delay={idx * 0.06}>
                <Card className="h-full border-[#8b5a2b]/40 bg-[#2a2119] text-[#f7f1e7] shadow-[0_18px_36px_-20px_rgba(0,0,0,0.6)]">
                  <CardHeader className="pb-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-3xl font-black text-[#f3c167] tabular-nums">
                        {deal.price}
                      </span>
                      <span className="text-xs font-medium text-[#d2c0a5]">
                        {deal.unit[lang]}
                      </span>
                    </div>
                    <CardTitle className="font-display text-lg font-bold text-[#f7f1e7] pt-1">
                      {deal.title[lang]}
                    </CardTitle>
                    <CardDescription className="text-xs font-medium text-[#a3b88d]">
                      {deal.schedule[lang]}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-[#ded0bc] leading-relaxed">{deal.body[lang]}</p>
                  </CardContent>
                </Card>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 3. VR ARENA & LASER TAG (Framed neon blue/purple/emerald portals INSIDE the warm lodge!) */}
      <section className="relative bg-[#f6efe4] text-[#221b15] px-4 py-20 sm:px-6 sm:py-28 lg:px-8 overflow-clip">
        <div className="mx-auto max-w-7xl flex flex-col gap-20">
          {/* VR ARENA — Strictly shared virtual gameplay, missions & modes (zero same-room copy!) */}
          <div id="vr-arena" className="scroll-mt-24 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <ParallaxFloat yFrom={22} yTo={-22}>
                <TiltCard3D maxTilt={6} glowColor="rgba(56, 189, 248, 0.25)">
                  <LodgePhotoFrame
                    src="./photos/vr-arena-lodge.webp"
                    alt="GO.Land 6-player VR Arena inside the warm timber and stone lodge"
                    caption={lang === 'he' ? 'זירת VR ל-6 שחקנים · משימות שיתופיות וקרבות' : '6-player VR Arena · Cooperative missions & battles'}
                    accent="vr"
                    aspectClass="aspect-[16/10]"
                  />
                </TiltCard3D>
              </ParallaxFloat>
            </div>

            <RevealBlock className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-start gap-4 text-start">
              <Badge className="bg-[#232b42] text-[#bae6fd] border border-[#38bdf8]/45 px-3 py-1">
                <Sparkles className="size-3.5 me-1.5 inline" />
                {lang === 'he' ? 'זירת VR מרובת משתתפים' : '6-Player Multiplayer VR'}
              </Badge>
              <h2 className="font-display text-3xl sm:text-5xl font-black tracking-[-0.02em] text-[#221b15]">
                {COPY.vrTitle[lang]}
              </h2>
              <p className="text-base sm:text-lg text-[#4b3f34] leading-relaxed">
                {COPY.vrBody[lang]}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full pt-1">
                {[
                  { icon: Clock, label: lang === 'he' ? 'אורך משחק' : 'Duration', val: lang === 'he' ? '15 דק׳' : '15 min' },
                  { icon: Users, label: lang === 'he' ? 'שחקנים' : 'Players', val: lang === 'he' ? 'עד 6' : 'Up to 6' },
                  { icon: Shield, label: lang === 'he' ? 'גילאים' : 'Ages', val: '8–99' },
                  { icon: Zap, label: lang === 'he' ? 'מחיר' : 'Per game', val: '₪45' },
                ].map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-xl border border-[#d2c0a5] bg-[#fbf7f0] p-3 text-start"
                  >
                    <spec.icon className="size-4 text-[#4f46e5] mb-1.5" />
                    <p className="text-[11px] font-medium text-[#5c4e41]">{spec.label}</p>
                    <p className="font-display text-base font-extrabold text-[#221b15] tabular-nums">
                      <span
                        dir={/[\u0590-\u05FF]/.test(spec.val) ? 'rtl' : 'ltr'}
                        className="inline-block"
                      >
                        {spec.val}
                      </span>
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  type="button"
                  onClick={() => onOpenBooking('VR / Laser Tag Session')}
                  className="btn-detent min-h-[48px] bg-[#2a3352] text-[#f7f1e7] font-bold hover:bg-[#364268] ring-1 ring-[#38bdf8]/40 cursor-pointer"
                >
                  {COPY.ctas.bookSession[lang]}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onScrollTo('parties')}
                  className="btn-detent min-h-[48px] border-[#8b5a2b]/50 text-[#221b15] hover:bg-[#eae0cf] cursor-pointer"
                >
                  {COPY.ctas.addVrParty[lang]}
                </Button>
              </div>
            </RevealBlock>
          </div>

          <OliveSprigDivider />

          {/* LASER TAG — Embla Swipe Gallery of the 3 real Laser Tag venue photos + VR portal */}
          <div id="laser-tag" className="scroll-mt-24 flex flex-col gap-10">
            <RevealBlock className="mx-auto max-w-3xl text-center">
              <Badge className="bg-[#1e3128] text-[#a7f3d0] border border-[#34d399]/40 px-3 py-1 mb-3">
                <Crosshair className="size-3.5 me-1.5 inline" />
                {lang === 'he' ? 'שני מפלסים · עד 24 שחקנים' : 'Two Levels · Up to 24 Players'}
              </Badge>
              <h2 className="font-display text-3xl sm:text-5xl font-black tracking-[-0.02em] text-[#221b15]">
                {COPY.laserTitle[lang]}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#4b3f34] leading-relaxed">
                {COPY.laserBody[lang]}
              </p>
              <p className="mt-2 text-sm font-semibold text-[#4a5e3b]">
                {COPY.laserSub[lang]} · {COPY.laserSpecs[lang]}
              </p>
            </RevealBlock>

            {/* Embla Mobile-Swipe Carousel (all 4 real arena frames, RTL-safe!) */}
            <VenueCarousel slides={ARENA_SLIDES} lang={lang} />

            {/* Game Modes infinite gentle marquee */}
            <div className="marquee-wrap overflow-hidden rounded-2xl border border-[#8b5a2b]/30 bg-[#1f1914] py-4 text-[#f7f1e7]">
              <p className="text-center text-xs font-medium text-[#d2c0a5] mb-3 px-4">
                {COPY.laserModesLead[lang]}
              </p>
              <div className="marquee-track flex items-center gap-3">
                {[...LASER_GAME_MODES, ...LASER_GAME_MODES, ...LASER_GAME_MODES].map((m, i) => (
                  <span
                    key={`${m.en}-${i}`}
                    className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#34d399]/35 bg-[#24322b] px-4 py-1.5 text-sm font-semibold text-[#d1fae5]"
                  >
                    <span className="size-1.5 rounded-full bg-[#34d399]" />
                    {m[lang]}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button
                type="button"
                onClick={() => onOpenBooking('VR / Laser Tag Session')}
                className="btn-detent min-h-[48px] bg-[#2a3b30] text-[#f7f1e7] font-bold hover:bg-[#364d3e] ring-1 ring-[#34d399]/35 cursor-pointer"
              >
                {COPY.ctas.bookGame[lang]}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => onScrollTo('parties')}
                className="btn-detent min-h-[48px] border-[#8b5a2b]/50 hover:bg-[#eae0cf] cursor-pointer"
              >
                {COPY.ctas.addLaserParty[lang]}
              </Button>
              <Button
                asChild
                variant="ghost"
                className="btn-detent min-h-[48px] text-[#4a5e3b] font-semibold hover:bg-[#eae0cf]"
              >
                <a href={SITE_META.whatsappHref} target="_blank" rel="noreferrer">
                  {COPY.ctas.askTournaments[lang]}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
