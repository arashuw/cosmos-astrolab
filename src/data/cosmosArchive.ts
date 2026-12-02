export type ActiveEventType =
  | 'none'
  | 'bigbang'
  | 'supernova'
  | 'blackhole'
  | 'pulsar'
  | 'quasar'
  | 'vacuum'
  | 'gravwaves'
  | 'bigbounce'
  | 'multiverse'
  | 'hawking';
export type WavelengthMode = 'optical' | 'infrared' | 'xray';
export type MeteorRarity = 'common' | 'rare' | 'legendary';
export type BodyCategory = 'solar' | 'moon' | 'exoplanet' | 'deep_space' | 'easter_egg';
export type ScientificAccuracyType = 'observational' | 'simulation' | 'conceptual';

export interface CelestialItem {
  id: string;
  category: BodyCategory;
  parentId?: string; // برای قمرهایی که به دور یک سیاره مادر می‌چرخند
  name: string;
  en: string;
  type: string;
  radius: number;
  distance: number;
  orbitalPeriodYears?: number; // دوره تناوب مداری به سال زمینی برای محاسبه دقیق ماشین زمان
  initialPhase?: number;
  position?: [number, number, number];
  speed: number;
  color: string;
  coreColor?: string;
  hasRings?: boolean;
  hasDysonSphere?: boolean;
  isWormhole?: boolean;
  isSpiralGalaxy?: boolean;
  habitableStatus?: string;
  physics: {
    diameterKm: number;
    massEarths: number;
    gravityG: number;
  };
  shortDesc: string;
  fullArticle: {
    overview: string;
    atmosphereAndStructure: string;
    explorationAndFacts: string[];
  };
  stats: {
    stat1Label: string; stat1Val: string;
    stat2Label: string; stat2Val: string;
    stat3Label: string; stat3Val: string;
    stat4Label: string; stat4Val: string;
  };
}

export interface TheoryEventInfo {
  id: ActiveEventType;
  title: string;
  shortTitle: string;
  en: string;
  tag: string;
  summary: string;
  historicalRecord: string;
  physicsBehind: string;
  nerdyFact: string;
}

export interface MeteorItem {
  id: string;
  name: string;
  en: string;
  rarity: MeteorRarity;
  rarityLabel: string;
  color: string;
  origin: string;
  speedInfo: string;
  history: string;
  scientificFact: string;
}

export interface TimeBookmark {
  year: number;
  label: string;
  description: string;
  focusBodyId?: string;
}

