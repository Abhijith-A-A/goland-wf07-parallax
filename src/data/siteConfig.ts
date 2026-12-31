/**
 * GO.Land — Easy-to-Update Site Configuration
 * ============================================
 * Edit prices, hours, opening banner, contact info, and menu items here
 * without touching any UI component files.
 *
 * Brand rule: "GO.Land" ALWAYS stays in Latin letters in both English and Hebrew.
 * Hebrew copy note: Idiomatic starter Hebrew provided for RTL launch — client may
 * swap final approved Hebrew phrasing directly inside the `he` fields below.
 *
 * VR content rule: Do NOT describe players playing in the same room or standing
 * beside one another. Focus strictly on shared virtual gameplay, missions & modes.
 * Do NOT claim GO.Land is the only VR arena in the Golan or Upper Galilee.
 */

export type Lang = 'he' | 'en'

export interface BilingualText {
  en: string
  he: string
}

export const SITE_META = {
  brandName: 'GO.Land', // NEVER translate or alter casing
  tagline: {
    en: 'Where Golanis Get Together',
    he: 'איפה הגולנים נפגשים',
  },
  phoneDisplay: '+972-58-497-6543',
  phoneHref: 'tel:+972584976543',
  whatsappNumber: '972584976543',
  whatsappHref: 'https://wa.me/972584976543',
  email: 'alan@go-land.co.il',
  address: {
    en: 'GO.Land, Delek Mall, Katzrin',
    he: 'GO.Land, מרכז דלק (Delek Mall), קצרין',
  },
  socials: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
    tiktok: 'https://tiktok.com/',
    handle: 'GO.Land',
  },
  maps: {
    waze: 'https://waze.com/ul?q=Delek%20Mall%20Katzrin%20Israel&navigate=yes',
    googleMaps: 'https://www.google.com/maps/search/?api=1&query=Delek+Mall+Katzrin+Israel',
    embedQuery: 'Delek Mall, Katzrin, Israel',
  },
  bookingPlaceholderUrl: 'https://wa.me/972584976543?text=Hi%20GO.Land%2C%20I%27d%20like%20to%20book%20a%20session%20or%20party%20(Wix%20Bookings%20link%20ready).',
  accessibilityCoordinatorPlaceholder: '[ACCESSIBILITY COORDINATOR CONTACT]',
  defaultLang: 'en' as Lang, // Switchable cleanly via header; client can flip to 'he' as primary once Hebrew copy is finalized
}

export const OPENING_BANNER = {
  enabled: true,
  headline: {
    en: 'Opening Summer, 2028.',
    he: 'פותחים בקיץ 2028.',
  },
  description: {
    en: 'Join our list for opening news and offers.',
    he: 'הצטרפו לרשימה שלנו לעדכוני פתיחה והטבות ראשונות.',
  },
}

export const QUICK_PRICES = [
  {
    id: 'bowling-game',
    activity: {
      en: 'Bowling, per game per person',
      he: 'באולינג, למשחק לאדם',
    },
    details: {
      en: 'Shoes included — ₪40 peak / ₪35 off-peak',
      he: 'כולל נעליים — ₪40 שיא / ₪35 שפל',
    },
    price: '₪40 / ₪35',
  },
  {
    id: 'vr-one',
    activity: {
      en: 'VR Arena, one 15-minute game',
      he: 'זירת VR, משחק אחד של 15 דקות',
    },
    details: {
      en: 'Up to 6 players — ₪45 per person',
      he: 'עד 6 שחקנים — ₪45 לאדם',
    },
    price: '₪45',
  },
  {
    id: 'laser-one',
    activity: {
      en: 'Laser Tag, one 30-minute game',
      he: 'לייזר טאג, משחק אחד של 30 דקות',
    },
    details: {
      en: 'Up to 24 players — ₪45 per person',
      he: 'עד 24 שחקנים — ₪45 לאדם',
    },
    price: '₪45',
  },
  {
    id: 'laser-three',
    activity: {
      en: 'Laser Tag, 3 games',
      he: 'לייזר טאג, 3 משחקים',
    },
    details: {
      en: '₪110 per person',
      he: '₪110 לאדם',
    },
    price: '₪110',
  },
]

