import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { CheckCircle2, Mail, PartyPopper, ShieldCheck } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { BIRTH_MONTHS, COPY, SITE_META, type Lang } from '@/data/siteConfig'

interface InquirySheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  lang: Lang
  defaultType?: string
}

export function InquirySheet({ open, onOpenChange, lang, defaultType = 'Birthday Party' }: InquirySheetProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [partyType, setPartyType] = useState(defaultType)
  const [date, setDate] = useState('')
  const [childrenCount, setChildrenCount] = useState('20')
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) {
      toast.error(lang === 'he' ? 'אנא מלאו שם ומספר טלפון.' : 'Please enter your name and phone number.')
      return
    }
    setSubmitted(true)
    toast.success(
      lang === 'he'
        ? `הפנייה הוכנה עבור ${SITE_META.email}`
        : `Date check ready to send to ${SITE_META.email}`,
    )
  }

  const mailtoUrl = `mailto:${SITE_META.email}?subject=${encodeURIComponent(
    `GO.Land Inquiry — ${partyType} (${date || 'Flexible'})`,
  )}&body=${encodeURIComponent(
    `Name: ${name}\nPhone: ${phone}\nType: ${partyType}\nPreferred date: ${date}\nGuests / Children: ${childrenCount}\nNotes: ${notes}`,
  )}`

  const reset = () => {
    setSubmitted(false)
    setName('')
    setPhone('')
    setDate('')
    setNotes('')
    onOpenChange(false)
  }

  return (
    <Sheet open={open} onOpenChange={(o) => { if (!o) setSubmitted(false); onOpenChange(o) }}>
      <SheetContent
        side={lang === 'he' ? 'left' : 'right'}
        className="w-[94vw] max-w-lg bg-[#fbf7f0] border-[#d2c0a5] text-[#221b15] overflow-y-auto p-6"
      >
        <SheetHeader className="text-start">
          <SheetTitle className="font-display text-2xl font-extrabold text-[#221b15]">
            {COPY.ctas.checkDate[lang]}
          </SheetTitle>
          <SheetDescription className="text-[#5c4e41]">
            {lang === 'he'
              ? `כל פנייה נשלחת ישירות אל ${SITE_META.email}. אפשר גם לכתוב לנו בוואטסאפ.`
              : `Every inquiry routes directly to ${SITE_META.email}. You can also message us on WhatsApp.`}
          </SheetDescription>
        </SheetHeader>

        {submitted ? (
          <div className="mt-8 flex flex-col items-start gap-4 rounded-2xl border border-[#647c50]/40 bg-[#eef2e8] p-6">
            <CheckCircle2 className="size-10 text-[#4a5e3b]" />
            <h3 className="font-display text-xl font-bold text-[#221b15]">
              {lang === 'he' ? 'הבקשה מוכנה לשליחה!' : 'Your inquiry is ready!'}
            </h3>
            <p className="text-sm text-[#41382f] leading-relaxed">
              {lang === 'he'
                ? `תודה ${name}! פרטי הבקשה עבור ${partyType} (${date || 'תאריך גמיש'}) מוכנים לשליחה ל-${SITE_META.email}.`
                : `Thanks, ${name}! Your request for ${partyType} (${date || 'flexible date'}) is ready to email to ${SITE_META.email}.`}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <Button asChild className="btn-detent min-h-[48px] bg-[#4a5e3b] text-[#f7f1e7] hover:bg-[#3c4d30]">
                <a href={mailtoUrl}>
                  <Mail data-icon="inline-start" />
                  {lang === 'he' ? 'שליחה במייל' : 'Send via Email'}
                </a>
              </Button>
              <Button asChild variant="outline" className="btn-detent min-h-[48px] border-[#8b5a2b]/45">
                <a
                  href={`https://wa.me/${SITE_META.whatsappNumber}?text=${encodeURIComponent(
                    `Hi GO.Land! I'm ${name} (${phone}) — checking availability for ${partyType} on ${date || 'a flexible date'} for ${childrenCount} guests.`,
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {COPY.ctas.whatsapp[lang]}
                </a>
              </Button>
              <Button type="button" variant="ghost" onClick={reset} className="min-h-[48px]">
                {lang === 'he' ? 'סגירה' : 'Close'}
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="inq-name">{lang === 'he' ? 'שם מלא' : 'Name'}</Label>
              <Input
                id="inq-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === 'he' ? 'השם שלכם' : 'Your name'}
                className="min-h-[48px] bg-white border-[#d2c0a5]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="inq-phone">{lang === 'he' ? 'טלפון / וואטסאפ' : 'Phone'}</Label>
              <Input
                id="inq-phone"
                required
                type="tel"
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+972-50-000-0000"
                className="min-h-[48px] bg-white border-[#d2c0a5]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="inq-type">{lang === 'he' ? 'סוג המסיבה / אירוע' : 'Type of party or event'}</Label>
              <Select value={partyType} onValueChange={setPartyType}>
                <SelectTrigger id="inq-type" className="min-h-[48px] w-full bg-white border-[#d2c0a5]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="Birthday Party">{lang === 'he' ? 'יום הולדת (₪2,000)' : 'Birthday Party (₪2,000)'}</SelectItem>
                    <SelectItem value="Bar Mitzvah Party">{lang === 'he' ? 'בר/בת מצווה (₪6,000)' : 'Bar Mitzvah Party (₪6,000)'}</SelectItem>
                    <SelectItem value="Corporate Event">{lang === 'he' ? 'אירוע חברה (₪1,300)' : 'Corporate Event (₪1,300)'}</SelectItem>
                    <SelectItem value="IDF Unit Outing">{lang === 'he' ? 'ערב יחידה / גיבוש (20–50)' : 'IDF Unit Outing (20–50)'}</SelectItem>
                    <SelectItem value="VR / Laser Tag Session">{lang === 'he' ? 'סשן VR / לייזר טאג' : 'VR / Laser Tag Session'}</SelectItem>
                    <SelectItem value="School / Youth Group / Sponsor">{lang === 'he' ? 'בית ספר / תנועת נוער / חסות' : 'School / Youth Group / Sponsor'}</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="inq-date">{lang === 'he' ? 'תאריך מועדף' : 'Preferred date'}</Label>
                <Input
                  id="inq-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="min-h-[48px] bg-white border-[#d2c0a5]"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="inq-count">{lang === 'he' ? 'מספר ילדים / משתתפים' : 'Number of children / guests'}</Label>
                <Input
                  id="inq-count"
                  type="number"
                  min={1}
                  max={250}
                  value={childrenCount}
                  onChange={(e) => setChildrenCount(e.target.value)}
                  className="min-h-[48px] bg-white border-[#d2c0a5] tabular-nums"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="inq-notes">{lang === 'he' ? 'הערות נוספות (לא חובה)' : 'Notes (optional)'}</Label>
              <Textarea
                id="inq-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={lang === 'he' ? 'תוספת לייזר טאג, VR, כמות אוכל...' : 'Laser tag add-on, VR session, extra guests...'}
                className="bg-white border-[#d2c0a5]"
              />
            </div>

            <Button
              type="submit"
              className="btn-detent mt-2 min-h-[50px] w-full bg-[#4a5e3b] text-[#f7f1e7] font-bold hover:bg-[#3c4d30] cursor-pointer"
            >
              {COPY.ctas.checkDate[lang]}
            </Button>
          </form>
        )}
      </SheetContent>
    </Sheet>
  )
}

interface NewsletterFormProps {
  lang: Lang
  variant?: 'card' | 'footer'
  idPrefix: string
}

export function NewsletterBirthdayForm({ lang, variant = 'card', idPrefix }: NewsletterFormProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [birthdayClub, setBirthdayClub] = useState(false)
  const [birthMonth, setBirthMonth] = useState('January')
  const [done, setDone] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) {
      toast.error(lang === 'he' ? 'אנא מלאו שם ואימייל.' : 'Please enter your name and email.')
      return
    }
    setDone(true)
    toast.success(
      lang === 'he'
        ? 'נרשמתם לרשימת העדכונים של GO.Land!'
        : "You're on the GO.Land list!",
    )
  }

  const isDark = variant === 'footer'

  if (done) {
    return (
      <div
        className={cn(
          'rounded-2xl p-5 flex items-start gap-3',
          isDark
            ? 'bg-[#2b3624]/80 border border-[#647c50]/50 text-[#f7f1e7]'
            : 'bg-[#eef2e8] border border-[#4a5e3b]/35 text-[#221b15]',
        )}
      >
        <PartyPopper className={cn('size-6 shrink-0 mt-0.5', isDark ? 'text-[#f3c167]' : 'text-[#4a5e3b]')} />
        <div className="text-sm leading-relaxed">
          <p className="font-bold">
            {lang === 'he' ? 'איזה כיף שהצטרפתם!' : "Welcome to the neighbor list!"}
          </p>
          <p className="opacity-85 mt-1">
            {lang === 'he'
              ? `פרטיכם נשמרו לשליחה אל ${SITE_META.email}${birthdayClub ? ` כולל מועדון יום הולדת (${birthMonth}).` : '.'}`
              : `Prepared for ${SITE_META.email}${birthdayClub ? ` including the Birthday Club (${birthMonth}).` : '.'}`}
          </p>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Input
          id={`${idPrefix}-name`}
          required
          aria-label={lang === 'he' ? 'שם' : 'Name'}
          placeholder={lang === 'he' ? 'שם' : 'Name'}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={cn(
            'min-h-[48px]',
            isDark ? 'bg-[#261f19] border-[#8b5a2b]/45 text-[#f7f1e7] placeholder:text-[#bfb09d]' : 'bg-white border-[#d2c0a5]',
          )}
        />
        <Input
          id={`${idPrefix}-email`}
          required
          type="email"
          dir="ltr"
          aria-label={lang === 'he' ? 'אימייל' : 'Email'}
          placeholder={lang === 'he' ? 'name@example.com' : 'Email'}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={cn(
            'min-h-[48px]',
            isDark ? 'bg-[#261f19] border-[#8b5a2b]/45 text-[#f7f1e7] placeholder:text-[#bfb09d]' : 'bg-white border-[#d2c0a5]',
          )}
        />
        <Input
          id={`${idPrefix}-phone`}
          type="tel"
          dir="ltr"
          aria-label={lang === 'he' ? 'טלפון' : 'Phone'}
          placeholder={lang === 'he' ? 'טלפון' : 'Phone'}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className={cn(
            'min-h-[48px]',
            isDark ? 'bg-[#261f19] border-[#8b5a2b]/45 text-[#f7f1e7] placeholder:text-[#bfb09d]' : 'bg-white border-[#d2c0a5]',
          )}
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2.5 min-h-[44px]">
            <Checkbox
              id={`${idPrefix}-bday`}
              checked={birthdayClub}
              onCheckedChange={(c) => setBirthdayClub(c === true)}
              className={isDark ? 'border-[#f3c167]/60 data-[state=checked]:bg-[#d98a2b] data-[state=checked]:text-[#1a1511]' : ''}
            />
            <Label htmlFor={`${idPrefix}-bday`} className={cn('text-sm cursor-pointer', isDark ? 'text-[#ede2d0]' : 'text-[#221b15]')}>
              {lang === 'he' ? 'הצטרפות למועדון ימי ההולדת' : 'Join the Birthday Club'}
            </Label>
          </div>

          {birthdayClub && (
            <Select value={birthMonth} onValueChange={setBirthMonth}>
              <SelectTrigger
                aria-label={lang === 'he' ? 'חודש יום ההולדת של הילד/ה' : "Child's birthday month"}
                className={cn(
                  'min-h-[44px] w-[170px]',
                  isDark ? 'bg-[#261f19] border-[#8b5a2b]/45 text-[#f7f1e7]' : 'bg-white border-[#d2c0a5]',
                )}
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {BIRTH_MONTHS.map((m) => (
                    <SelectItem key={m.en} value={m.en}>
                      {m[lang]}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          )}
        </div>

        <Button
          type="submit"
          className={cn(
            'btn-detent min-h-[48px] px-7 font-bold cursor-pointer',
            isDark
              ? 'bg-[#d98a2b] text-[#1a1511] hover:bg-[#e8a346]'
              : 'bg-[#4a5e3b] text-[#f7f1e7] hover:bg-[#3c4d30]',
          )}
        >
          {lang === 'he' ? 'הצטרפו לרשימה' : 'Join the List'}
        </Button>
      </div>
    </form>
  )
}

export function AccessibilityDialog({
  open,
  onOpenChange,
  lang,
}: {
  open: boolean
  onOpenChange: (o: boolean) => void
  lang: Lang
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg bg-[#fbf7f0] border-[#d2c0a5] text-[#221b15]">
        <DialogHeader className="text-start">
          <DialogTitle className="flex items-center gap-2 font-display text-2xl font-bold">
            <ShieldCheck className="size-6 text-[#4a5e3b]" />
            <span>{COPY.accessibilityTitle[lang]}</span>
          </DialogTitle>
          <DialogDescription className="text-[#5c4e41]">
            <span dir="ltr">GO.Land</span> · {SITE_META.address[lang].replace(/^GO\.Land,\s*/, '')}
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3 text-sm leading-relaxed text-[#3a3027]">
          <p>
            {COPY.accessibilityBody[lang]}{' '}
            <strong className="font-mono text-[#a63228] bg-[#f7e7e4] px-1.5 py-0.5 rounded">
              {SITE_META.accessibilityCoordinatorPlaceholder}
            </strong>
            .
          </p>
          <p>
            {lang === 'he'
              ? `ניתן גם לפנות ישירות ל-${SITE_META.email} או לטלפון ${SITE_META.phoneDisplay}.`
              : `You may also email ${SITE_META.email} or call ${SITE_META.phoneDisplay}.`}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}