export const TIME_BOOKMARKS: TimeBookmark[] = [
  {
    year: 1910.38,
    label: '۱۹۱۰ • دنباله‌دار هالی',
    description: 'مه ۱۹۱۰: عبور تاریخی دنباله‌دار هالی از کنار زمین و درخشش خیره‌کننده در آسمان شب.',
    focusBodyId: 'earth'
  },
  {
    year: 1969.55,
    label: '۱۹۶۹ • آپولو ۱۱',
    description: 'ژوئیه ۱۹۶۹: نخستین فرود انسان بر سطح ماه در مأموریت آپولو ۱۱.',
    focusBodyId: 'earth'
  },
  {
    year: 1977.68,
    label: '۱۹۷۷ • هم‌ترازی وویجر',
    description: 'سپتامبر ۱۹۷۷: آرایش نادر ۱۷۵ ساله سیارات خارجی و پرتاب کاوشگرهای وویجر ۱ و ۲.',
    focusBodyId: 'voyager1'
  },
  {
    year: 1994.54,
    label: '۱۹۹۴ • برخورد به مشتری',
    description: 'ژوئیه ۱۹۹۴: برخورد قطعات دنباله‌دار شومیکر-لوی ۹ با جو سیاره مشتری.',
    focusBodyId: 'jupiter'
  },
  {
    year: 2004.5,
    label: '۲۰۰۴ • کاسینی در زحل',
    description: 'ژوئیه ۲۰۰۴: ورود کاوشگر کاسینی به مدار زحل و آغاز اکتشافات قمرهای تایتان و انسلادوس.',
    focusBodyId: 'saturn'
  },
  {
    year: 2012.6,
    label: '۲۰۱۲ • فرود کنجکاوی',
    description: 'اوت ۲۰۱۲: فرود موفق مریخ‌نورد کنجکاوی (Curiosity) در دهانه گیل مریخ.',
    focusBodyId: 'mars'
  },
  {
    year: 2020.97,
    label: '۲۰۲۰ • مقارنه بزرگ',
    description: 'دسامبر ۲۰۲۰: نزدیک‌ترین هم‌نشینی مشتری و زحل در آسمان زمین پس از حدود ۴۰۰ سال.',
    focusBodyId: 'saturn'
  },
  {
    year: 2026.9,
    label: '۲۰۲۶ • زمان حال',
    description: 'موقعیت کنونی سیارات و اقمار منظومه شمسی در سال ۲۰۲۶ میلادی.',
    focusBodyId: 'earth'
  },
  {
    year: 2029.28,
    label: '۲۰۲۹ • عبور آپوفیس',
    description: 'آوریل ۲۰۲۹: عبور سیارک آپوفیس از فاصله ۳۱ هزار کیلومتری زمین (نزدیک‌تر از ماهواره‌ها!).',
    focusBodyId: 'earth'
  },
  {
    year: 2034.5,
    label: '۲۰۳۴ • پرواز در تایتان',
    description: 'مأموریت بالگرد هسته‌ای دراگون‌فلای ناسا برای کاوش جو و سطح قمر تایتان.',
    focusBodyId: 'titan'
  },
  {
    year: 2061.57,
    label: '۲۰۶۱ • بازگشت هالی',
    description: 'ژوئیه ۲۰۶۱: بازگشت بزرگ دنباله‌دار هالی به درون منظومه شمسی.',
    focusBodyId: 'sun'
  },
  {
    year: 2100.0,
    label: '۲۱۰۰ • قرن بیست‌ودوم',
    description: 'چشم‌انداز موقعیت سیارات منظومه شمسی در آستانه سال ۲۱۰۰ میلادی.'
  }
];
export const COSMIC_THEORIES: TheoryEventInfo[] = [
  {
    id: 'bigbang',
    title: 'تئوری مهبانگ (Big Bang)',
    shortTitle: 'مهبانگ',
    en: 'ORIGIN // T = 10⁻⁴³ SECONDS',
    tag: 'مدل کیهان‌شناسی بنیادین',
    summary: 'آغاز فضا، زمان و ماده از یک تکینگی با چگالی و دمای بی‌نهایت در ۱۳.۸ میلیارد سال پیش.',
    historicalRecord: 'ادوین هابل در ۱۹۲۹ انبساط جهان را کشف کرد و پنزیاس و ویلسون در ۱۹۶۴ تابش زمینه کیهانی (CMB) را به عنوان پژواک حرارتی بیگ‌بنگ ثبت کردند.',
    physicsBehind: 'در دوره تورم کیهانی (Inflation)، ابعاد جهان در ۱۰ به توان منفی ۳۲ ثانیه بیش از ۱۰ به توان ۲۶ برابر منبسط شد و نوسانات کوانتومی بذر اولیه کهکشان‌ها را کاشتند.',
    nerdyFact: 'مهبانگ انفجاری «درون» فضا نبود؛ بلکه خودِ فضا-زمان در همه نقاط به صورت همزمان منبسط شد، بنابراین جهان مرکزی ندارد!'
  },
  {
    id: 'bigbounce',
    title: 'جهش بزرگ (Big Bounce)',
    shortTitle: 'جهش بزرگ',
    en: 'LOOP QUANTUM COSMOLOGY // CYCLIC',
    tag: 'گرانش کوانتومی حلقه‌ای',
    summary: 'نظریه‌ای که می‌گوید مهبانگ آغاز مطلق نبود، بلکه نتیجه رمبش یک جهان قبلی و جهش دوباره آن به بیرون است.',
    historicalRecord: 'فیزیکدانانی چون مارتین بوجووالد و آبهای آشتکار با استفاده از معادلات گرانش کوانتومی حلقه‌ای نشان دادند که هندسه فضا-زمان مانع از رسیدن چگالی به بی‌نهایت می‌شود.',
    physicsBehind: 'وقتی جهان قبلی در اثر گرانش منقبض می‌شود (Big Crunch) و به مقیاس پلانک می‌رسد، نیروی دافعه کوانتومی فضا-زمان باعث جهش (Bounce) و تولد کیهان جدید می‌شود.',
    nerdyFact: 'طبق مدل جهش بزرگ، ممکن است جهان ما هزارمین نسل از یک کیهان تپنده ابدی باشد!'
  },
  {
    id: 'multiverse',
    title: 'جهان‌های چندگانه (Multiverse)',
    shortTitle: 'چندجهانی',
    en: 'ETERNAL INFLATION // BUBBLE UNIVERSES',
    tag: 'فیزیک نظری و تورم ابدی',
    summary: 'فرضیه‌ای که طبق آن جهان قابل مشاهده ما تنها یکی از بی‌نهایت حباب کیهانی در یک اقیانوس کوانتومی در حال تورم است.',
    historicalRecord: 'آلن گوث، آندره لینده و هیو اورت در دهه‌های ۱۹۵۰ تا ۱۹۸۰ پایه‌های علمی جهان‌های موازی کوانتومی و جهان‌های حبابی را بنا نهادند.',
    physicsBehind: 'در تئوری تورم ابدی، بخش‌هایی از فضا به انبساط سریع خود ادامه می‌دهند در حالی که بخش‌های دیگر متوقف شده و به جهان‌های حبابی مجزا با ثابت‌های فیزیکی متفاوت تبدیل می‌شوند.',
    nerdyFact: 'در نظریه ریسمان، حدود ۱۰ به توان ۵۰۰ حالت مختلف برای شکل‌گیری قوانین فیزیک در جهان‌های حبابی وجود دارد!'
  },
  {
    id: 'gravwaves',
    title: 'امواج گرانشی (Gravitational Waves)',
    shortTitle: 'امواج گرانشی',
    en: 'LIGO // SPACETIME RIPPLES',
    tag: 'پدیده نسبیت عام اینشتین',
    summary: 'چین‌خوردگی‌هایی در بافت فضا-زمان که با سرعت نور منتشر می‌شوند و از برخورد سیاه‌چاله‌ها پدید می‌آیند.',
    historicalRecord: 'اینشتین در ۱۹۱۶ وجود آن‌ها را پیش‌بینی کرد و دقیقاً ۱۰۰ سال بعد، در سپتامبر ۲۰۱۵، رصدخانه LIGO نخستین موج حاصل از ادغام دو سیاه‌چاله را ثبت کرد.',
    physicsBehind: 'هنگامی که دو سیاه‌چاله پرجرم به دور هم می‌چرخند و ادغام می‌شوند، معادل چند برابر جرم خورشید در کسری از ثانیه مستقیماً به انرژی امواج گرانشی تبدیل می‌شود.',
    nerdyFact: 'هنگامی که موج گرانشی سال ۲۰۱۵ به زمین رسید، طول بازوهای ۴ کیلومتری آشکارساز LIGO را تنها به اندازه یک‌هزارم قطر یک پروتون تغییر داد!'
  },
  {
    id: 'hawking',
    title: 'تابش هاوکینگ (Hawking Radiation)',
    shortTitle: 'تابش هاوکینگ',
    en: 'QUANTUM BLACK HOLE EVAPORATION',
    tag: 'ترمودینامیک سیاه‌چاله‌ها',
    summary: 'پیش‌بینی نظری استیون هاوکینگ مبنی بر اینکه سیاه‌چاله‌ها ذرات کوانتومی تابش می‌کنند و طی زمان تبخیر می‌شوند.',
    historicalRecord: 'استیون هاوکینگ در سال ۱۹۷۴ با ترکیب نسبیت عام و مکانیک کوانتومی ثابت کرد که افق رویداد سیاه‌چاله دارای دمای حرارتی است.',
    physicsBehind: 'نوسانات خلأ کوانتومی در لبه افق رویداد جفت‌های ذره-پادذره ایجاد می‌کند؛ یک ذره به درون سیاه‌چاله سقوط کرده و دیگری با انرژی مثبت به فضا فرار می‌کند و از جرم سیاه‌چاله می‌کاهد.',
    nerdyFact: 'تبخیر یک سیاه‌چاله با جرم خورشید حدود ۱۰ به توان ۶۷ سال طول می‌کشد؛ اما سیاه‌چاله‌های میکروسکوپی در کسری از ثانیه با انفجار پرتو گاما ناپدید می‌شوند!'
  },
  {
    id: 'supernova',
    title: 'ابرنواختر تاریخی (SN 1054)',
    shortTitle: 'ابرنواختر',
    en: 'SUPERNOVA // CRAB NEBULA',
    tag: 'پدیده اخترفیزیکی ثبت‌شده',
    summary: 'مرگ انفجاری یک ستاره پرجرم در سال ۱۰۵۴ میلادی که ۲۳ روز در آسمان روز دیده می‌شد.',
    historicalRecord: 'منجمان ایرانی، چینی و عربی در ژوئیه ۱۰۵۴ ظهور این «ستاره مهمان» در صورت فلکی ثور را ثبت کردند. بقایای آن امروز «سحابی خرچنگ» (M1) است.',
    physicsBehind: 'پس از اتمام سوخت هسته‌ای تا مرحله آهن، فشار تبهگنی الکترون‌ها در برابر گرانش شکست می‌خورد و هسته در میلی‌ثانیه فرو می‌ریزد و موج شوک عظیمی ایجاد می‌کند.',
    nerdyFact: 'تقریباً تمام عناصر سنگین‌تر از آهن در بدن ما (مثل کلسیم استخوان‌ها و طلای روی زمین) در کوره انفجار ابرنواخترها و کیلونواها ساخته شده‌اند.'
  },
  {
    id: 'blackhole',
    title: 'سیاه‌چاله کلان‌جرم (M87* / Gargantua)',
    shortTitle: 'سیاه‌چاله',
    en: 'SINGULARITY // EVENT HORIZON',
    tag: 'پدیده نسبیت عام اینشتین',
    summary: 'ناحیه‌ای از فضا-زمان با گرانش چنان سهمگین که سرعت گریز در افق رویداد آن از سرعت نور بیشتر است.',
    historicalRecord: 'در آوریل ۲۰۱۹ تلسکوپ افق رویداد (EHT) نخستین تصویر واقعی تاریخ را از سایه سیاه‌چاله M87* با جرم ۶.۵ میلیارد خورشید ثبت کرد.',
    physicsBehind: 'طبق معادلات میدان اینشتین، جرم فوق‌متراکم انحنای فضا-زمان را به بی‌نهایت می‌رساند و زمان برای ناظر بیرونی در لبه افق رویداد متوقف می‌شود (اتساع زمان گرانشی).',
    nerdyFact: 'سایه سیاه‌چاله M87* به قدری بزرگ است که کل منظومه شمسی ما (حتی فراتر از مدار پلوتو) به راحتی درون افق رویداد آن جای می‌گیرد.'
  },
  {
    id: 'pulsar',
    title: 'تپ‌اختر و مگنتار (Pulsar / Magnetar)',
    shortTitle: 'تپ‌اختر',
    en: 'NEUTRON STAR // 10¹⁵ GAUSS',
    tag: 'پدیده ماده تباهیده نوترونی',
    summary: 'بقایای فوق‌متراکم ستارگان نوترونی که صدها بار در ثانیه می‌چرخند و پرتوهای الکترومغناطیسی شلیک می‌کنند.',
    historicalRecord: 'نخستین تپ‌اختر در سال ۱۹۶۷ توسط ژوسلین بل برنل کشف شد و به دلیل نظم فوق‌العاده‌اش ابتدا به شوخی LGM-1 (موجودات سبز کوچک) نام‌گذاری شد.',
    physicsBehind: 'با رمبش هسته ستاره به شعاع تنها ۱۰ کیلومتر، اصل پایستگی تکانه زاویه‌ای سرعت چرخش را به صدها دور بر ثانیه می‌رساند و میدان مغناطیسی را تریلیون‌ها برابر تقویت می‌کند.',
    nerdyFact: 'یک قاشق چای‌خوری از ماده ستاره نوترونی حدود ۱ میلیارد تن وزن دارد؛ و میدان مغناطیسی مگنتار از فاصله ۱,۰۰۰ کیلومتری اتم‌های بدن انسان را از هم می‌پاشد!'
  },
  {
    id: 'quasar',
    title: 'اختروش کیهانی (Quasar 3C 273)',
    shortTitle: 'اختروش',
    en: 'ACTIVE GALACTIC NUCLEUS',
    tag: 'پرنورترین اجرام کیهان',
    summary: 'هسته فعال کهکشان‌های دوردست که در آن سیاه‌چاله کلان‌جرم با بلعیدن ماده، جت‌های نسبیتی شلیک می‌کند.',
    historicalRecord: 'مارتن اشمیت در سال ۱۹۶۳ با کشف انتقال به سرخ عظیم 3C 273 دریافت که این جرم در فاصله ۲.۴ میلیارد سال نوری، ۴ تریلیون برابر خورشید می‌درخشد.',
    physicsBehind: 'اصطکاک شدید در قرص برافزایشی سیاه‌چاله تا ۵۰٪ جرم ماده را مستقیماً به انرژی تابشی تبدیل می‌کند (بسیار کارآمدتر از همجوشی هسته‌ای ستارگان که تنها ۰.۷٪ بازده دارد).',
    nerdyFact: 'یک اختروش به تنهایی می‌تواند از کل کهکشان میزبان خود با صدها میلیارد ستاره، هزار برابر درخشان‌تر باشد.'
  },
  {
    id: 'vacuum',
    title: 'واپاشی خلاء کاذب (False Vacuum Decay)',
    shortTitle: 'واپاشی خلاء',
    en: 'QUANTUM FIELD // HIGGS METASTABILITY',
    tag: 'فیزیک کوانتوم و پایان کیهان',
    summary: 'سناریویی که در آن میدان هیگز از حالت ناپایدار فعلی به حالت پایدارتر سقوط کرده و حبابی با سرعت نور قوانین فیزیک را بازنویسی می‌کند.',
    historicalRecord: 'پس از کشف بوزون هیگز در سال ۲۰۱۲ در سرن (CERN) با جرم ۱۲۵ گیگاالکترون‌ولت، محاسبات نشان داد که خلاء جهان ما ممکن است در مرز شبه‌پایداری (Metastable) باشد.',
    physicsBehind: 'از طریق تونل‌زنی کوانتومی (Quantum Tunneling)، نقطه‌ای از فضا می‌تواند به سطح انرژی پایین‌تر بیفتد و موجی از خلاء حقیقی با سرعت نور تمام ساختارهای اتمی را نابود کند.',
    nerdyFact: 'از آنجا که حباب خلاء حقیقی با سرعت نور حرکت می‌کند، هیچ هشداری پیش از برخورد به ما نخواهد رسید و این فرآیند کاملاً بدون درد و آنی است!'
  }
];