export const FULL_PRICES = [
  {
    activity: {
      en: 'Bowling, per game per person (shoes included)',
      he: 'באולינג, למשחק לאדם (כולל נעליים)',
    },
    price: {
      en: '₪40 peak / ₪35 off-peak',
      he: '₪40 שיא / ₪35 שפל',
    },
  },
  {
    activity: {
      en: '3-Hour Power Play! (Sun–Thu 1:00–4:00 PM)',
      he: '3 שעות ללא הגבלה! (א׳–ה׳ 13:00–16:00)',
    },
    price: {
      en: '₪80 per person',
      he: '₪80 לאדם',
    },
  },
  {
    activity: {
      en: 'VR Arena, one 15-minute game',
      he: 'זירת VR, משחק אחד של 15 דקות',
    },
    price: {
      en: '₪45 per person',
      he: '₪45 לאדם',
    },
  },
  {
    activity: {
      en: 'VR Arena, 3 games',
      he: 'זירת VR, 3 משחקים',
    },
    price: {
      en: '₪110 per person',
      he: '₪110 לאדם',
    },
  },
  {
    activity: {
      en: 'Laser Tag, one 30-minute game',
      he: 'לייזר טאג, משחק אחד של 30 דקות',
    },
    price: {
      en: '₪45 per person',
      he: '₪45 לאדם',
    },
  },
  {
    activity: {
      en: 'Laser Tag, 3 games',
      he: 'לייזר טאג, 3 משחקים',
    },
    price: {
      en: '₪110 per person',
      he: '₪110 לאדם',
    },
  },
]

export const HOURS_TABLE = [
  {
    day: { en: 'Sunday to Wednesday', he: 'ראשון עד רביעי' },
    hours: { en: '1:00 PM to 11:00 PM', he: '13:00 עד 23:00' },
  },
  {
    day: { en: 'Thursday', he: 'חמישי' },
    hours: { en: '1:00 PM to 1:00 AM', he: '13:00 עד 01:00' },
  },
  {
    day: { en: 'Friday', he: 'שישי' },
    hours: {
      en: 'Summer: 10:00 AM to 2:00 PM | Winter: closed',
      he: 'קיץ: 10:00 עד 14:00 | חורף: סגור',
    },
  },
  {
    day: { en: 'Saturday', he: 'שבת' },
    hours: {
      en: 'Summer: closed | Winter: from 2 hours after sunset to 1:00 AM',
      he: 'קיץ: סגור | חורף: שעתיים אחרי השקיעה עד 01:00',
    },
  },
]

export const MENU_MAINS = [
  {
    item: { en: 'Hot dog with fries or onion rings', he: 'נקניקייה עם צ׳יפס או טבעות בצל' },
    price: '₪35',
  },
  {
    item: { en: 'Hamburger, 200g', he: 'המבורגר 200 גרם' },
    price: '₪55',
  },
  {
    item: { en: 'Hamburger with fries or onion rings', he: 'המבורגר עם צ׳יפס או טבעות בצל' },
    price: '₪60',
  },
  {
    item: { en: 'Shnitzelonim with fries or onion rings', he: 'שניצלונים עם צ׳יפס או טבעות בצל' },
    price: '₪45',
  },
]

export const MENU_SIDES = [
  {
    item: { en: 'French fries or onion rings', he: 'צ׳יפס או טבעות בצל' },
    price: '₪15',
  },
  {
    item: { en: 'Popcorn', he: 'פופקורן' },
    price: '₪10',
  },
  {
    item: { en: 'Smoothies', he: 'שייקים' },
    price: '₪30',
  },
  {
    item: { en: 'Icees', he: 'ברד' },
    price: '₪10',
  },
  {
    item: { en: 'Soft drinks', he: 'שתייה קלה' },
    price: '₪7–15',
  },
  {
    item: { en: 'Beer and wine', he: 'בירה ויין' },
    price: '₪28–33',
  },
]

