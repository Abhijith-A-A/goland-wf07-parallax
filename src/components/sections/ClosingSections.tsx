import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import {
  MapPin,
  Navigation,
  Phone,
  MessageCircle,
  Mail,
  Clock,
  Heart,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { DepthParallaxCanvas } from '@/components/parallax/DepthParallaxCanvas'
import { RevealBlock, ParallaxFloat } from '@/components/parallax/ParallaxStage'
import { NewsletterBirthdayForm } from '@/components/sections/FormsAndModals'
import {
  COPY,
  FULL_PRICES,
  HOURS_TABLE,
  NAV_ITEMS,
  OPENING_BANNER,
  SITE_META,
  type Lang,
} from '@/data/siteConfig'

interface ClosingSectionsProps {
  lang: Lang
  onOpenAccessibility: () => void
  onScrollTo: (id: string) => void
}

export function ClosingSections({ lang, onOpenAccessibility, onScrollTo }: ClosingSectionsProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [plan, setPlan] = useState('')
  const [prefDate, setPrefDate] = useState('')
  const [sent, setSent] = useState(false)

  const handleContact = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) {
      toast.error(lang === 'he' ? 'אנא מלאו שם וטלפון.' : 'Please enter your name and phone.')
      return
    }
    setSent(true)
    toast.success(
      lang === 'he' ? `הפנייה מוכנה לשליחה אל ${SITE_META.email}` : `Message prepared for ${SITE_META.email}`,
    )
  }

  return (
    <>
      {/* 7. PRICES & HOURS (No surprises at the door!) */}
      <section
        id="prices"
        className="scroll-mt-20 relative bg-[#f6efe4] text-[#221b15] px-4 pb-20 pt-4 sm:px-6 sm:pb-28 lg:px-8 overflow-clip"
      >
        <div className="mx-auto max-w-6xl">
          <RevealBlock className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl sm:text-5xl font-black tracking-[-0.02em]">
              {COPY.noSurprisesTitle[lang]}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#4b3f34]">
              {COPY.noSurprisesLead[lang]}
            </p>
          </RevealBlock>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <RevealBlock className="lg:col-span-7 overflow-hidden rounded-2xl border border-[#cbb89b] bg-[#fbf7f0] shadow-[0_18px_40px_-26px_rgba(26,21,17,0.45)]">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#3c4d30] hover:bg-[#3c4d30]">
                    <TableHead className="text-[#f7f1e7] font-display font-bold text-base py-3.5 text-start">
                      {lang === 'he' ? 'פעילות' : 'Activity'}
                    </TableHead>
                    <TableHead className="text-[#f7f1e7] font-display font-bold text-base py-3.5 text-end">
                      {lang === 'he' ? 'מחיר' : 'Price'}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {FULL_PRICES.map((row) => (
                    <TableRow key={row.activity.en} className="border-[#e2d4be]">
                      <TableCell className="py-3.5 font-medium text-[#221b15] text-start">
                        {row.activity[lang]}
                      </TableCell>
                      <TableCell className="py-3.5 font-display font-bold text-[#8b5a2b] text-end tabular-nums">
                        {lang === 'he' ? row.price.he : <span dir="ltr" className="inline-block">{row.price.en}</span>}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="border-t border-[#e2d4be] bg-[#f1e7d7] p-4 text-sm text-[#4b3f34] leading-relaxed text-start">
                {COPY.peakNote[lang]}
              </div>
            </RevealBlock>

            <RevealBlock delay={0.08} className="lg:col-span-5 overflow-hidden rounded-2xl border border-[#cbb89b] bg-[#fbf7f0] shadow-[0_18px_40px_-26px_rgba(26,21,17,0.45)] flex flex-col">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#5a3c22] hover:bg-[#5a3c22]">
                    <TableHead className="text-[#f7f1e7] font-display font-bold text-base py-3.5 text-start">
                      <Clock className="size-4 inline me-1.5" />
                      {lang === 'he' ? 'יום' : 'Day'}
                    </TableHead>
                    <TableHead className="text-[#f7f1e7] font-display font-bold text-base py-3.5 text-end">
                      {lang === 'he' ? 'שעות' : 'Hours'}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {HOURS_TABLE.map((row) => (
                    <TableRow key={row.day.en} className="border-[#e2d4be]">
                      <TableCell className="py-3.5 font-bold text-[#221b15] text-start align-top whitespace-nowrap">
                        {row.day[lang]}
                      </TableCell>
                      <TableCell className="py-3.5 text-sm text-[#3a3027] text-end tabular-nums">
                        {row.hours[lang]}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="mt-auto border-t border-[#e2d4be] bg-[#eef2e8] p-4 text-sm font-bold text-[#3c4d30] text-start">
                {COPY.shabbatNote[lang]}
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 8. NEWSLETTER & BIRTHDAY CLUB BANNER (Warm Opening Summer, 2028) */}
      <section
        id="newsletter-club"
        className="scroll-mt-20 relative bg-[#eae0cf] text-[#221b15] px-4 py-14 sm:px-6 lg:px-8 border-y border-[#cbb89b]"
      >
        <div className="mx-auto max-w-5xl rounded-2xl border border-[#8b5a2b]/40 bg-[#fbf7f0] p-6 sm:p-8 shadow-[0_20px_50px_-28px_rgba(26,21,17,0.5)]">
          <div className="flex flex-col gap-2 mb-5 text-start">
            <div className="flex items-center gap-2 text-[#8b5a2b] font-bold text-sm">
              <Sparkles className="size-4" />
              <span>{OPENING_BANNER.headline[lang]}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-[#221b15]">
              {OPENING_BANNER.description[lang]}
            </h2>
          </div>
          <NewsletterBirthdayForm lang={lang} idPrefix="home-club" />
        </div>
      </section>

      {/* 9. ABOUT US — Closing Dusk Golan Horizon with Live WebGL Depth Shader! */}
      <section
        id="about"
        className="scroll-mt-20 relative min-h-[520px] bg-[#1a1511] text-[#f7f1e7] overflow-clip flex items-center px-4 py-24 sm:px-6 lg:px-8"
      >
        <div className="absolute inset-0 z-0">
          <DepthParallaxCanvas
            imageSrc="./layers/anchor-lodge-dusk.webp"
            depthSrc="./layers/anchor-lodge-dusk-depth.png"
            strength={0.028}
            relightStrength={0.75}
            className="size-full"
            alt="Golden dusk twilight looking over the Sea of Galilee from the Golan Heights"
          />
        </div>

        {/* Floating olive silhouette foreground edge */}
        <ParallaxFloat
          yFrom={26}
          yTo={-26}
          className="pointer-events-none hidden sm:block absolute bottom-0 -left-16 w-72 z-[2] opacity-75"
        >
          <img src="./layers/layer-near-olive-left.webp" alt="" aria-hidden="true" className="w-full h-auto select-none" />
        </ParallaxFloat>

        <div className="relative z-10 mx-auto max-w-6xl w-full">
          <RevealBlock className="max-w-2xl text-start flex flex-col gap-5 rounded-2xl bg-[#1a1511]/68 backdrop-blur-sm border border-[#f3c167]/25 p-6 sm:p-10 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)]">
            <div className="flex items-center gap-2 text-[#f3c167] text-sm font-semibold">
              <Heart className="size-4" />
              <span>{lang === 'he' ? 'אלן וחנה פראזין · קצרין' : 'Alan & Chana Frazin · Katzrin'}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-black tracking-[-0.02em] text-[#f7f1e7]">
              {COPY.aboutTitle[lang]}
            </h2>
            <p className="text-base sm:text-lg text-[#f0e6d6] leading-relaxed">
              {COPY.aboutBody1[lang]}
            </p>
            <p className="text-base text-[#e3d4be] leading-relaxed">
              {COPY.aboutBody2[lang]}
            </p>
          </RevealBlock>
        </div>
      </section>

      {/* 10. CONTACT & LOCATION (Delek Mall, Katzrin — Waze, Google Maps, Form -> alan@go-land.co.il) */}
      <section
        id="contact"
        className="scroll-mt-20 relative bg-[#f6efe4] text-[#221b15] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 overflow-clip"
      >
        <div className="mx-auto max-w-6xl">
          <RevealBlock className="max-w-2xl mb-10 text-start">
            <h2 className="font-display text-3xl sm:text-5xl font-black tracking-[-0.02em]">
              {lang === 'he' ? 'בואו לבקר אותנו בקצרין' : 'Find us in Katzrin'}
            </h2>
            <p className="mt-2 text-lg text-[#4b3f34]">
              <strong dir="ltr">GO.Land</strong> · {SITE_META.address[lang]}
            </p>
          </RevealBlock>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Map + Deep Links */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="overflow-hidden rounded-2xl border border-[#cbb89b] bg-[#261f19] shadow-[0_18px_38px_-22px_rgba(26,21,17,0.45)]">
                <iframe
                  title="GO.Land Delek Mall Katzrin Map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=35.678%2C32.981%2C35.706%2C33.001&layer=mapnik&marker=32.9912%2C35.6922"
                  className="h-64 w-full border-0"
                  loading="lazy"
                />
                <div className="grid grid-cols-2 gap-2 p-3 bg-[#1f1813]">
                  <Button asChild className="btn-detent min-h-[48px] bg-[#33caff]/18 text-[#bae6fd] border border-[#38bdf8]/40 hover:bg-[#38bdf8]/28">
                    <a href={SITE_META.maps.waze} target="_blank" rel="noreferrer">
                      <Navigation data-icon="inline-start" />
                      {COPY.ctas.waze[lang]}
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="btn-detent min-h-[48px] border-[#f3c167]/40 bg-transparent text-[#f7f1e7] hover:bg-[#33261b]">
                    <a href={SITE_META.maps.googleMaps} target="_blank" rel="noreferrer">
                      <MapPin data-icon="inline-start" />
                      {COPY.ctas.googleMaps[lang]}
                    </a>
                  </Button>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 rounded-2xl border border-[#cbb89b] bg-[#fbf7f0] p-5 text-start">
                <a
                  href={SITE_META.phoneHref}
                  className="btn-detent flex min-h-[48px] items-center gap-3 rounded-xl px-3 hover:bg-[#eae0cf] font-semibold"
                >
                  <Phone className="size-5 text-[#4a5e3b]" />
                  <span dir="ltr" className="tabular-nums">{SITE_META.phoneDisplay}</span>
                </a>
                <a
                  href={SITE_META.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-detent flex min-h-[48px] items-center gap-3 rounded-xl px-3 hover:bg-[#eae0cf] font-semibold"
                >
                  <MessageCircle className="size-5 text-[#2f5e3a]" />
                  <span>{COPY.ctas.whatsapp[lang]} · <span dir="ltr">{SITE_META.phoneDisplay}</span></span>
                </a>
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="btn-detent flex min-h-[48px] items-center gap-3 rounded-xl px-3 hover:bg-[#eae0cf] font-semibold"
                >
                  <Mail className="size-5 text-[#8b5a2b]" />
                  <span dir="ltr">{SITE_META.email}</span>
                </a>
                <p className="px-3 pt-1 text-xs text-[#5c4e41]">
                  Facebook · Instagram · TikTok: <strong dir="ltr">{SITE_META.socials.handle}</strong>
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7 rounded-2xl border border-[#cbb89b] bg-[#fbf7f0] p-6 sm:p-8 shadow-[0_18px_38px_-22px_rgba(26,21,17,0.45)]">
              {sent ? (
                <div className="flex flex-col items-start gap-4 py-6">
                  <h3 className="font-display text-2xl font-extrabold text-[#3c4d30]">
                    {lang === 'he' ? 'ההודעה שלכם מוכנה!' : 'Your message is ready!'}
                  </h3>
                  <p className="text-[#4b3f34] leading-relaxed">
                    {lang === 'he'
                      ? `לחצו למטה לשליחת הפנייה ישירות אל ${SITE_META.email}.`
                      : `Click below to email your inquiry directly to ${SITE_META.email}.`}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button asChild className="btn-detent min-h-[48px] bg-[#4a5e3b] text-[#f7f1e7]">
                      <a
                        href={`mailto:${SITE_META.email}?subject=${encodeURIComponent(`GO.Land Contact — ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nPreferred Date: ${prefDate}\n\n${plan}`)}`}
                      >
                        <Mail data-icon="inline-start" />
                        {lang === 'he' ? 'פתיחה במייל' : 'Send Email'}
                      </a>
                    </Button>
                    <Button type="button" variant="outline" onClick={() => setSent(false)} className="min-h-[48px]">
                      {lang === 'he' ? 'טופס חדש' : 'Send another'}
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContact} className="flex flex-col gap-4 text-start">
                  <h3 className="font-display text-2xl font-extrabold text-[#221b15]">
                    {lang === 'he' ? 'דברו איתנו' : 'Write to us'}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="ct-name">{lang === 'he' ? 'שם' : 'Name'}</Label>
                      <Input id="ct-name" required value={name} onChange={(e) => setName(e.target.value)} className="min-h-[48px] bg-white border-[#d2c0a5]" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="ct-phone">{lang === 'he' ? 'טלפון' : 'Phone'}</Label>
                      <Input id="ct-phone" required type="tel" dir="ltr" value={phone} onChange={(e) => setPhone(e.target.value)} className="min-h-[48px] bg-white border-[#d2c0a5]" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="ct-email">{lang === 'he' ? 'אימייל' : 'Email'}</Label>
                      <Input id="ct-email" type="email" dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} className="min-h-[48px] bg-white border-[#d2c0a5]" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="ct-date">{lang === 'he' ? 'תאריך מועדף' : 'Preferred date'}</Label>
                      <Input id="ct-date" type="date" value={prefDate} onChange={(e) => setPrefDate(e.target.value)} className="min-h-[48px] bg-white border-[#d2c0a5]" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="ct-plan">{lang === 'he' ? 'מה אתם מתכננים?' : "What you're planning"}</Label>
                    <Textarea id="ct-plan" rows={4} value={plan} onChange={(e) => setPlan(e.target.value)} className="bg-white border-[#d2c0a5]" />
                  </div>
                  <Button type="submit" className="btn-detent min-h-[50px] bg-[#4a5e3b] text-[#f7f1e7] font-bold hover:bg-[#3c4d30] cursor-pointer">
                    {lang === 'he' ? 'שליחה ל-alan@go-land.co.il' : 'Send to alan@go-land.co.il'}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 11. FOOTER (Includes Newsletter & Birthday Club + Secondary Menu + Accessibility Statement link!) */}
      <footer className="bg-[#1a1511] text-[#f7f1e7] px-4 pt-16 pb-28 md:pb-24 sm:px-6 lg:px-8 border-t border-[#8b5a2b]/40">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 text-start flex flex-col gap-3">
              <p dir="ltr" className="font-display text-4xl font-black text-[#f7f1e7]">
                GO.<span className="text-[#f3c167]">Land</span>
              </p>
              <p className="font-script text-3xl text-[#f3c167]">{SITE_META.tagline[lang]}</p>
              <p className="text-sm text-[#d2c0a5] leading-relaxed max-w-sm">
                {SITE_META.address[lang]} · <span dir="ltr">{SITE_META.phoneDisplay}</span> ·{' '}
                <span dir="ltr">{SITE_META.email}</span>
              </p>
              <p className="text-xs text-[#b5a48e]">{COPY.shabbatNote[lang]}</p>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-4 text-start">
              <h3 className="font-display text-lg font-bold text-[#f3c167]">
                {OPENING_BANNER.headline[lang]} {OPENING_BANNER.description[lang]}
              </h3>
              <NewsletterBirthdayForm lang={lang} variant="footer" idPrefix="footer-club" />
            </div>
          </div>

          <Separator className="bg-[#8b5a2b]/30 my-10" />

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
              {NAV_ITEMS.secondary.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => (item.id === 'accessibility' ? onOpenAccessibility() : onScrollTo(item.id))}
                  className="btn-detent min-h-[40px] text-sm font-medium text-[#ede2d0] hover:text-[#f3c167] cursor-pointer inline-flex items-center gap-1.5"
                >
                  {item.id === 'accessibility' && <ShieldCheck className="size-4 text-[#a3b88d]" />}
                  {item.label[lang]}
                </button>
              ))}
            </nav>

            <p className="text-xs text-[#b5a48e]">
              © {new Date().getFullYear()} <span dir="ltr">GO.Land</span> · {SITE_META.accessibilityCoordinatorPlaceholder}
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