export const UNIVERSE_DATA: CelestialItem[] = [
  // ================= منظومه شمسی =================
  {
    id: 'sun', category: 'solar', name: 'خورشید', en: 'SOL // G2V-STAR', type: 'ستاره مرکزی منظومه',
    radius: 3.3, distance: 0, speed: 0, color: '#FDB813',
    physics: { diameterKm: 1392700, massEarths: 333000, gravityG: 27.9 },
    shortDesc: 'ستاره مرکز منظومه شمسی؛ کوره همجوشی هسته‌ای که ۹۹.۸۶٪ جرم کل منظومه را تشکیل می‌دهد.',
    fullArticle: {
      overview: 'خورشید یک ستاره کوتوله زرد از رده طیفی G2V است که حدود ۴.۶ میلیارد سال پیش از رمبش گرانشی یک ابر مولکولی غول‌پیکر متولد شد.',
      atmosphereAndStructure: 'در هسته خورشید با دمای ۱۵ میلیون درجه سانتی‌گراد، در هر ثانیه ۶۰۰ میلیون تن هیدروژن طی چرخه پروتون-پروتون به هلیوم تبدیل می‌شود.',
      explorationAndFacts: [
        'نور خورشید ۸ دقیقه و ۲۰ ثانیه در راه زمین است، اما فوتون‌های تولیدشده در هسته تا ۱۰۰,۰۰۰ سال طول می‌کشد تا از لایه تابشی خارج شوند!',
        'بیش از ۱.۳ میلیون کره زمین درون حجم خورشید جای می‌گیرند.',
        'کاوشگر خورشیدی پارکر به فاصله ۶.۱ میلیون کیلومتری سطح خورشید نفوذ کرده است.'
      ]
    },
    stats: { stat1Label: 'فاصله از مرکز', stat1Val: '۰ km', stat2Label: 'دمای سطح', stat2Val: '۵,۵۰۰ °C', stat3Label: 'دمای هسته', stat3Val: '۱۵M °C', stat4Label: 'جرم', stat4Val: '۳۳۳,۰۰۰ زمین' }
  },
  {
    id: 'mercury', category: 'solar', name: 'عطارد', en: 'MERCURY // SYS-01', type: 'سیاره سنگی',
    radius: 0.45, distance: 6.5, orbitalPeriodYears: 0.241, initialPhase: 0.8, speed: 0.24, color: '#9ca3af',
    physics: { diameterKm: 4879, massEarths: 0.055, gravityG: 0.38 },
    shortDesc: 'کوچک‌ترین و نزدیک‌ترین سیاره به خورشید با هسته آهنی عظیم و اختلاف دمای ۶۰۰ درجه‌ای.',
    fullArticle: {
      overview: 'عطارد سریع‌ترین سیاره منظومه شمسی است که با سرعت ۴۷ کیلومتر بر ثانیه به دور خورشید می‌چرخد و رزونانس مداری ۳ به ۲ دارد.',
      atmosphereAndStructure: 'هسته آهنی عظیم آن حدود ۸۵ درصد شعاع سیاره را تشکیل می‌دهد. به دلیل نبود جو، دمای سطح از ۴۳۰+ در روز به ۱۸۰- در شب می‌رسد.',
      explorationAndFacts: [
        'در دهانه‌های همیشه سایه قطب‌های عطارد یخ آب کشف شده است.',
        'تقدم حضیض مداری عطارد نخستین آزمون تجربی بود که نظریه نسبیت عام اینشتین را تأیید کرد.'
      ]
    },
    stats: { stat1Label: 'فاصله از خورشید', stat1Val: '۵۷.۹M km', stat2Label: 'دمای سطح', stat2Val: '-۱۸۰ تا ۴۳۰ °C', stat3Label: 'قطر', stat3Val: '۴,۸۷۹ km', stat4Label: 'طول سال', stat4Val: '۸۸ روز' }
  },
  {
    id: 'venus', category: 'solar', name: 'زهره (ناهید)', en: 'VENUS // SYS-02', type: 'سیاره سنگی',
    radius: 0.72, distance: 9.2, orbitalPeriodYears: 0.615, initialPhase: 2.1, speed: 0.18, color: '#f59e0b',
    physics: { diameterKm: 12104, massEarths: 0.815, gravityG: 0.904 },
    shortDesc: 'داغ‌ترین سیاره منظومه شمسی با فشار جو ۹۲ برابر زمین و باران‌های اسید سولفوریک.',
    fullArticle: {
      overview: 'زهره از نظر جرم و ابعاد همتای زمین است، اما اثر گلخانه‌ای افسارگسیخته آن را به داغ‌ترین نقطه سیاره‌ای منظومه تبدیل کرده است.',
      atmosphereAndStructure: 'جو زهره ۹۶.۵٪ دی‌اکسید کربن دارد و فشار سطح آن معادل عمق ۹۰۰ متری اقیانوس‌های زمین است.',
      explorationAndFacts: [
        'زهره در جهت پادساعت‌گرد (از شرق به غرب) می‌چرخد؛ احتمالاً در اثر برخورد یک پیش‌سیاره عظیم در گذشته.',
        'یک شبانه‌روز نجومی زهره (۲۴۳ روز) از یک سال آن (۲۲۵ روز) طولانی‌تر است.'
      ]
    },
    stats: { stat1Label: 'فاصله از خورشید', stat1Val: '۱۰۸.۲M km', stat2Label: 'دمای سطح', stat2Val: '۴۶۵ °C', stat3Label: 'قطر', stat3Val: '۱۲,۱۰۴ km', stat4Label: 'فشار جو', stat4Val: '۹۲ بار' }
  },
  {
    id: 'earth', category: 'solar', name: 'زمین', en: 'TERRA // SYS-03', type: 'سیاره سنگی',
    radius: 0.82, distance: 12.5, orbitalPeriodYears: 1.0, initialPhase: 1.2, speed: 0.14, color: '#38bdf8',
    physics: { diameterKm: 12742, massEarths: 1, gravityG: 1.0 },
    shortDesc: 'سومین سیاره از خورشید؛ تنها زیست‌کره شناخته‌شده در کیهان با صفحات تکتونیکی فعال.',
    fullArticle: {
      overview: 'زمین در کمربند حیات منظومه شمسی قرار دارد و با چرخه کربن-سیلیکات و میدان مغناطیسی دوقطبی، شرایط پایدار برای تکامل حیات را فراهم کرده است.',
      atmosphereAndStructure: 'جو ۷۸٪ نیتروژن و ۲۱٪ اکسیژن دارد و هسته خارجی آهن-نیکل مایع با اثر دینامو سپر مغناطیسی زمین را می‌سازد.',
      explorationAndFacts: [
        'صفحات تکتونیکی فعال زمین دمای سیاره را در مقیاس‌های زمین‌شناسی تنظیم می‌کنند.',
        'قمر ماه حاصل برخورد جرم «تئا» (هم‌اندازه مریخ) با زمین اولیه در ۴.۵ میلیارد سال پیش است.'
      ]
    },
    stats: { stat1Label: 'فاصله از خورشید', stat1Val: '۱۴۹.۶M km', stat2Label: 'دمای میانگین', stat2Val: '۱۵ °C', stat3Label: 'قطر', stat3Val: '۱۲,۷۴۲ km', stat4Label: 'قمرها', stat4Val: '۱ (ماه)' }
  },
  {
    id: 'mars', category: 'solar', name: 'مریخ', en: 'MARS // SYS-04', type: 'سیاره سنگی',
    radius: 0.62, distance: 16.2, orbitalPeriodYears: 1.881, initialPhase: 3.5, speed: 0.11, color: '#ef4444',
    physics: { diameterKm: 6779, massEarths: 0.107, gravityG: 0.38 },
    shortDesc: 'سیاره سرخ؛ میزبان آتشفشان ۲۲ کیلومتری المپوس مونس و دره عظیم مارینریس.',
    fullArticle: {
      overview: 'مریخ در گذشته دارای اقیانوس‌های وسیع و میدان مغناطیسی بوده، اما پس از سرد شدن هسته، بادهای خورشیدی بخش عمده جو آن را از بین بردند.',
      atmosphereAndStructure: 'جو رقیق دی‌اکسید کربن با فشار کمتر از ۱٪ زمین و کلاهک‌های یخی قطبی متشکل از یخ آب و CO2 منجمد.',
      explorationAndFacts: [
        'آتشفشان المپوس مونس بزرگ‌ترین آتشفشان منظومه شمسی است.',
        'قمر «فوبوس» هر قرن ۱.۸ متر به مریخ نزدیک‌تر می‌شود و ظرف ۵۰ میلیون سال متلاشی شده و حلقه‌ای دور مریخ می‌سازد.'
      ]
    },
    stats: { stat1Label: 'فاصله از خورشید', stat1Val: '۲۲۷.۹M km', stat2Label: 'دمای سطح', stat2Val: '-۶۵ °C', stat3Label: 'قطر', stat3Val: '۶,۷۷۹ km', stat4Label: 'قمرها', stat4Val: 'فوبوس و دیموس' }
  },
  {
    id: 'jupiter', category: 'solar', name: 'مشتری', en: 'JUPITER // SYS-05', type: 'غول گازی',
    radius: 1.9, distance: 23.0, orbitalPeriodYears: 11.86, initialPhase: 0.4, speed: 0.07, color: '#d97706',
    physics: { diameterKm: 139820, massEarths: 317.8, gravityG: 2.53 },
    shortDesc: 'بزرگ‌ترین سیاره منظومه شمسی با هسته هیدروژن فلزی و طوفان ۳۰۰ ساله لکه سرخ.',
    fullArticle: {
      overview: 'مشتری با جرم ۳۱۸ برابر زمین، به عنوان جاروبرقی گرانشی منظومه شمسی عمل کرده و مسیر بسیاری از دنباله‌دارهای خطرناک را منحرف می‌کند.',
      atmosphereAndStructure: 'در اعماق مشتری فشار به میلیون‌ها اتمسفر می‌رسد و هیدروژن به حالت فلزی ابررسانا درمی‌آید.',
      explorationAndFacts: [
        'زیر پوسته یخی قمر «اروپا» اقیانوسی حاوی دو برابر کل آب اقیانوس‌های زمین وجود دارد.',
        'قمر «آیو» به دلیل گرمایش جزرومدی مشتری، فعال‌ترین جرم آتشفشانی منظومه شمسی است.'
      ]
    },
    stats: { stat1Label: 'فاصله از خورشید', stat1Val: '۷۷۸.۵M km', stat2Label: 'دمای ابرها', stat2Val: '-۱۱۰ °C', stat3Label: 'قطر', stat3Val: '۱۳۹,۸۲۰ km', stat4Label: 'قمرهای شاخص', stat4Val: 'اروپا و گانیمد' }
  },
  {
    id: 'saturn', category: 'solar', name: 'زحل', en: 'SATURN // SYS-06', type: 'غول گازی حلقه‌دار',
    radius: 1.55, distance: 31.0, orbitalPeriodYears: 29.46, initialPhase: 4.8, speed: 0.05, color: '#fde047', hasRings: true,
    physics: { diameterKm: 116460, massEarths: 95.2, gravityG: 1.06 },
    shortDesc: 'نگین منظومه شمسی با حلقه‌های یخی ۲۸۲ هزار کیلومتری و طوفان شش‌ضلعی قطب شمال.',
    fullArticle: {
      overview: 'زحل دومین سیاره بزرگ منظومه است که چگالی متوسط آن (۰.۶۸۷ g/cm³) از آب کمتر است.',
      atmosphereAndStructure: 'حلقه‌های زحل از قطعات یخ خالص (۹۹.۹٪ یخ آب) تشکیل شده‌اند و ضخامت آن‌ها تنها حدود ۱۰ متر است.',
      explorationAndFacts: [
        'قمر «تیتان» تنها قمر منظومه شمسی با جو متراکم و چرخه متان مایع (رودخانه و دریاچه متان) است.',
        'قمر «انسلادوس» از شکاف‌های قطب جنوب خود آب‌فشان‌های حاوی مولکول‌های آلی به فضا پرتاب می‌کند.'
      ]
    },
    stats: { stat1Label: 'فاصله از خورشید', stat1Val: '۱.۴۳B km', stat2Label: 'دمای ابرها', stat2Val: '-۱۴۰ °C', stat3Label: 'قطر', stat3Val: '۱۱۶,۴۶۰ km', stat4Label: 'قمر شاخص', stat4Val: 'تیتان و انسلادوس' }
  },
  {
    id: 'uranus', category: 'solar', name: 'اورانوس', en: 'URANUS // SYS-07', type: 'غول یخی',
    radius: 1.05, distance: 37.5, orbitalPeriodYears: 84.01, initialPhase: 1.9, speed: 0.035, color: '#22d3ee',
    physics: { diameterKm: 50724, massEarths: 14.5, gravityG: 0.89 },
    shortDesc: 'غول یخی فیروزه‌ای‌رنگ که با زاویه انحراف ۹۷.۷ درجه به پهلو روی مدار خود می‌غلتد.',
    fullArticle: {
      overview: 'اورانوس سردترین اتمسفر سیاره‌ای منظومه شمسی را با حداقل دمای منفی ۲۲۴ درجه سانتی‌گراد دارد.',
      atmosphereAndStructure: 'گوشته آن از سیال داغ و متراکم آب، آمونیاک و متان تشکیل شده و احتمالاً در اعماق آن باران الماس می‌بارد.',
      explorationAndFacts: [
        'میدان مغناطیسی اورانوس ۵۹ درجه نسبت به محور چرخش آن کج است و از مرکز سیاره عبور نمی‌کند!',
        'هر قطب اورانوس ۴۲ سال مداوم در روز و ۴۲ سال در تاریکی مطلق به سر می‌برد.'
      ]
    },
    stats: { stat1Label: 'فاصله از خورشید', stat1Val: '۲.۸۷B km', stat2Label: 'حداقل دما', stat2Val: '-۲۲۴ °C', stat3Label: 'قطر', stat3Val: '۵۰,۷۲۴ km', stat4Label: 'انحراف محور', stat4Val: '۹۷.۷ درجه' }
  },
  {
    id: 'neptune', category: 'solar', name: 'نپتون', en: 'NEPTUNE // SYS-08', type: 'غول یخی',
    radius: 1.0, distance: 43.5, orbitalPeriodYears: 164.8, initialPhase: 5.5, speed: 0.025, color: '#3b82f6',
    physics: { diameterKm: 49244, massEarths: 17.1, gravityG: 1.14 },
    shortDesc: 'دورترین سیاره منظومه شمسی با بادهای فراصوت ۲,۱۰۰ کیلومتر بر ساعت.',
    fullArticle: {
      overview: 'نپتون نخستین سیاره‌ای بود که وجودش پیش از رصد، صرفاً با ریاضیات و مکانیک سماوی توسط اوربن لو وریه پیش‌بینی شد.',
      atmosphereAndStructure: 'نپتون ۲.۶ برابر انرژی دریافتی از خورشید را از هسته خود تابش می‌کند که موتور محرک طوفان‌های سهمگین آن است.',
      explorationAndFacts: [
        'قمر «تریتون» یک جرم به دام افتاده از کمربند کویپر است که خلاف جهت چرخش نپتون حرکت می‌کند.',
        'یک سال نپتون معادل ۱۶۴.۸ سال زمینی است.'
      ]
    },
    stats: { stat1Label: 'فاصله از خورشید', stat1Val: '۴.۵۰B km', stat2Label: 'دمای سطح', stat2Val: '-۲۰۰ °C', stat3Label: 'قطر', stat3Val: '۴۹,۲۴۴ km', stat4Label: 'قمر شاخص', stat4Val: 'تریتون' }
  },

  // ================= بخش C: قمرها و جهان‌های اقیانوسی (در مدار واقعی سیارات) =================
  {
    id: 'europa', category: 'moon', parentId: 'jupiter', name: 'قمر اروپا (Europa)', en: 'JUPITER II // OCEAN WORLD', type: 'قمر اقیانوسی مشتری',
    radius: 0.28, distance: 2.8, orbitalPeriodYears: 0.0097, initialPhase: 0.5, speed: 1.4, color: '#e0f2fe',
    habitableStatus: 'اقیانوس زیرسطحی مایع • اولویت اول جست‌وجوی حیات',
    physics: { diameterKm: 3121, massEarths: 0.008, gravityG: 0.134 },
    shortDesc: 'قمر یخی مشتری که زیر پوسته یخی ۱۵ کیلومتری آن، اقیانوسی با دو برابر آب کل زمین پنهان شده است.',
    fullArticle: {
      overview: 'اروپا یکی از چهار قمر گالیله‌ای مشتری است و به عنوان محتمل‌ترین مکان در منظومه شمسی برای میزبانی حیات میکروبی فرازمینی شناخته می‌شود.',
      atmosphereAndStructure: 'گرمایش جزرومدی ناشی از گرانش مشتری هسته سنگی اروپا را گرم نگه می‌دارد و مانع از یخ زدن اقیانوس نمکی زیرسطحی به عمق ۱۰۰ کیلومتر می‌شود.',
      explorationAndFacts: [
        'کاوشگر Europa Clipper ناسا برای بررسی دقیق ترکیب شیمیایی ستون‌های بخار آب فوران کرده از شکاف‌های یخی اروپا پرتاب شده است.',
        'سطح اروپا صاف‌ترین سطح جامد در منظومه شمسی است زیرا اقیانوس زیرین مدام پوسته را بازسازی می‌کند.'
      ]
    },
    stats: { stat1Label: 'سیاره مادر', stat1Val: 'مشتری', stat2Label: 'عمق اقیانوس', stat2Val: '~۱۰۰ km', stat3Label: 'قطر', stat3Val: '۳,۱۲۱ km', stat4Label: 'دمای سطح', stat4Val: '-۱۶۰ °C' }
  },
  {
    id: 'ganymede', category: 'moon', parentId: 'jupiter', name: 'قمر گانیمد (Ganymede)', en: 'JUPITER III // LARGEST MOON', type: 'بزرگ‌ترین قمر منظومه شمسی',
    radius: 0.36, distance: 3.7, orbitalPeriodYears: 0.0196, initialPhase: 2.4, speed: 0.9, color: '#94a3b8',
    habitableStatus: 'دارای میدان مغناطیسی مستقل و اقیانوس لایه‌ای',
    physics: { diameterKm: 5268, massEarths: 0.025, gravityG: 0.146 },
    shortDesc: 'بزرگ‌ترین قمر منظومه شمسی (حتی بزرگ‌تر از سیاره عطارد) و تنها قمری که میدان مغناطیسی اختصاصی دارد.',
    fullArticle: {
      overview: 'گانیمد به قدری بزرگ است که اگر به دور خورشید می‌چرخید، یک سیاره مستقل محسوب می‌شد. این قمر تنها قمر شناخته‌شده با مگنتوسفر داخلی است.',
      atmosphereAndStructure: 'مدل‌های تلسکوپ هابل نشان می‌دهند که گانیمد دارای اقیانوس‌های نمکی چندلایه است که بین لایه‌های مختلف یخ پر فشار ساندویچ شده‌اند.',
      explorationAndFacts: [
        'کاوشگر اروپایی JUICE در سال ۲۰۳۱ به مدار گانیمد وارد خواهد شد تا نخستین فضاپیمایی باشد که به دور قمری غیر از ماه زمین می‌چرخد.',
        'شفق‌های قطبی در قطب‌های گانیمد به دلیل میدان مغناطیسی آن مشاهده شده‌اند.'
      ]
    },
    stats: { stat1Label: 'سیاره مادر', stat1Val: 'مشتری', stat2Label: 'ویژگی منحصربه‌فرد', stat2Val: 'میدان مغناطیسی', stat3Label: 'قطر', stat3Val: '۵,۲۶۸ km', stat4Label: 'دوره مداری', stat4Val: '۷.۱۵ روز' }
  },
  {
    id: 'titan', category: 'moon', parentId: 'saturn', name: 'قمر تیتان (Titan)', en: 'SATURN VI // METHANE SEAS', type: 'قمر دارای جو متراکم زحل',
    radius: 0.35, distance: 3.9, orbitalPeriodYears: 0.0437, initialPhase: 1.1, speed: 0.85, color: '#f59e0b',
    habitableStatus: 'جو نیتروژنی متراکم • دریاچه‌های متان و اتان مایع',
    physics: { diameterKm: 5149, massEarths: 0.0225, gravityG: 0.138 },
    shortDesc: 'بزرگ‌ترین قمر زحل؛ تنها قمر منظومه شمسی با جو متراکم و چرخه کامل باران، رودخانه و دریای متان مایع.',
    fullArticle: {
      overview: 'تیتان از نظر ساختار شیمیایی شبیه به زمین اولیه در ۴ میلیارد سال پیش است، با این تفاوت که در دمای منفی ۱۷۹ درجه سانتی‌گراد، هیدروکربن‌ها نقش آب را بازی می‌کنند.',
      atmosphereAndStructure: 'فشار جو سطح تیتان ۱.۴۵ برابر زمین است و از نیتروژن (۹۵٪) و متان تشکیل شده که مه نارنجی‌رنگ غلیظی ایجاد می‌کند.',
      explorationAndFacts: [
        'در ژانویه ۲۰۰۵ کاوشگر هویگنس روی سطح تیتان فرود آمد و نخستین و تنها تصاویر از سطح یک قمر در منظومه شمسی بیرونی را ثبت کرد.',
        'به دلیل جاذبه کم و جو متراکم، یک انسان روی تیتان می‌تواند با بستن بال به دست‌هایش پرواز کند!'
      ]
    },
    stats: { stat1Label: 'سیاره مادر', stat1Val: 'زحل', stat2Label: 'فشار جو', stat2Val: '۱.۴۵ بار', stat3Label: 'قطر', stat3Val: '۵,۱۴۹ km', stat4Label: 'دمای سطح', stat4Val: '-۱۷۹ °C' }
  },
  {
    id: 'enceladus', category: 'moon', parentId: 'saturn', name: 'قمر انسلادوس (Enceladus)', en: 'SATURN II // ICE GEYSERS', type: 'قمر یخی فعال زحل',
    radius: 0.22, distance: 2.9, orbitalPeriodYears: 0.0037, initialPhase: 4.0, speed: 1.65, color: '#ffffff',
    habitableStatus: 'آب‌فشان‌های گرمابی • وجود فسفر و مولکول‌های آلی',
    physics: { diameterKm: 504, massEarths: 0.00018, gravityG: 0.0113 },
    shortDesc: 'قمر درخشان زحل با آب‌فشان‌های عظیم که از شکاف‌های «خطوط ببری» آب و مواد آلی به فضا پرتاب می‌کند.',
    fullArticle: {
      overview: 'انسلادوس تقریباً ۱۰۰٪ نور خورشید را بازتاب می‌دهد و سفیدترین جرم منظومه شمسی است. کاوشگر کاسینی مستقیماً از میان آب‌فشان‌های آن عبور کرد و ترکیباتش را آنالیز نمود.',
      atmosphereAndStructure: 'در کف اقیانوس زیرسطحی انسلادوس، دودکش‌های گرمابی (Hydrothermal Vents) مشابه کف اقیانوس‌های زمین فعال هستند.',
      explorationAndFacts: [
        'تمام ۶ عنصر اصلی حیات (کربن، هیدروژن، نیتروژن، اکسیژن، فسفر و گوگرد) در آب‌فشان‌های انسلادوس کشف شده‌اند!',
        'بخار آب خروجی از انسلادوس حلقه E زحل را تغذیه می‌کند.'
      ]
    },
    stats: { stat1Label: 'سیاره مادر', stat1Val: 'زحل', stat2Label: 'بازتاب نور', stat2Val: '۹۹٪ (آلبدو)', stat3Label: 'قطر', stat3Val: '۵۰۴ km', stat4Label: 'دوره مداری', stat4Val: '۳۳ ساعت' }
  },
  {
    id: 'triton', category: 'moon', parentId: 'neptune', name: 'قمر تریتون (Triton)', en: 'NEPTUNE I // RETROGRADE MOON', type: 'قمر پس‌گرد نپتون',
    radius: 0.27, distance: 2.4, orbitalPeriodYears: -0.0161, initialPhase: 3.0, speed: -1.1, color: '#67e8f9',
    habitableStatus: 'جرم به دام افتاده کمربند کویپر • آتشفشان‌های یخی نیتروژن',
    physics: { diameterKm: 2706, massEarths: 0.00359, gravityG: 0.079 },
    shortDesc: 'بزرگ‌ترین قمر نپتون که در خلاف جهت چرخش سیاره حرکت می‌کند و یکی از سردترین نقاط منظومه شمسی است.',
    fullArticle: {
      overview: 'تریتون در اصل یک سیاره کوتوله از کمربند کویپر (هم‌خانواده پلوتو) بوده که میلیاردها سال پیش در دام گرانش نپتون افتاده است.',
      atmosphereAndStructure: 'سطح آن از نیتروژن منجمد تشکیل شده و دارای آب‌فشان‌های یخی (Cryovolcanoes) است که گاز نیتروژن را تا ارتفاع ۸ کیلومتری پرتاب می‌کنند.',
      explorationAndFacts: [
        'تریتون تنها قمر بزرگ در منظومه شمسی است که مدار پس‌گرد (Retrograde) دارد.',
        'به دلیل نیروهای جزرومدی، تریتون در حال نزدیک شدن به نپتون است و حدود ۳.۶ میلیارد سال دیگر با عبور از حد روش، متلاشی شده و حلقه‌ای عظیم‌تر از زحل دور نپتون خواهد ساخت.'
      ]
    },
    stats: { stat1Label: 'سیاره مادر', stat1Val: 'نپتون', stat2Label: 'نوع مدار', stat2Val: 'پس‌گرد (معکوس)', stat3Label: 'قطر', stat3Val: '۲,۷۰۶ km', stat4Label: 'دمای سطح', stat4Val: '-۲۳۵ °C' }
  },

  // ================= بخش B: سیارات فراخورشیدی (Exoplanets) =================
  {
    id: 'cancri55', category: 'exoplanet', name: 'سیاره الماسی (55 Cancri e)', en: 'JANSSEN // LAVA & DIAMOND', type: 'سیاره فراخورشیدی • ابرزمین کربنی',
    radius: 1.35, distance: 0, position: [-65, -24, -48], speed: 0, color: '#e0f2fe',
    habitableStatus: 'غیرقابل سکونت • اقیانوس گدازه و گوشته الماس',
    physics: { diameterKm: 23800, massEarths: 8.63, gravityG: 2.47 },
    shortDesc: 'ابرزمین غنی از کربن در فاصله ۴۱ سال نوری که بخش بزرگی از گوشته آن از الماس خالص است!',
    fullArticle: {
      overview: '55 Cancri e یک سیاره فراخورشیدی با جرم ۸ برابر زمین است که به قدری به ستاره خود نزدیک است که یک سال آن تنها ۱۸ ساعت طول می‌کشد.',
      atmosphereAndStructure: 'دمای سطح آن به ۲,۴۰۰ درجه سانتی‌گراد می‌رسد؛ سطحش اقیانوسی از گدازه مذاب است و فشار و کربن فراوان درون آن لایه‌ای ضخیم از الماس کریستالی ایجاد کرده است.',
      explorationAndFacts: [
        'ارزش تخمینی الماس‌های درون این سیاره حدود ۲۶.۹ نونیلیون دلار برآورد شده است!',
        'تلسکوپ فضایی جیمز وب وجود اتمسفری ثانویه از مونوکسید کربن و دی‌اکسید کربن روی آن را تأیید کرده است.'
      ]
    },
    stats: { stat1Label: 'فاصله', stat1Val: '۴۱ سال نوری', stat2Label: 'دمای سطح', stat2Val: '۲,۴۰۰ °C', stat3Label: 'طول سال', stat3Val: '۱۸ ساعت', stat4Label: 'زیست‌پذیری', stat4Val: 'گدازه مذاب' }
  },
  {
    id: 'trappist1e', category: 'exoplanet', name: 'تراپیست-۱ ای (TRAPPIST-1e)', en: 'TRAPPIST-1E // HABITABLE ZONE', type: 'سیاره فراخورشیدی • همتای زمین',
    radius: 0.95, distance: 0, position: [-78, 16, -32], speed: 0, color: '#34d399',
    habitableStatus: 'در قلب کمربند حیات • مناسب‌ترین نامزد اقیانوس سطحی',
    physics: { diameterKm: 11700, massEarths: 0.692, gravityG: 0.93 },
    shortDesc: 'چهارمین سیاره منظومه هفت‌گانه TRAPPIST-1 در فاصله ۴۰ سال نوری؛ شبیه‌ترین سیاره فراخورشیدی به زمین.',
    fullArticle: {
      overview: 'TRAPPIST-1e به دور یک ستاره کوتوله فراسرد می‌چرخد و در دقیق‌ترین نقطه کمربند حیات قرار دارد به طوری که آب مایع می‌تواند روی سطح آن جریان داشته باشد.',
      atmosphereAndStructure: 'این سیاره قفل جزرومدی است (یک روی آن همیشه روز و سوی دیگر همیشه شب است) و چگالی آن نشان‌دهنده هسته آهنی متراکم و پوسته سنگی مشابه زمین است.',
      explorationAndFacts: [
        'اگر روی سطح TRAPPIST-1e بایستید، ۶ سیاره همسایه دیگر را در آسمان به بزرگی ماه زمین در آسمان شب خواهید دید!',
        'تلسکوپ جیمز وب در حال بررسی جو این سیاره برای یافتن ردپای بخار آب و متان است.'
      ]
    },
    stats: { stat1Label: 'فاصله', stat1Val: '۴۰.۷ سال نوری', stat2Label: 'دمای تعادلی', stat2Val: '-۲۲ °C', stat3Label: 'طول سال', stat3Val: '۶.۱ روز', stat4Label: 'زیست‌پذیری', stat4Val: 'کمربند حیات (عالی)' }
  },
  {
    id: 'proxima_b', category: 'exoplanet', name: 'پروکسیما قنطورس بی', en: 'PROXIMA CENTAURI B // NEAREST', type: 'سیاره فراخورشیدی • نزدیک‌ترین همسایه',
    radius: 1.05, distance: 0, position: [62, 18, 42], speed: 0, color: '#f87171',
    habitableStatus: 'کمربند حیات کوتوله سرخ • تحت بمباران شراره‌های ستاره‌ای',
    physics: { diameterKm: 14000, massEarths: 1.07, gravityG: 1.1 },
    shortDesc: 'نزدیک‌ترین سیاره فراخورشیدی به زمین در فاصله ۴.۲۴ سال نوری در منظومه آلفا قنطورس.',
    fullArticle: {
      overview: 'پروکسیما قنطورس b در سال ۲۰۱۶ کشف شد و نزدیک‌ترین مقصد احتمالی برای مأموریت‌های بین‌ستاره‌ای آینده بشر (مانند پروژه Breakthrough Starshot) است.',
      atmosphereAndStructure: 'اگرچه در کمربند حیات ستاره خود قرار دارد، اما چون ستاره مادر یک کوتوله سرخ فعال است، این سیاره در معرض تابش‌های شدید فرابنفش و پرتو X قرار می‌گیرد.',
      explorationAndFacts: [
        'با سریع‌ترین فضاپیمای فعلی بشر سفر به این سیاره حدود ۶,۳۰۰ سال طول می‌کشد، اما با بادبان‌های لیزری در ۲۰٪ سرعت نور این سفر به ۲۰ سال کاهش می‌یابد!',
        'یک سال در پروکسیما b تنها ۱۱.۲ روز زمینی است.'
      ]
    },
    stats: { stat1Label: 'فاصله', stat1Val: '۴.۲۴ سال نوری', stat2Label: 'دمای تعادلی', stat2Val: '-۳۹ °C', stat3Label: 'طول سال', stat3Val: '۱۱.۲ روز', stat4Label: 'زیست‌پذیری', stat4Val: 'مرز کمربند حیات' }
  },
  {
    id: 'kepler22b', category: 'exoplanet', name: 'کپلر-۲۲ بی (Kepler-22b)', en: 'KEPLER-22B // OCEAN SUPER-EARTH', type: 'سیاره فراخورشیدی • جهان اقیانوسی',
    radius: 1.45, distance: 0, position: [-95, -12, 35], speed: 0, color: '#0ea5e9',
    habitableStatus: 'کمربند حیات ستاره خورشیدمانند • احتمال اقیانوس سراسری',
    physics: { diameterKm: 30500, massEarths: 9.1, gravityG: 1.8 },
    shortDesc: 'نخستین سیاره فراخورشیدی کشف‌شده در کمربند حیات یک ستاره خورشیدمانند با شعاع ۲.۴ برابر زمین.',
    fullArticle: {
      overview: 'Kepler-22b در فاصله ۶۳۵ سال نوری قرار دارد و مدار ۲۹۰ روزه آن شباهت زیادی به مدار زمین به دور خورشید دارد.',
      atmosphereAndStructure: 'دانشمندان معتقدند این سیاره می‌تواند یک «جهان اقیانوسی» (Ocean World) باشد که تمام سطح آن را یک اقیانوس عمیق بدون خشکی فرا گرفته است.',
      explorationAndFacts: [
        'با وجود جو معتدل مشابه زمین، دمای میانگین سطح آن حدود ۲۲ درجه سانتی‌گراد (دمای یک روز بهاری) برآورد می‌شود.',
        'تلسکوپ فضایی کپلر این سیاره را با روش گذر (Transit) در سال ۲۰۱۱ کشف کرد.'
      ]
    },
    stats: { stat1Label: 'فاصله', stat1Val: '۶۳۵ سال نوری', stat2Label: 'دمای میانگین', stat2Val: '+۲۲ °C', stat3Label: 'طول سال', stat3Val: '۲۹۰ روز', stat4Label: 'زیست‌پذیری', stat4Val: 'اقیانوس سراسری' }
  },
  {
    id: 'toi700d', category: 'exoplanet', name: 'تی‌اوآی-۷۰۰ دی (TOI-700 d)', en: 'TOI-700 D // TESS DISCOVERY', type: 'سیاره فراخورشیدی • هم‌اندازه زمین',
    radius: 0.98, distance: 0, position: [74, -22, -38], speed: 0, color: '#2dd4bf',
    habitableStatus: 'کمربند حیات پایدار • ستاره آرام بدون شراره‌های مرگبار',
    physics: { diameterKm: 13600, massEarths: 1.25, gravityG: 1.15 },
    shortDesc: 'نخستین سیاره هم‌اندازه زمین در کمربند حیات که توسط تلسکوپ فضایی TESS ناسا در فاصله ۱۰۱ سال نوری کشف شد.',
    fullArticle: {
      overview: 'برخلاف بسیاری از کوتوله‌های سرخ پرآشوب، ستاره TOI-700 بسیار آرام است و طی ۱۱ ماه رصد مداوم هیچ شراره مرگباری از آن ثبت نشد؛ همین موضوع شانس حفظ اتمسفر روی TOI-700 d را بسیار بالا می‌برد.',
      atmosphereAndStructure: 'این سیاره حدود ۸۶٪ انرژی دریافتی زمین از خورشید را از ستاره خود دریافت می‌کند و هر ۳۷ روز یک‌بار مدار خود را کامل می‌کند.',
      explorationAndFacts: [
        'مدل‌سازی‌های اقلیمی ناسا نشان می‌دهند که جو غنی از دی‌اکسید کربن می‌تواند دمای سطح آن را برای وجود اقیانوس‌های مایع کاملاً مناسب نگه دارد.'
      ]
    },
    stats: { stat1Label: 'فاصله', stat1Val: '۱۰۱.۴ سال نوری', stat2Label: 'دمای تعادلی', stat2Val: '-۴ °C', stat3Label: 'طول سال', stat3Val: '۳۷.۴ روز', stat4Label: 'زیست‌پذیری', stat4Val: 'بسیار امیدوارکننده' }
  },
  {
    id: 'wasp12b', category: 'exoplanet', name: 'واپس-۱۲ بی (WASP-12b)', en: 'WASP-12B // EGG-SHAPED HOT JUPITER', type: 'مشتری داغ در حال بلعیده شدن',
    radius: 1.85, distance: 0, position: [-58, 34, 48], speed: 0, color: '#dc2626',
    habitableStatus: 'جهنم سوزان • در حال بلعیده شدن توسط ستاره مادر',
    physics: { diameterKm: 255000, massEarths: 467, gravityG: 1.2 },
    shortDesc: 'مشتری داغ تخم‌مرغی‌شکل که به قدری به ستاره‌اش نزدیک است که نیروهای جزرومدی در حال پاره‌کردن و بلعیدن آن هستند.',
    fullArticle: {
      overview: 'WASP-12b یکی از تاریک‌ترین سیارات شناخته‌شده است که ۹۴٪ نور مرئی تابیده‌شده به خود را می‌بلعد و شکلی کشیده شبیه به تخم‌مرغ دارد.',
      atmosphereAndStructure: 'دمای سمت روز آن به ۲,۵۰۰ درجه سانتی‌گراد می‌رسد که باعث می‌شود مولکول‌های هیدروژن به اتم‌های منفرد شکسته شوند.',
      explorationAndFacts: [
        'یک سال در WASP-12b تنها ۱.۰۹ روز زمینی (۲۶ ساعت) طول می‌کشد!',
        'این سیاره ظرف ۱۰ میلیون سال آینده به طور کامل توسط ستاره مادرش بلعیده خواهد شد.'
      ]
    },
    stats: { stat1Label: 'فاصله', stat1Val: '۱,۴۱۰ سال نوری', stat2Label: 'دمای سطح', stat2Val: '۲,۵۰۰ °C', stat3Label: 'طول سال', stat3Val: '۲۶ ساعت', stat4Label: 'زیست‌پذیری', stat4Val: 'در حال نابودی' }
  },

  // ================= ایستراگ‌ها و اعماق فضا =================
  {
    id: 'voyager1', category: 'easter_egg', name: 'کاوشگر وویجر ۱', en: 'VOYAGER 1 // INTERSTELLAR', type: 'ایستراگ • فضاپیمای میان‌ستاره‌ای',
    radius: 0.55, distance: 50, orbitalPeriodYears: 400, initialPhase: 0.7, speed: 0.015, color: '#34d399',
    physics: { diameterKm: 0.0037, massEarths: 0.00000000000000000012, gravityG: 0.000001 },
    shortDesc: 'دورترین ساخته دست بشر در کیهان که وارد فضای میان‌ستاره‌ای شده است.',
    fullArticle: {
      overview: 'وویجر ۱ در سال ۱۹۷۷ پرتاب شد و از مرز هلیوپاز عبور کرد تا نخستین سفیر بشریت در فضای میان‌ستاره‌ای باشد.',
      atmosphereAndStructure: 'حامل صفحه طلایی وویجر حاوی صداها، موسیقی‌ها و مختصات تپ‌اخترها برای یافتن محل زمین است.',
      explorationAndFacts: [
        'عکس تاریخی «نقطه آبی کمرنگ» (Pale Blue Dot) را به پیشنهاد کارل سیگن از زمین گرفت.',
        'با سرعت ۱۷ کیلومتر بر ثانیه در حال دور شدن از منظومه شمسی است.'
      ]
    },
    stats: { stat1Label: 'وضعیت', stat1Val: 'فضای میان‌ستاره‌ای', stat2Label: 'پرتاب', stat2Val: '۱۹۷۷ میلادی', stat3Label: 'سرعت', stat3Val: '۶۱,۲۰۰ km/h', stat4Label: 'محموله', stat4Val: 'Golden Record' }
  },
  {
    id: 'dyson_star', category: 'easter_egg', name: 'ستاره با کره دایسون (KIC 8462852)', en: 'DYSON MEGASTRUCTURE // TYPE-II', type: 'ایستراگ • ابرسازه تمدن نوع ۲',
    radius: 2.2, distance: 0, position: [-88, 32, 62], speed: 0, color: '#fbbf24', hasDysonSphere: true,
    physics: { diameterKm: 2200000, massEarths: 476000, gravityG: 22.5 },
    shortDesc: 'ابرسازه فرضی مقیاس کارداشف؛ حلقه‌های کلکتور انرژی که دور یک ستاره ساخته شده‌اند.',
    fullArticle: {
      overview: 'کره دایسون (Dyson Sphere) مفهومی است که توسط فیزیکدان فریمن دایسون در سال ۱۹۶۰ مطرح شد: تمدنی در سطح ۲ مقیاس کارداشف برای تأمین انرژی خود کل ستاره مادر را با کلکتورهای خورشیدی احاطه می‌کند.',
      atmosphereAndStructure: 'کاهش نور غیرعادی و نامنظم ستاره تبی (Tabby’s Star) در داده‌های تلسکوپ کپلر، گمانه‌زنی‌های فراوانی درباره احتمال وجود ابرسازه‌های فضایی برانگیخت.',
      explorationAndFacts: [
        'یک تمدن نوع ۲ کارداشف قادر است تمام انرژی خروجی ستاره خود (حدود ۴×۱۰²⁶ وات) را مهار کند.',
        'چنین ابرسازه‌ای به جای ساخت یک پوسته صلب، به صورت «ازدحام دایسون» (Dyson Swarm) از میلیون‌ها ماهواره در مدارهای متقاطع ساخته می‌شود.'
      ]
    },
    stats: { stat1Label: 'سطح تمدن', stat1Val: 'کارداشف نوع II', stat2Label: 'توان جذبی', stat2Val: '۴×۱۰²⁶ وات', stat3Label: 'طراح تئوری', stat3Val: 'فریمن دایسون', stat4Label: 'نشانه رصدی', stat4Val: 'افت نور نامنظم' }
  },
  {
    id: 'wormhole', category: 'easter_egg', name: 'کرم‌چاله اینشتین-روزن', en: 'WORMHOLE // EINSTEIN-ROSEN BRIDGE', type: 'ایستراگ • تونل فضا-زمان',
    radius: 2.6, distance: 0, position: [108, -32, -68], speed: 0, color: '#38bdf8', isWormhole: true,
    physics: { diameterKm: 100000, massEarths: 1500000, gravityG: 45.0 },
    shortDesc: 'میانبر توپولوژیکی در بافت فضا-زمان که دو نقطه بسیار دور از کیهان را به هم متصل می‌کند.',
    fullArticle: {
      overview: 'پل اینشتین-روزن پاسخی از معادلات نسبیت عام است که دو ناحیه مجزا از فضا-زمان را از طریق یک گلوگاه کروی به یکدیگر پیوند می‌دهد.',
      atmosphereAndStructure: 'برای باز نگه داشتن دهانه یک کرم‌چاله قابل عبور (Traversable Wormhole)، وجود «ماده عجیب» (Exotic Matter) با چگالی انرژی منفی ضروری است.',
      explorationAndFacts: [
        'برخلاف تصور عامه در فیلم‌ها، دهانه یک کرم‌چاله سه‌بعدی به شکل یک دایره تخت نیست، بلکه یک «کره آینه‌ای» است که تصویر کهکشان مقصد را در تمام جهات خم می‌کند!',
        'کرم‌چاله‌ها از نظر تئوری می‌توانند به عنوان ماشین زمان نیز عمل کنند.'
      ]
    },
    stats: { stat1Label: 'مبنای نظری', stat1Val: 'نسبیت عام', stat2Label: 'شرط پایداری', stat2Val: 'انرژی منفی', stat3Label: 'هندسه دهانه', stat3Val: 'کروی (۳D)', stat4Label: 'وضعیت', stat4Val: 'فرضی / ریاضی' }
  },
  {
    id: 'sirius', category: 'deep_space', name: 'ستاره شباهنگ (شعرای یمانی)', en: 'SIRIUS A // ALPHA CMA', type: 'ستاره مخفی • رشته اصلی',
    radius: 2.3, distance: 0, position: [85, 24, -45], speed: 0, color: '#bae6fd',
    physics: { diameterKm: 2380000, massEarths: 686000, gravityG: 19.6 },
    shortDesc: 'درخشان‌ترین ستاره آسمان شب زمین که ۲۵ برابر درخشان‌تر از خورشید می‌درخشد.',
    fullArticle: {
      overview: 'شباهنگ در صورت فلکی سگ بزرگ قرار دارد و در ایران باستان با نام «تیشتَر» (ایزد باران) شناخته می‌شد.',
      atmosphereAndStructure: 'یک سامانه دوتایی شامل یک ستاره سفید-آبی درخشان و یک کوتوله سفید متراکم (شباهنگ B) است.',
      explorationAndFacts: ['دمای سطح آن نزدیک به ۱۰,۰۰۰ کلوین است و در فاصله ۸.۶ سال نوری قرار دارد.']
    },
    stats: { stat1Label: 'فاصله', stat1Val: '۸.۶ سال نوری', stat2Label: 'دما', stat2Val: '۹,۹۴۰ K', stat3Label: 'درخشندگی', stat3Val: '۲۵.۴ خورشید', stat4Label: 'صورت فلکی', stat4Val: 'سگ بزرگ' }
  },
  {
    id: 'betelgeuse', category: 'deep_space', name: 'ستاره ابط‌الجوزا', en: 'BETELGEUSE // ALPHA ORI', type: 'ستاره مخفی • ابرغول سرخ',
    radius: 5.2, distance: 0, position: [92, -18, 72], speed: 0, color: '#ea580c',
    physics: { diameterKm: 1064000000, massEarths: 5500000, gravityG: 0.0005 },
    shortDesc: 'ابرغول سرخ غول‌پیکر در آستانه انفجار ابرنواختری که بزرگ‌تر از مدار مشتری است.',
    fullArticle: {
      overview: 'ابط‌الجوزا شانه راست صورت فلکی شکارچی و یکی از بزرگ‌ترین ستارگان شناخته‌شده است.',
      atmosphereAndStructure: 'حجم آن بیش از ۴۰۰ میلیون برابر خورشید است و سوخت هسته‌ای خود را به پایان رسانده است.',
      explorationAndFacts: ['انفجار ابرنواختری آن در آسمان روز زمین نیز قابل مشاهده خواهد بود.']
    },
    stats: { stat1Label: 'فاصله', stat1Val: '۶۴۰ سال نوری', stat2Label: 'دما', stat2Val: '۳,۵۰۰ K', stat3Label: 'شعاع', stat3Val: '۷۶۴ خورشید', stat4Label: 'وضعیت', stat4Val: 'پیش‌ابرنواختر' }
  },
  {
    id: 'andromeda', category: 'deep_space', name: 'کهکشان آندرومدا (M31)', en: 'ANDROMEDA // NGC 224', type: 'کهکشان مخفی • مارپیچی',
    radius: 9.5, distance: 0, position: [125, 42, -95], speed: 0, color: '#a855f7', coreColor: '#fef08a', isSpiralGalaxy: true,
    physics: { diameterKm: 2080000000000000000, massEarths: 500000000000000000, gravityG: 0.00000001 },
    shortDesc: 'بزرگ‌ترین کهکشان گروه محلی با یک تریلیون ستاره در فاصله ۲.۵ میلیون سال نوری.',
    fullArticle: {
      overview: 'آندرومدا نزدیک‌ترین کهکشان مارپیچی بزرگ به راه شیری و دورترین جرمی است که با چشم غیرمسلح دیده می‌شود.',
      atmosphereAndStructure: 'دارای یک تریلیون ستاره و یک سیاه‌چاله کلان‌جرم با جرم ۱۴۰ میلیون خورشید در مرکز خود است.',
      explorationAndFacts: ['تا ۴.۵ میلیارد سال دیگر با کهکشان راه شیری برخورد و ادغام می‌شود.']
    },
    stats: { stat1Label: 'فاصله', stat1Val: '۲.۵۳M سال نوری', stat2Label: 'ستارگان', stat2Val: '~۱ تریلیون', stat3Label: 'قطر', stat3Val: '۲۲۰,۰۰۰ LY', stat4Label: 'سرعت', stat4Val: '۱۱۰ km/s' }
  }
];