export const PARTY_PACKAGES = {
  birthday: {
    id: 'birthday' as const,
    basePrice: 2000,
    laserAddonPrice: 700,
    duration: { en: '2 hours', he: 'שעתיים' },
    capacity: { en: 'Up to 20 children', he: 'עד 20 ילדים' },
    title: { en: 'Birthday Party', he: 'יום הולדת' },
    includes: {
      en: '1 hour of bowling, one VR game per child, a hot dog and fries for each child, drinks and decorations.',
      he: 'שעת באולינג, משחק VR לכל ילד, נקניקייה וצ׳יפס לכל ילד, שתייה וקישוטים.',
    },
    addonLabel: {
      en: 'Add a laser tag game for the group',
      he: 'הוספת משחק לייזר טאג לכל הקבוצה',
    },
  },
  barmitzvah: {
    id: 'barmitzvah' as const,
    basePrice: 6000,
    laserAddonPrice: 1750,
    duration: { en: '5 hours', he: '5 שעות' },
    capacity: { en: 'Up to 50 children', he: 'עד 50 ילדים' },
    title: { en: 'Bar Mitzvah Party', he: 'בר/בת מצווה' },
    includes: {
      en: '2 hours of bowling, one VR game per child, a hamburger and fries for each child, drinks and decorations.',
      he: 'שעתיים באולינג, משחק VR לכל ילד, המבורגר וצ׳יפס לכל ילד, שתייה וקישוטים.',
    },
    addonLabel: {
      en: 'Add a laser tag game for the group',
      he: 'הוספת משחק לייזר טאג לכל הקבוצה',
    },
  },
  corporate: {
    id: 'corporate' as const,
    basePrice: 1300,
    vrAddonPrice: 375,
    duration: { en: '2 hours', he: 'שעתיים' },
    capacity: { en: 'Up to 10 adults', he: 'עד 10 מבוגרים' },
    title: { en: 'Corporate Event', he: 'ערב חברה וצוות' },
    includes: {
      en: '1 hour of bowling, a laser tag game per person, a hamburger and two large sodas each.',
      he: 'שעת באולינג, משחק לייזר טאג לאדם, המבורגר ושתי כוסות שתייה גדולות לכל משתתף.',
    },
    addonLabel: {
      en: 'Add a VR game for the group',
      he: 'הוספת משחק VR לכל הקבוצה',
    },
  },
}

export const BOWLING_DEALS = [
  {
    id: 'power-play',
    title: { en: '3-Hour Power Play!', he: '3 שעות ללא הגבלה!' },
    price: '₪80',
    unit: { en: 'per person', he: 'לאדם' },
    schedule: { en: 'Sun–Thu, 1:00–4:00 PM', he: 'א׳–ה׳, 13:00–16:00' },
    body: {
      en: 'Unlimited bowling for retirees, parents with little ones, students and anyone who works from home. (Not available during summer or school holidays.)',
      he: 'באולינג ללא הגבלה לגמלאים, הורים עם קטנטנים, סטודנטים וכל מי שעובד מהבית. (לא פעיל בקיץ ובחופשות בית הספר.)',
    },
  },
  {
    id: 'league',
    title: { en: 'Bowling League', he: 'ליגת הבאולינג' },
    price: '₪500',
    unit: { en: 'a month', he: 'לחודש' },
    schedule: { en: 'Mon & Wed, 7:00–10:00 PM', he: 'ב׳ וד׳, 19:00–22:00' },
    body: {
      en: 'Unlimited league bowling on Monday and Wednesday evenings.',
      he: 'באולינג ליגה ללא הגבלה בימי שני ורביעי בערב.',
    },
  },
  {
    id: 'erev-shabbat',
    title: { en: 'Erev Shabbat Bowling!', he: 'באולינג ערב שבת!' },
    price: '₪250',
    unit: { en: 'family of four', he: 'למשפחה של 4' },
    schedule: { en: 'Summer Fridays', he: 'ימי שישי בקיץ' },
    body: {
      en: 'One game of bowling, two hamburgers and two hot dogs for a family of four.',
      he: 'משחק באולינג אחד, שני המבורגרים ושתי נקניקיות למשפחה של ארבעה.',
    },
  },
  {
    id: 'punch-card',
    title: { en: 'Punch Card', he: 'כרטיסייה' },
    price: '10 + 1',
    unit: { en: '11th game free', he: 'המשחק ה-11 חינם' },
    schedule: { en: 'Every day we are open', he: 'בכל ימי הפעילות' },
    body: {
      en: 'Bowl 10 games, the 11th is free.',
      he: 'משחקים 10 משחקים, ה-11 על חשבון הבית.',
    },
  },
]

