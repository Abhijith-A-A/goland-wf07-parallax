import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Utensils, Award, Users, GraduationCap, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { TiltCard3D, LodgePhotoFrame } from '@/components/parallax/TiltCard3D'
import {
  AnimatedShekelPrice,
  ParallaxFloat,
  RevealBlock,
  OliveSprigDivider,
} from '@/components/parallax/ParallaxStage'
import {
  COPY,
  MENU_MAINS,
  MENU_SIDES,
  PARTY_PACKAGES,
  type Lang,
} from '@/data/siteConfig'
import { cn } from '@/lib/utils'

interface CommunityAndFoodProps {
  lang: Lang
  onOpenBooking: (preset?: string) => void
}

type PackageKey = 'birthday' | 'barmitzvah' | 'corporate'
type HubTab = 'groups' | 'soldiers' | 'camps'

export function CommunityAndFoodSections({ lang, onOpenBooking }: CommunityAndFoodProps) {
  const [selectedPkg, setSelectedPkg] = useState<PackageKey>('birthday')
  const [includeAddon, setIncludeAddon] = useState(false)
  const [hubTab, setHubTab] = useState<HubTab>('groups')

  const pkg = PARTY_PACKAGES[selectedPkg]
  const addonPrice =
    selectedPkg === 'corporate' ? PARTY_PACKAGES.corporate.vrAddonPrice : PARTY_PACKAGES[selectedPkg].laserAddonPrice
  const totalPrice = pkg.basePrice + (includeAddon ? addonPrice : 0)

  return (
    <>
      {/* 4. PARTIES & INTERACTIVE PRICE CONFIGURATOR (Birthday / Bar Mitzvah / Corporate) */}
      <section
        id="parties"
        className="scroll-mt-20 relative bg-[#1f1914] text-[#f7f1e7] px-4 py-20 sm:px-6 sm:py-28 lg:px-8 overflow-clip"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-8 lodge-timber-strip opacity-70"
        />

        <div className="mx-auto max-w-7xl">
          <RevealBlock className="mx-auto max-w-3xl text-center">
            <p className="font-script text-3xl text-[#f3c167]">
              {lang === 'he' ? 'המסיבות שלנו בגולן' : 'Bring the cake. We handle the rest.'}
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-5xl font-black tracking-[-0.02em]">
              {COPY.partiesTitle[lang]}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#ded0bc] leading-relaxed">
              {COPY.partiesLead[lang]}
            </p>
          </RevealBlock>

          <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Tactile Interactive Package Configurator */}
            <div className="lg:col-span-6 rounded-2xl border border-[#8b5a2b]/45 bg-[#282018] p-5 sm:p-7 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.72)]">
              <div
                role="tablist"
                aria-label={lang === 'he' ? 'בחרו חבילה' : 'Select party package'}
                className="grid grid-cols-3 gap-2 rounded-xl bg-[#1a1511] p-1.5"
              >
                {(['birthday', 'barmitzvah', 'corporate'] as PackageKey[]).map((key) => {
                  const active = selectedPkg === key
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setSelectedPkg(key)
                        setIncludeAddon(false)
                      }}
                      className={cn(
                        'btn-detent relative min-h-[48px] rounded-lg px-2 py-2 text-xs sm:text-sm font-bold cursor-pointer',
                        active ? 'text-[#1a1511]' : 'text-[#d2c0a5] hover:text-[#f7f1e7]',
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="partyPkgTab"
                          transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                          className="absolute inset-0 rounded-lg bg-[#f3c167]"
                        />
                      )}
                      <span className="relative z-10">{PARTY_PACKAGES[key].title[lang]}</span>
                    </button>
                  )
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedPkg}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
                  className="mt-6 flex flex-col gap-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#8b5a2b]/30 pb-4">
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#f7f1e7]">
                        {pkg.title[lang]}
                      </h3>
                      <p className="text-sm text-[#f3c167] mt-0.5 font-medium">
                        {pkg.duration[lang]} · {pkg.capacity[lang]}
                      </p>
                    </div>
                    <div className="text-end">
                      <span className="block text-[11px] uppercase tracking-wider text-[#d2c0a5]">
                        {lang === 'he' ? 'מחיר פתיחה' : 'Opening price'}
                      </span>
                      <AnimatedShekelPrice
                        value={totalPrice}
                        className="font-display text-4xl font-black text-[#f3c167]"
                      />
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-[#e6dac8] leading-relaxed">
                    {pkg.includes[lang]}
                  </p>

                  {/* Optional Add-on Switch (exact brief pricing only!) */}
                  <div className="flex items-center justify-between gap-4 rounded-xl border border-[#8b5a2b]/40 bg-[#1f1813] p-4">
                    <div className="text-start">
                      <Label htmlFor="addon-toggle" className="text-sm font-bold text-[#f7f1e7] cursor-pointer">
                        {pkg.addonLabel[lang]}
                      </Label>
                      <p className="text-xs text-[#a3b88d] mt-0.5 tabular-nums">
                        +₪{addonPrice.toLocaleString('en-US')}
                      </p>
                    </div>
                    <Switch
                      id="addon-toggle"
                      checked={includeAddon}
                      onCheckedChange={setIncludeAddon}
                      className="data-[state=checked]:bg-[#d98a2b]"
                    />
                  </div>

                  <Button
                    type="button"
                    size="lg"
                    onClick={() => onOpenBooking(pkg.title.en + (includeAddon ? ' (+ add-on)' : ''))}
                    className="btn-detent shimmer-sweep relative overflow-hidden min-h-[52px] w-full bg-[#d98a2b] text-[#1a1511] text-base font-extrabold hover:bg-[#eab053] cursor-pointer"
                  >
                    <Calendar data-icon="inline-start" />
                    {COPY.ctas.checkDate[lang]}
                  </Button>
                </motion.div>
              </AnimatePresence>

              <p className="mt-4 text-xs text-[#c7b69f] leading-relaxed">
                {COPY.partiesNote[lang]}
              </p>
            </div>

            {/* Real upstairs birthday party loft photo in floating 2.5D lodge frame */}
            <div className="lg:col-span-6">
              <ParallaxFloat yFrom={20} yTo={-24}>
                <TiltCard3D maxTilt={5}>
                  <LodgePhotoFrame
                    src="./photos/party-loft-mezzanine.webp"
                    alt="Upstairs mezzanine birthday party loft at GO.Land overlooking bowling lanes and bar"
                    caption={lang === 'he' ? 'מפלס המסיבות המשקיף על הבאולינג והבר' : 'Reserved mezzanine party loft overlooking lanes & bar'}
                    accent="amber"
                    aspectClass="aspect-[16/10]"
                  />
                </TiltCard3D>
              </ParallaxFloat>

              {/* Brief summary cards matching Home page Party cards */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-[#8b5a2b]/35 bg-[#2a2119] p-4">
                  <p className="font-display text-lg font-bold text-[#f3c167]">
                    {PARTY_PACKAGES.birthday.title[lang]}
                  </p>
                  <p className="text-sm text-[#e6dac8] mt-1">
                    {lang === 'he' ? 'שעתיים, עד 20 ילדים · ₪2,000' : '2 hours, up to 20 children · ₪2,000'}
                  </p>
                </div>
                <div className="rounded-xl border border-[#8b5a2b]/35 bg-[#2a2119] p-4">
                  <p className="font-display text-lg font-bold text-[#f3c167]">
                    {PARTY_PACKAGES.barmitzvah.title[lang]}
                  </p>
                  <p className="text-sm text-[#e6dac8] mt-1">
                    {lang === 'he' ? '5 שעות, עד 50 ילדים · ₪6,000' : '5 hours, up to 50 children · ₪6,000'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. GROUPS & EVENTS, SOLDIERS & IDF, CAMPS (Tabbed Community Hub) */}
      <section
        id="groups"
        className="scroll-mt-20 relative bg-[#eae0cf] text-[#221b15] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 overflow-clip"
      >
        <span id="soldiers" className="scroll-mt-24 absolute top-0" aria-hidden="true" />
        <span id="camps" className="scroll-mt-24 absolute top-0" aria-hidden="true" />

        <div className="mx-auto max-w-6xl">
          <RevealBlock className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl sm:text-5xl font-black tracking-[-0.02em]">
              {COPY.groupsTitle[lang]}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#4b3f34]">
              {COPY.groupsLead[lang]}
            </p>
          </RevealBlock>

          <div
            role="tablist"
            aria-label={lang === 'he' ? 'קטגוריות קהילה וקבוצות' : 'Community and group categories'}
            className="mt-10 flex flex-wrap justify-center gap-2"
          >
            {[
              { id: 'groups' as HubTab, icon: Users, label: lang === 'he' ? 'חברות ואירועים' : 'Groups & Corporate' },
              { id: 'soldiers' as HubTab, icon: Shield, label: lang === 'he' ? 'חיילים וצה״ל' : 'Soldiers & IDF' },
              { id: 'camps' as HubTab, icon: GraduationCap, label: lang === 'he' ? 'קייטנות חופש' : 'Holiday Camps' },
            ].map((t) => {
              const active = hubTab === t.id
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setHubTab(t.id)}
                  className={cn(
                    'btn-detent relative inline-flex min-h-[48px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm sm:text-base font-bold cursor-pointer',
                    active ? 'text-[#f7f1e7]' : 'text-[#3a3027] hover:bg-[#dfd1b8]',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="hubActivePill"
                      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#4a5e3b]"
                    />
                  )}
                  <t.icon className="size-4 relative z-10" />
                  <span className="relative z-10">{t.label}</span>
                </button>
              )
            })}
          </div>

          <div className="mt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={hubTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
              >
                {hubTab === 'groups' && (
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    <Card className="border-[#cbb89b] bg-[#fbf7f0] md:col-span-2">
                      <CardHeader>
                        <CardTitle className="font-display text-2xl font-extrabold text-[#221b15]">
                          {PARTY_PACKAGES.corporate.title[lang]} — <span className="tabular-nums text-[#8b5a2b]">₪1,300</span>
                        </CardTitle>
                        <CardDescription className="text-[#5c4e41]">
                          {PARTY_PACKAGES.corporate.duration[lang]} · {PARTY_PACKAGES.corporate.capacity[lang]}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="flex flex-col gap-3 text-[#3a3027]">
                        <p className="leading-relaxed">
                          {PARTY_PACKAGES.corporate.includes[lang]}{' '}
                          <strong>{lang === 'he' ? 'תוספת VR לקבוצה: +₪375.' : 'Add a VR game for the group: +₪375.'}</strong>
                        </p>
                        <p className="text-sm text-[#5c4e41] leading-relaxed">{COPY.groupsExtra[lang]}</p>
                        <Button
                          type="button"
                          onClick={() => onOpenBooking('Corporate Event')}
                          className="btn-detent mt-2 w-fit min-h-[48px] bg-[#4a5e3b] text-[#f7f1e7] font-bold hover:bg-[#3c4d30] cursor-pointer"
                        >
                          {COPY.ctas.planEvent[lang]}
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="border-[#cbb89b] bg-[#fbf7f0]">
                      <CardHeader>
                        <CardTitle className="font-display text-xl font-bold text-[#221b15] flex items-center gap-2">
                          <Award className="size-5 text-[#8b5a2b]" />
                          {lang === 'he' ? 'חסויות ועסקים מקומיים' : 'Local Sponsors'}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-[#4b3f34] leading-relaxed">{COPY.sponsors[lang]}</p>
                      </CardContent>
                    </Card>
                  </div>
                )}

                {hubTab === 'soldiers' && (
                  <Card className="border-[#647c50]/45 bg-[#fbf7f0] max-w-3xl mx-auto">
                    <CardHeader>
                      <CardTitle className="font-display text-3xl font-black text-[#221b15]">
                        {COPY.soldiersTitle[lang]}
                      </CardTitle>
                      <CardDescription className="text-[#4a5e3b] font-bold text-base tabular-nums">
                        {lang === 'he' ? '30% הנחה לחיילים בהצגת חוגר בתוקף' : '30% off with valid IDF ID'}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-4 text-[#3a3027]">
                      <p className="text-base leading-relaxed">{COPY.soldiersBody[lang]}</p>
                      <p className="text-base font-medium leading-relaxed">{COPY.soldiersUnit[lang]}</p>
                      <Button
                        type="button"
                        onClick={() => onOpenBooking('IDF Unit Outing')}
                        className="btn-detent w-fit min-h-[48px] bg-[#4a5e3b] text-[#f7f1e7] font-bold hover:bg-[#3c4d30] cursor-pointer"
                      >
                        {COPY.ctas.planEvent[lang]}
                      </Button>
                    </CardContent>
                  </Card>
                )}

                {hubTab === 'camps' && (
                  <Card className="border-[#d98a2b]/45 bg-[#fbf7f0] max-w-3xl mx-auto">
                    <CardHeader>
                      <CardTitle className="font-display text-3xl font-black text-[#221b15]">
                        {COPY.campsTitle[lang]}
                      </CardTitle>
                      <CardDescription className="text-[#8b5a2b] font-bold text-base tabular-nums">
                        {lang === 'he' ? '₪400 לילד לשבוע · א׳–ה׳ 09:00–12:00' : '₪400 per child per week · Sun–Thu, 9:00 AM – 12:00 PM'}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-4 text-[#3a3027]">
                      <p className="text-base leading-relaxed">{COPY.campsBody[lang]}</p>
                      <Button
                        type="button"
                        onClick={() => onOpenBooking('School / Youth Group / Sponsor')}
                        className="btn-detent w-fit min-h-[48px] bg-[#d98a2b] text-[#1a1511] font-bold hover:bg-[#e8a346] cursor-pointer"
                      >
                        {COPY.ctas.checkDate[lang]}
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 6. FOOD & BAR — STRICTLY GLATT KOSHER MEAT KITCHEN (NO pizza, NO cheese!) */}
      <section
        id="food"
        className="scroll-mt-20 relative bg-[#f6efe4] text-[#221b15] px-4 py-20 sm:px-6 sm:py-28 lg:px-8 overflow-clip"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Layered Kosher Food Photography Stack (verified ZERO cheese / ZERO bacon / ZERO pizza!) */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <RevealBlock>
                <div className="flex items-center gap-2 text-[#4a5e3b] font-bold text-sm mb-2">
                  <Utensils className="size-4" />
                  <span>{lang === 'he' ? 'כשר גלאט · מועצה דתית גולן' : 'Glatt Kosher · Moatza Datit Golan'}</span>
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-black tracking-[-0.02em]">
                  {COPY.foodTitle[lang]}
                </h2>
                <p className="mt-4 text-base sm:text-lg text-[#4b3f34] leading-relaxed">
                  {COPY.foodBody[lang]}
                </p>
              </RevealBlock>

                <div className="grid grid-cols-2 gap-4 pt-2 items-start">
                  <ParallaxFloat yFrom={14} yTo={-14}>
                  <TiltCard3D maxTilt={6}>
                    <LodgePhotoFrame
                      src="./layers/obj-burger-beef.webp"
                      alt="Glatt kosher 200g beef hamburger with lettuce, tomato and red onion on wooden board"
                      accent="olive"
                      aspectClass="aspect-square"
                    />
                  </TiltCard3D>
                </ParallaxFloat>
                <ParallaxFloat yFrom={-10} yTo={16}>
                  <TiltCard3D maxTilt={6}>
                    <LodgePhotoFrame
                      src="./layers/obj-schnitzel-board.webp"
                      alt="Crispy schnitzel burger on rustic wooden board"
                      accent="amber"
                      aspectClass="aspect-square"
                    />
                  </TiltCard3D>
                </ParallaxFloat>
              </div>
            </div>

            {/* Clean Responsive Kosher Menu Tables */}
            <RevealBlock delay={0.08} className="lg:col-span-7 flex flex-col gap-6">
              <div className="overflow-hidden rounded-2xl border border-[#cbb89b] bg-[#fbf7f0] shadow-[0_18px_40px_-26px_rgba(26,21,17,0.45)]">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-[#3c4d30] hover:bg-[#3c4d30]">
                      <TableHead className="text-[#f7f1e7] font-display font-bold text-base py-3.5 text-start">
                        {lang === 'he' ? 'מנות עיקריות' : 'Main items'}
                      </TableHead>
                      <TableHead className="text-[#f7f1e7] font-display font-bold text-base py-3.5 text-end w-28">
                        {lang === 'he' ? 'מחיר' : 'Price'}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {MENU_MAINS.map((row) => (
                      <TableRow key={row.item.en} className="border-[#e2d4be]">
                        <TableCell className="py-3.5 font-medium text-[#221b15] text-start">
                          {row.item[lang]}
                        </TableCell>
                        <TableCell className="py-3.5 font-display font-bold text-[#8b5a2b] text-end tabular-nums whitespace-nowrap">
                          <span dir="ltr" className="inline-block">{row.price}</span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#cbb89b] bg-[#fbf7f0] shadow-[0_18px_40px_-26px_rgba(26,21,17,0.45)]">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-[#5a3c22] hover:bg-[#5a3c22]">
                      <TableHead className="text-[#f7f1e7] font-display font-bold text-base py-3.5 text-start">
                        {lang === 'he' ? 'תוספות, נשנושים ושתייה' : 'Sides, snacks and drinks'}
                      </TableHead>
                      <TableHead className="text-[#f7f1e7] font-display font-bold text-base py-3.5 text-end w-28">
                        {lang === 'he' ? 'מחיר' : 'Price'}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {MENU_SIDES.map((row) => (
                      <TableRow key={row.item.en} className="border-[#e2d4be]">
                        <TableCell className="py-3.5 font-medium text-[#221b15] text-start">
                          {row.item[lang]}
                        </TableCell>
                        <TableCell className="py-3.5 font-display font-bold text-[#4a5e3b] text-end tabular-nums whitespace-nowrap">
                          <span dir="ltr" className="inline-block">{row.price}</span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <p className="text-sm font-semibold text-[#4a5e3b] text-start">
                {COPY.foodFootnote[lang]}
              </p>
            </RevealBlock>
          </div>
          <OliveSprigDivider className="mt-16" />
        </div>
      </section>
    </>
  )
}