export const METEOR_CATALOG: MeteorItem[] = [
  {
    id: 'chelyabinsk',
    name: 'شهاب‌سنگ چلیابینسک',
    en: 'CHELYABINSK SUPERBOLIDE // 2013',
    rarity: 'common',
    rarityLabel: 'معمولی (Common)',
    color: '#38bdf8',
    origin: 'کمربند اصلی سیارک‌ها (خانواده فلورا)',
    speedInfo: '۱۹.۱۶ کیلومتر بر ثانیه',
    history: 'در ۱۵ فوریه ۲۰۱۳، این شهاب‌سنگ با قطر ۲۰ متر وارد جو زمین بر فراز روسیه شد و در ارتفاع ۳۰ کیلومتری با انرژی معادل ۳۰ بمب اتمی هیروشیما منفجر شد.',
    scientificFact: 'موج انفجار آن شیشه‌های بیش از ۷,۲۰۰ ساختمان را شکست و پرانرژی‌ترین برخورد ثبت‌شده به زمین پس از رویداد تونگوسکا در ۱۹۰۸ بود.'
  },
  {
    id: 'neowise',
    name: 'دنباله‌دار نیووایز',
    en: 'C/2020 F3 (NEOWISE)',
    rarity: 'common',
    rarityLabel: 'معمولی (Common)',
    color: '#38bdf8',
    origin: 'ابر اورت (Oort Cloud)',
    speedInfo: '۶۴ کیلومتر بر ثانیه در حضیض',
    history: 'در مارس ۲۰۲۰ توسط تلسکوپ فضایی WISE کشف شد و در تابستان همان سال با چشم غیرمسلح در آسمان شب زمین دیده می‌شد.',
    scientificFact: 'این دنباله‌دار دو دنباله مجزا داشت: یک دنباله غباری سفید-طلایی و یک دنباله یونی آبی‌رنگ که مستقیماً توسط بادهای خورشیدی شکل گرفته بود.'
  },
  {
    id: 'encke',
    name: 'دنباله‌دار انکه',
    en: '2P/ENCKE // SHORTEST PERIOD',
    rarity: 'common',
    rarityLabel: 'معمولی (Common)',
    color: '#38bdf8',
    origin: 'کمربند کویپر / مدار مشتری',
    speedInfo: '۶۹.۹ کیلومتر بر ثانیه',
    history: 'دومین دنباله‌دار دوره‌ای کشف‌شده در تاریخ پس از هالی که کوتاه‌ترین دوره تناوب مداری را در میان دنباله‌دارهای روشن دارد و هر ۳.۳ سال یک‌بار به دور خورشید می‌چرخد.',
    scientificFact: 'بقایای غباری این دنباله‌دار عامل بارش شهابی سالانه ثوری (Taurids) در پاییز هستند.'
  },
  {
    id: 'barringer',
    name: 'شهاب‌سنگ دره بارینجر (کانیون دیابلو)',
    en: 'CANYON DIABLO // METEOR CRATER',
    rarity: 'common',
    rarityLabel: 'معمولی (Common)',
    color: '#38bdf8',
    origin: 'کمربند اصلی سیارک‌ها',
    speedInfo: '۱۲.۸ کیلومتر بر ثانیه',
    history: 'حدود ۵۰,۰۰۰ سال پیش، یک شهاب‌سنگ آهن-نیکل ۵۰ متری به آریزونا برخورد کرد و دهانه مشهور بارینجر به قطر ۱.۲ کیلومتر را پدید آورد.',
    scientificFact: 'فضانوردان مأموریت‌های آپولو پیش از سفر به ماه، برای تمرین زمین‌شناسی و پیاده‌روی در دهانه‌های برخوردی به این مکان فرستاده می‌شدند.'
  },
  {
    id: 'allende',
    name: 'شهاب‌سنگ آلنده (قدیمی‌ترین سنگ کیهان)',
    en: 'ALLENDE METEORITE // 1969',
    rarity: 'common',
    rarityLabel: 'معمولی (Common)',
    color: '#38bdf8',
    origin: 'سحابی اولیه منظومه شمسی',
    speedInfo: '۱۵ کیلومتر بر ثانیه',
    history: 'در فوریه ۱۹۶۹ در مکزیک سقوط کرد و بیش از ۲ تن از قطعات کندریت کربنی آن جمع‌آوری شد؛ این شهاب‌سنگ «مورد مطالعه‌ترین شهاب‌سنگ تاریخ» لقب گرفته است.',
    scientificFact: 'دانه‌های کلسیم-آلومینیوم درون آلنده ۴.۵۶۷ میلیارد سال عمر دارند و از خودِ کره زمین و تمام سیارات منظومه شمسی قدیمی‌ترند!'
  },
  {
    id: 'hoba',
    name: 'شهاب‌سنگ غول‌پیکر هوبا',
    en: 'HOBA METEORITE // NAMIBIA',
    rarity: 'common',
    rarityLabel: 'معمولی (Common)',
    color: '#38bdf8',
    origin: 'کمربند سیارک‌ها',
    speedInfo: '۱۰ کیلومتر بر ثانیه (ورود کم‌زاویه)',
    history: 'بزرگ‌ترین شهاب‌سنگ یکپارچه شناخته‌شده روی زمین با وزن ۶۰ تن که ۸۰,۰۰۰ سال پیش در نامیبیا فرود آمد و به دلیل شکل تختش دهانه‌ای ایجاد نکرد.',
    scientificFact: 'هوبا بزرگ‌ترین تکه آهن طبیعی روی سطح کره زمین است و به قدری سنگین است که هرگز از محل سقوطش جابه‌جا نشده است.'
  },
  {
    id: 'halley',
    name: 'دنباله‌دار هالی',
    en: '1P/HALLEY // PERIODIC COMET',
    rarity: 'rare',
    rarityLabel: 'کمیاب (Rare)',
    color: '#fbbf24',
    origin: 'کمربند کویپر (Kuiper Belt)',
    speedInfo: '۷۰.۵۶ کیلومتر بر ثانیه',
    history: 'مشهورترین دنباله‌دار تاریخ بشر که هر ۷۵ تا ۷۶ سال یک‌بار به خورشید نزدیک می‌شود. ادموند هالی در سال ۱۷۰۵ با قوانین نیوتن بازگشت آن را پیش‌بینی کرد.',
    scientificFact: 'از سال ۲۴۰ پیش از میلاد تاکنون تمام گذرهای آن ثبت شده‌اند؛ بازگشت بعدی آن در تابستان سال ۲۰۶۱ میلادی رخ خواهد داد.'
  },
  {
    id: 'halebopp',
    name: 'دنباله‌دار هیل-باپ',
    en: 'C/1995 O1 (HALE-BOPP)',
    rarity: 'rare',
    rarityLabel: 'کمیاب (Rare)',
    color: '#fbbf24',
    origin: 'ابر اورت بیرونی',
    speedInfo: '۴۴ کیلومتر بر ثانیه',
    history: 'یکی از درخشان‌ترین دنباله‌دارهای قرن بیستم که به مدت ۱۸ ماه متوالی با چشم غیرمسلح دیده می‌شد و رکورد تاریخی شکست.',
    scientificFact: 'هسته یخی هیل-باپ حدود ۶۰ کیلومتر قطر دارد که تقریباً ۶ برابر بزرگ‌تر از هسته دنباله‌دار هالی است.'
  },
  {
    id: 'shoemaker',
    name: 'دنباله‌دار شومیکر-لوی ۹',
    en: 'D/1993 F2 (SHOEMAKER-LEVY 9)',
    rarity: 'rare',
    rarityLabel: 'کمیاب (Rare)',
    color: '#fbbf24',
    origin: 'به دام افتاده در مدار مشتری',
    speedInfo: '۶۰ کیلومتر بر ثانیه هنگام برخورد',
    history: 'این دنباله‌دار در سال ۱۹۹۲ بر اثر نیروی جزرومدی مشتری به ۲۱ قطعه تقسیم شد و در ژوئیه ۱۹۹۴ مستقیماً به اتمسفر مشتری برخورد کرد.',
    scientificFact: 'این نخستین مشاهده مستقیم برخورد دو جرم منظومه شمسی در تاریخ بشر بود و لکه‌های تیره ناشی از آن از کره زمین هم بزرگ‌تر بودند!'
  },
  {
    id: 'tunguska',
    name: 'شهاب‌سنگ مرموز تونگوسکا',
    en: 'TUNGUSKA EVENT // 1908',
    rarity: 'rare',
    rarityLabel: 'کمیاب (Rare)',
    color: '#fbbf24',
    origin: 'شاخه بتا-ثوری دنباله‌دار انکه',
    speedInfo: '۲۷ کیلومتر بر ثانیه',
    history: 'در ۳۰ ژوئن ۱۹۰۸، انفجاری مهیب در آسمان سیبری روسیه بیش از ۸۰ میلیون درخت را در مساحت ۲,۱۵۰ کیلومتر مربع به صورت شعاعی خواباند.',
    scientificFact: 'انرژی این انفجار حدود ۱۵ مگاتن (هزار برابر بمب هیروشیما) بود اما هیچ دهانه برخوردی روی زمین باقی نگذاشت چون جرم در هوا متلاشی شد.'
  },
  {
    id: 'churyumov',
    name: 'دنباله‌دار ۶۷پی (هدف مأموریت روزتا)',
    en: '67P/CHURYUMOV-GERASIMENKO',
    rarity: 'rare',
    rarityLabel: 'کمیاب (Rare)',
    color: '#fbbf24',
    origin: 'کمربند کویپر',
    speedInfo: '۳۸ کیلومتر بر ثانیه',
    history: 'دنباله‌دار دوپارچه و اردک‌شکلی که در نوامبر ۲۰۱۴ کاوشگر فضایی «روزتا» و سطح‌نشین «فیله» برای نخستین بار در تاریخ روی سطح آن فرود آمدند.',
    scientificFact: 'در جو رقیق این دنباله‌دار اسید آمینه گلایسین و فسفر (عناصر سازنده DNA و حیات) کشف شد.'
  },
  {
    id: 'swifttuttle',
    name: 'دنباله‌دار سوئیفت-تاتل (منشأ برساوشی)',
    en: '109P/SWIFT-TUTTLE',
    rarity: 'rare',
    rarityLabel: 'کمیاب (Rare)',
    color: '#fbbf24',
    origin: 'ابر اورت',
    speedInfo: '۶۰ کیلومتر بر ثانیه',
    history: 'دنباله‌دار غول‌پیکر ۲۶ کیلومتری با دوره تناوب ۱۳۳ سال که منشأ مشهورترین بارش شهابی سالانه زمین یعنی «بارش شهابی برساوشی» در مردادماه است.',
    scientificFact: 'به دلیل جرم بسیار زیاد و مدار متقاطع با زمین، به عنوان خطرناک‌ترین جرم شناخته‌شده برای بشریت در هزاره‌های آینده رصد می‌شود.'
  },
  {
    id: 'alh84001',
    name: 'شهاب‌سنگ مریخی آلن هیلز (ALH 84001)',
    en: 'ALLAN HILLS 84001 // MARTIAN ROCK',
    rarity: 'rare',
    rarityLabel: 'کمیاب (Rare)',
    color: '#fbbf24',
    origin: 'پوسته باستانی سیاره مریخ',
    speedInfo: '۱۵ کیلومتر بر ثانیه',
    history: 'تکه‌ای از سیاره مریخ که ۴ میلیارد سال پیش شکل گرفت، ۱۷ میلیون سال پیش بر اثر برخورد یک سیارک از مریخ به فضا پرتاب شد و ۱۳,۰۰۰ سال پیش در قطب جنوب سقوط کرد.',
    scientificFact: 'در سال ۱۹۹۶ وجود ساختارهای میکروسکوپی کرم‌مانند درون آن جنجال جهانی درباره احتمال کشف فسیل حیات باستانی مریخ به پا کرد.'
  },
  {
    id: 'oumuamua',
    name: 'جرم میان‌ستاره‌ای اومواموا',
    en: '1I/2017 U1 (ʻOUMUAMUA)',
    rarity: 'legendary',
    rarityLabel: 'بسیار نادر (Legendary)',
    color: '#c084fc',
    origin: 'فضای میان‌ستاره‌ای (خارج از منظومه شمسی)',
    speedInfo: '۸۷.۷ کیلومتر بر ثانیه',
    history: 'نخستین جرم شناخته‌شده از خارج از منظومه شمسی که در اکتبر ۲۰۱۷ با سرعت سرسام‌آور از کنار خورشید عبور کرد و برای همیشه منظومه ما را ترک کرد.',
    scientificFact: 'شکل سیگارمانند بسیار کشیده (نسبت طول به عرض ۱۰ به ۱) و شتاب غیرگرانشی مرموز آن بدون داشتن دنباله گازی، دانشمندان را شگفت‌زده کرد.'
  },
  {
    id: 'borisov',
    name: 'دنباله‌دار میان‌ستاره‌ای بوریسوف',
    en: '2I/BORISOV // INTERSTELLAR',
    rarity: 'legendary',
    rarityLabel: 'بسیار نادر (Legendary)',
    color: '#c084fc',
    origin: 'فضای میان‌ستاره‌ای (صورت فلکی ذات‌الکرسی)',
    speedInfo: '۴۲ کیلومتر بر ثانیه در بی‌نهایت',
    history: 'دومین مهمان میان‌ستاره‌ای تاریخ که در اوت ۲۰۱۹ توسط اخترشناس آماتور گنادی بوریسوف کشف شد و نخستین دنباله‌دار واقعی از یک منظومه ستاره‌ای دیگر بود.',
    scientificFact: 'بررسی‌های طیفی نشان داد که این دنباله‌دار سرشار از مونوکسید کربن یخ‌زده است؛ نشانه‌ای از تولد در منطقه‌ای بسیار سرد حول یک ستاره دیگر.'
  },
  {
    id: 'chicxulub',
    name: 'سیارک قاتل دایناسورها (چیکسولوب)',
    en: 'CHICXULUB IMPACTOR // 66 MYA',
    rarity: 'legendary',
    rarityLabel: 'بسیار نادر (Legendary)',
    color: '#c084fc',
    origin: 'بخش بیرونی کمربند اصلی سیارک‌ها',
    speedInfo: '۲۰ کیلومتر بر ثانیه',
    history: '۶۶ میلیون سال پیش، این سیارک ۱۰ تا ۱۵ کیلومتری به شبه‌جزیره یوکاتان برخورد کرد و با ایجاد زمستان هسته‌ای جهانی، باعث انقراض ۷۵٪ گونه‌های زمین از جمله دایناسورها شد.',
    scientificFact: 'انرژی این برخورد معادل ۱۰۰ ترا‌تن TNT (بیش از یک میلیارد برابر بمب‌های هیروشیما و ناکازاکی) بود و دهانه‌ای به قطر ۱۸۰ کیلومتر ساخت.'
  },
  {
    id: 'atlas3i',
    name: 'مهمان میان‌ستاره‌ای 3I/ATLAS',
    en: '3I/ATLAS // C/2025 N1',
    rarity: 'legendary',
    rarityLabel: 'بسیار نادر (Legendary)',
    color: '#c084fc',
    origin: 'قرص ضخیم کهکشان راه شیری',
    speedInfo: '۶۸ کیلومتر بر ثانیه',
    history: 'سومین جرم میان‌ستاره‌ای ثبت‌شده در تاریخ بشر که با مدار هذلولی بسیار پرسرعت از اعماق کهکشان وارد منظومه شمسی شد.',
    scientificFact: 'مدل‌سازی‌های کهکشانی نشان می‌دهند که این جرم ممکن است بیش از ۷ میلیارد سال سن داشته باشد و از خودِ خورشید هم پیرتر باشد!'
  },
  {
    id: 'nemesis',
    name: 'جرم فرضی ابر اورت (نمسیس / تیکه)',
    en: 'HYPOTHETICAL OORT PERTURBER',
    rarity: 'legendary',
    rarityLabel: 'افسانه‌ای / فرضی (Mythic)',
    color: '#c084fc',
    origin: 'مرزهای تاریک ابر اورت (۱.۵ سال نوری)',
    speedInfo: 'مدار ۲۶ میلیون ساله',
    history: 'تئوری اخترفیزیکی درباره وجود یک کوتوله قهوه‌ای یا جرم عظیم پنهان در لبه‌های بیرونی منظومه شمسی که هر ۲۶ میلیون سال یک‌بار دنباله‌دارها را به سمت زمین پرتاب می‌کند.',
    scientificFact: 'اگرچه تلسکوپ WISE وجود ستاره همدم خورشید را رد کرد، اما شواهدی از اجرام جرم‌دار ناشناخته در مدارهای دوردست همچنان در حال بررسی است.'
  }
];