export const LASER_GAME_MODES = [
  { en: 'Solo elimination', he: 'הדחה אישית' },
  { en: 'Teams', he: 'קבוצות' },
  { en: 'Capture the flag', he: 'תפוס את הדגל' },
  { en: 'Zombies', he: 'זומבים' },
  { en: 'Vampires', he: 'ערפדים' },
  { en: 'Commanders', he: 'מפקדים' },
]

export const BIRTH_MONTHS = [
  { en: 'January', he: 'ינואר' },
  { en: 'February', he: 'פברואר' },
  { en: 'March', he: 'מרץ' },
  { en: 'April', he: 'אפריל' },
  { en: 'May', he: 'מאי' },
  { en: 'June', he: 'יוני' },
  { en: 'July', he: 'יולי' },
  { en: 'August', he: 'אוגוסט' },
  { en: 'September', he: 'ספטמבר' },
  { en: 'October', he: 'אוקטובר' },
  { en: 'November', he: 'נובמבר' },
  { en: 'December', he: 'דצמבר' },
]

export const NAV_ITEMS = {
  main: [
    { id: 'home', label: { en: 'Home', he: 'בית' } },
    { id: 'bowling', label: { en: 'Bowling', he: 'באולינג' } },
    { id: 'vr-arena', label: { en: 'VR Arena', he: 'זירת VR' } },
    { id: 'laser-tag', label: { en: 'Laser Tag', he: 'לייזר טאג' } },
    { id: 'parties', label: { en: 'Parties', he: 'ימי הולדת ובר מצווה' } },
    { id: 'groups', label: { en: 'Groups & Events', he: 'קבוצות ואירועים' } },
    { id: 'food', label: { en: 'Food & Bar', he: 'אוכל ובר' } },
    { id: 'prices', label: { en: 'Prices & Hours', he: 'מחירים ושעות' } },
    { id: 'contact', label: { en: 'Contact', he: 'צור קשר' } },
  ],
  secondary: [
    { id: 'about', label: { en: 'About Us', he: 'אודותינו' } },
    { id: 'soldiers', label: { en: 'Soldiers & IDF', he: 'חיילים וצה״ל' } },
    { id: 'camps', label: { en: 'Camps', he: 'קייטנות' } },
    { id: 'accessibility', label: { en: 'Accessibility', he: 'נגישות' } },
  ],
}

export const COPY = {
  heroTitle: 'GO.Land',
  heroLead: {
    en: 'The Golan finally has a place to gather. Ten bowling lanes, a multiplayer VR arena, a laser tag arena and a Glatt kosher meat kitchen and bar, all under one roof in Katzrin.',
    he: 'לגולן יש סוף סוף בית למפגש. עשרה מסלולי באולינג, זירת VR מרובת משתתפים, זירת לייזר טאג ומטבח בשרי גלאט כשר עם בר — הכול תחת קורת גג אחת בקצרין.',
  },
  heroSub: {
    en: "Bring the kids on a weekday afternoon. Meet your friends on a Saturday night. Celebrate a birthday or a bar mitzvah without driving to Tiberias. Bring your team, your class or your unit. Whoever you're with, there's something here for every one of them.",
    he: 'בואו עם הילדים אחר הצהריים באמצע השבוע. תיפגשו עם החברים במוצ״ש. חגגו יום הולדת או בר מצווה בלי לנסוע לטבריה. תביאו את הצוות, הכיתה או היחידה. עם מי שלא תגיעו — יש כאן משהו לכל אחד.',
  },
  pillarsIntro: {
    en: 'Pick a lane. All of them are inside the same warm building, with the same great food.',
    he: 'בחרו מסלול. כולם נמצאים באותו בית חם, עם אותו אוכל נהדר.',
  },
  pillars: [
    {
      id: 'bowling',
      title: { en: 'Bowling', he: 'באולינג' },
      line: {
        en: 'Ten lanes. Every age. Shoes included.',
        he: 'עשרה מסלולים. לכל גיל. כולל נעליים.',
      },
      photo: './photos/bowling-lanes-lodge.webp',
      depth: './photos/bowling-lanes-lodge-depth.png',
      accent: 'amber' as const,
      meta: { en: '₪40 peak / ₪35 off-peak', he: '₪40 שיא / ₪35 שפל' },
    },
    {
      id: 'vr-arena',
      title: { en: 'VR Arena', he: 'זירת VR' },
      line: {
        en: 'A shared virtual-reality game you play with your friends.',
        he: 'משחק מציאות מדומה משותף שאתם משחקים עם החברים.',
      },
      photo: './photos/vr-arena-lodge.webp',
      depth: './photos/vr-arena-lodge-depth.png',
      accent: 'vr' as const,
      meta: { en: '15 min · Up to 6 players · ₪45', he: '15 דק׳ · עד 6 שחקנים · ₪45' },
    },
    {
      id: 'laser-tag',
      title: { en: 'Laser Tag', he: 'לייזר טאג' },
      line: {
        en: 'Suit up. Team up. Light it up.',
        he: 'לובשים ציוד. מצטרפים לצוות. נכנסים למשחק.',
      },
      photo: './photos/laser-tag-western.webp',
      depth: './photos/laser-tag-western-depth.png',
      accent: 'laser' as const,
      meta: { en: '30 min · Up to 24 players · ₪45', he: '30 דק׳ · עד 24 שחקנים · ₪45' },
    },
    {
      id: 'food',
      title: { en: 'Food & Bar', he: 'אוכל ובר' },
      line: {
        en: 'Glatt kosher meat kitchen and bar delivered right to your lane.',
        he: 'מטבח בשרי גלאט כשר ובר שמגיעים ישירות למסלול.',
      },
      photo: './layers/obj-burger-fries.webp',
      depth: './layers/obj-radial-depth.png',
      accent: 'olive' as const,
      meta: { en: 'Moatza Datit Golan', he: 'מועצה דתית גולן' },
    },
  ],
  noSurprisesTitle: {
    en: 'No surprises at the door',
    he: 'בלי הפתעות בדלת',
  },
  noSurprisesLead: {
    en: 'Everything you can book on the day, with shoes, scoring and service included.',
    he: 'כל מה שאפשר להזמין באותו יום, כולל נעליים, ניקוד ושירות.',
  },
  bowlingTitle: { en: 'Ten lanes. Every age. Shoes included.', he: 'עשרה מסלולים. לכל גיל. כולל נעליים.' },
  bowlingBody: {
    en: 'Our ten modern lanes have electronic scoring, comfortable lane seating and balls for every age and skill level, from first-timers to league regulars. Shoe rental is included in every price, and food and drinks come straight to your lane.',
    he: 'עשרת המסלולים המודרניים שלנו כוללים ניקוד אלקטרוני, ישיבה נוחה וכדורים לכל גיל ורמה — מהפעם הראשונה ועד שחקני ליגה קבועים. השכרת נעליים כלולה בכל מחיר, והאוכל והשתייה מגיעים ישירות למסלול.',
  },
  vrTitle: { en: 'Step inside the game, together.', he: 'נכנסים אל המשחק, ביחד.' },
  vrBody: {
    en: "Our 6-player VR arena brings you and your friends into immersive virtual worlds for cooperative missions, head-to-head battles and team adventures. It's as social as bowling and as cinematic as a blockbuster.",
    he: 'זירת ה-VR שלנו ל-6 שחקנים לוקחת אתכם ואת החברים לעולמות וירטואליים סוחפים: משימות שיתופיות, קרבות ראש בראש והרפתקאות צוות. חברתי כמו באולינג וקולנועי כמו שובר קופות.',
  },
  vrSpecs: {
    en: 'Games are 15 minutes. Up to 6 players at a time. Minimum age: 8. Maximum age: 99.',
    he: 'אורך משחק: 15 דקות. עד 6 שחקנים במקביל. גיל מינימלי: 8. גיל מקסימלי: 99.',
  },
  laserTitle: { en: 'Suit up. Team up. Light it up.', he: 'מתלבשים. מתחברים. מתחילים לשחק.' },
  laserBody: {
    en: "Our themed laser tag arena has professional vests, phasers and electronic scoring. It's the best birthday activity there is for ages 8 to 14, a favorite with teens and young adults, and a team-builder for offices and IDF units. No more driving an hour to play.",
    he: 'זירת הלייזר טאג המעוצבת שלנו מצוידת באפודים מקצועיים, פייזרים וניקוד אלקטרוני. זו פעילות יום ההולדת האהובה ביותר לגילאי 8 עד 14, להיט אצל נוער וצעירים, ופעילות גיבוש מעולה למשרדים וליחידות צה״ל. בלי לנסוע שעה כדי לשחק.',
  },
  laserSub: {
    en: 'Two levels, real cover, many ways to play.',
    he: 'שני מפלסים, מחסות אמיתיים והמון דרכים לשחק.',
  },
  laserModesLead: {
    en: 'Over 17 game modes including solo elimination, teams, capture the flag, zombies, vampires, commanders, and many more!',
    he: 'מעל 17 מצבי משחק כולל הדחה אישית, קבוצות, תפוס את הדגל, זומבים, ערפדים, מפקדים ועוד הרבה!',
  },
  laserSpecs: {
    en: 'Games are 30 minutes, for up to 24 players. Minimum age: 6. Maximum age: 99. Minimum height: 120 cm.',
    he: 'אורך משחק: 30 דקות, עד 24 שחקנים. גיל מינימלי: 6. גיל מקסימלי: 99. גובה מינימלי: 120 ס״מ.',
  },
  partiesTitle: {
    en: "The party they'll talk about all year.",
    he: 'המסיבה שידברו עליה כל השנה.',
  },
  partiesLead: {
    en: 'We handle the bowling, the games, the food, the drinks and the decorations, in your own reserved party area. You bring the birthday cake, show up, and celebrate.',
    he: 'אנחנו דואגים לבאולינג, למשחקים, לאוכל, לשתייה ולקישוטים — במתחם מסיבות שמור משלכם. אתם מביאים את העוגה, מגיעים וחוגגים.',
  },
  partiesNote: {
    en: 'Extra children, more food, extra time and more VR or laser tag can all be added. Join the Birthday Club for a birthday-month greeting, an offer, and early access to the busiest party dates.',
    he: 'אפשר להוסיף ילדים נוספים, עוד אוכל, זמן נוסף ועוד משחקי VR או לייזר טאג. הצטרפו למועדון ימי ההולדת לברכה בחודש יום ההולדת, הטבה וגישה מוקדמת לתאריכים המבוקשים.',
  },
  groupsTitle: { en: 'Get your people talking.', he: 'תנו לחבר׳ה שלכם סיבה לדבר.' },
  groupsLead: {
    en: 'Bowling and laser tag are the easiest team-builders there are: everyone can play, and everyone ends up laughing.',
    he: 'באולינג ולייזר טאג הם הגיבוש הכי קל שיש: כולם יכולים לשחק, וכולם מסיימים עם חיוך גדול.',
  },
  groupsExtra: {
    en: "We also host schools, youth movements, end-of-year events and organizations of every kind. Tell us about your group and we'll build the afternoon around it.",
    he: 'אנחנו מארחים גם בתי ספר, תנועות נוער, מסיבות סיום וארגונים מכל סוג. ספרו לנו על הקבוצה שלכם ונבנה סביבה את אחר הצהריים.',
  },
  sponsors: {
    en: 'For local businesses: sponsor a Wine & Bowl or Beer & Bowl night or a monthly tournament, or advertise on our scoring screens, menu boards and lobby signs. Contact us for options.',
    he: 'לעסקים מקומיים: תנו חסות לערב יין ובאולינג, בירה ובאולינג או טורניר חודשי, או פרסמו על מסכי הניקוד, לוחות התפריט ושלטי הלובי שלנו. צרו קשר לפרטים.',
  },
  soldiersTitle: { en: 'Your evening off, sorted.', he: 'ערב החופש שלכם מסודר.' },
  soldiersBody: {
    en: 'Serving in the Golan? Come bowl, play laser tag or VR, and grab a burger with your friends. Soldiers get 30% off with valid IDF ID.',
    he: 'משרתים בגולן? בואו לשחק באולינג, לייזר טאג או VR ולאכול המבורגר עם החבר׳ה. חיילים מקבלים 30% הנחה בהצגת חוגר בתוקף.',
  },
  soldiersUnit: {
    en: 'Unit outings and gibushim: bring 20 to 50 soldiers for laser tag, bowling, VR and food.',
    he: 'ערבי יחידה וגיבושים: הביאו 20 עד 50 חיילים ללייזר טאג, באולינג, VR ואוכל.',
  },
  campsTitle: { en: 'Holiday mornings, handled.', he: 'בקרי חופש, מסודרים.' },
  campsBody: {
    en: 'Bowling and gaming camps, Sunday to Thursday, 9:00 AM to 12:00 PM, during summer vacation (7 weeks), Chanukah and the week before Pesach. Kids get bowling instruction, VR arena time and snacks, in groups by grade: 3–4, 5–6, 7–8 and 9–10 (minimum 5 children per group). ₪400 per child per week.',
    he: 'קייטנות באולינג וגיימינג, ראשון עד חמישי, 09:00 עד 12:00, בחופש הגדול (7 שבועות), בחנוכה ובשבוע שלפני פסח. הילדים נהנים מהדרכת באולינג, זמן בזירת VR ונשנושים, בקבוצות לפי שכבות: ג׳–ד׳, ה׳–ו׳, ז׳–ח׳ וט׳–י׳ (מינימום 5 ילדים בקבוצה). ₪400 לילד לשבוע.',
  },
  foodTitle: { en: 'Kosher food made for sharing.', he: 'אוכל כשר שנעים לחלוק.' },
  foodBody: {
    en: 'Our Glatt kosher meat kitchen (certified by Moatza Datit Golan) serves the food you actually want on a night out, in our dining area or delivered right to your lane. Adults can enjoy beer and wine at the bar.',
    he: 'המטבח הבשרי הגלאט כשר שלנו (בהשגחת מועצה דתית גולן) מגיש את האוכל שאתם באמת רוצים ביציאה — בפינת הישיבה או ישירות למסלול. המבוגרים יכולים ליהנות מבירה ויין בבר.',
  },
  foodFootnote: {
    en: 'The kitchen is Glatt kosher.',
    he: 'המטבח כשר גלאט.',
  },
  peakNote: {
    en: 'Peak hours: Sunday to Thursday from 4:00 PM to close, summer Friday mornings, and winter Saturday nights. Off-peak: Sunday to Thursday, 1:00 to 4:00 PM.',
    he: 'שעות שיא: ראשון עד חמישי מ-16:00 עד הסגירה, ימי שישי בבוקר בקיץ ומוצ״ש בחורף. שעות שפל: ראשון עד חמישי, 13:00 עד 16:00.',
  },
  shabbatNote: {
    en: 'We are closed on Shabbat and the chagim.',
    he: 'אנחנו סגורים בשבתות ובחגים.',
  },
  aboutTitle: { en: 'Built by neighbors, for neighbors.', he: 'נבנה על ידי שכנים, בשביל השכנים.' },
  aboutBody1: {
    en: 'GO.Land was founded by Alan and Chana Frazin, longtime Golan residents who wanted somewhere close to home where their own family, and yours, could get together. Every choice we make starts with one question: would we bring our own kids here?',
    he: 'GO.Land הוקם על ידי אלן וחנה פראזין, תושבי הגולן הוותיקים, שרצו מקום קרוב לבית שבו המשפחה שלהם ושלכם יוכלו להיפגש. כל החלטה שאנחנו מקבלים מתחילה בשאלה אחת: האם היינו מביאים לכאן את הילדים שלנו?',
  },
  aboutBody2: {
    en: 'We hire locally, buy locally, keep a Glatt kosher kitchen and Shabbat-observant hours, and give 10% of our positive cash flow to charity. We are building for the residents, not for transient tourism.',
    he: 'אנחנו מעסיקים מקומיים, קונים מקומי, שומרים על מטבח גלאט כשר ועל שעות שומרות שבת, ותורמים 10% מתזרים המזומנים החיובי לצדקה. אנחנו בונים בשביל התושבים, לא בשביל תיירות חולפת.',
  },
  accessibilityTitle: {
    en: 'Accessibility Statement',
    he: 'הצהרת נגישות',
  },
  accessibilityBody: {
    en: 'GO.Land is committed to making our venue in Delek Mall, Katzrin, and this website welcoming and accessible for every Golan resident and visitor. Full physical and digital accessibility specifications are being finalized ahead of our Summer, 2028 opening. For accessibility questions, requests, or assistance, please reach our coordinator directly at',
    he: 'GO.Land מחויב להפוך את המתחם שלנו ב-Delek Mall בקצרין ואת האתר הזה למזמינים ונגישים לכל תושב ואורח בגולן. מפרטי הנגישות הפיזית והדיגיטלית המלאים מתגבשים לקראת הפתיחה בקיץ 2028. לשאלות, בקשות או סיוע בנושא נגישות, אנא פנו ישירות לרכז הנגישות בכתובת',
  },
  ctas: {
    bookParty: { en: 'Book a Party', he: 'הזמינו מסיבה' },
    planEvent: { en: 'Plan an Event', he: 'תכננו אירוע' },
    seePrices: { en: 'See Prices & Hours', he: 'מחירים ושעות' },
    bookSession: { en: 'Book a session', he: 'הזמינו סשן' },
    addVrParty: { en: 'Add VR to a party', he: 'הוסיפו VR למסיבה' },
    bookGame: { en: 'Book a game', he: 'הזמינו משחק' },
    addLaserParty: { en: 'Add laser tag to a party', he: 'הוסיפו לייזר טאג למסיבה' },
    askTournaments: { en: 'Ask about tournaments and leagues', he: 'שאלו על טורנירים וליגות' },
    checkDate: { en: 'Check a Date', he: 'בדיקת תאריך' },
    whatsapp: { en: 'WhatsApp', he: 'וואטסאפ' },
    call: { en: 'Call', he: 'חייגו' },
    waze: { en: 'Open in Waze', he: 'פתחו ב-Waze' },
    googleMaps: { en: 'Google Maps', he: 'Google Maps' },
    tiltEnable: { en: 'Enable 3D Tilt', he: 'הפעילו הטיית 3D' },
    tiltActive: { en: '3D Tilt On', he: 'הטיית 3D פעילה' },
  },
}
