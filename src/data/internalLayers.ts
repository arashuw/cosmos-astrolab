import type { CelestialItem } from './cosmosArchive';

export interface InternalLayer {
  name: string;
  en: string;
  radiusRatio: number; // نسبت شعاع به شعاع بیرونی جرم (بین 0.15 تا 0.92)
  color: string;
  temp: string;
  composition: string;
}

export function getInternalLayers(item: CelestialItem): InternalLayer[] {
  // ۱. ابرغول سرخ در پایان عمر (ساختار پوست‌پیازی عناصر سنگین تا هسته آهن)
  if (item.id === 'betelgeuse') {
    return [
      {
        name: 'هسته آهنی غیرهمجوش (Iron Core)',
        en: 'FE-56 INERT CORE',
        radiusRatio: 0.22,
        color: '#ffffff',
        temp: '۳ میلیارد کلوین',
        composition: 'آهن و نیکل متراکم (نقطه پایان همجوشی گرمازا)'
      },
      {
        name: 'پوسته سوزان سیلیکون و اکسیژن',
        en: 'SI / O BURNING SHELL',
        radiusRatio: 0.42,
        color: '#38bdf8',
        temp: '۱.۵ میلیارد کلوین',
        composition: 'همجوشی سیلیکون، گوگرد و اکسیژن'
      },
      {
        name: 'لایه نئون و کربن',
        en: 'NE / C SHELL',
        radiusRatio: 0.64,
        color: '#f59e0b',
        temp: '۶۰۰ میلیون کلوین',
        composition: 'پلاسمای فشرده کربن و نئون'
      },
      {
        name: 'پوشش عظیم همرفتی هیدروژن و هلیوم',
        en: 'CONVECTIVE ENVELOPE',
        radiusRatio: 0.88,
        color: '#ea580c',
        temp: '۳,۵۰۰ کلوین در سطح',
        composition: 'سلول‌های همرفتی غول‌پیکر هیدروژن رقیق'
      }
    ];
  }

  // ۲. ستارگان رشته اصلی (خورشید و شباهنگ)
  if (item.id === 'sun' || item.id === 'sirius' || item.id === 'dyson_star') {
    const isSirius = item.id === 'sirius';
    return [
      {
        name: 'هسته همجوشی هسته‌ای (Core)',
        en: 'FUSION CORE',
        radiusRatio: 0.28,
        color: isSirius ? '#e0f2fe' : '#ffffff',
        temp: isSirius ? '۲۵ میلیون °C' : '۱۵ میلیون °C',
        composition: isSirius ? 'چرخه CNO (تبدیل هیدروژن به هلیوم)' : 'چرخه پروتون-پروتون (۶۰۰ میلیون تن/ثانیه)'
      },
      {
        name: 'منطقه تابشی (Radiative Zone)',
        en: 'RADIATIVE ZONE',
        radiusRatio: 0.65,
        color: isSirius ? '#38bdf8' : '#fbbf24',
        temp: '۲ تا ۷ میلیون °C',
        composition: 'انتقال انرژی با فوتون‌ها (سفر ۱۰۰ هزار ساله نور!)'
      },
      {
        name: 'منطقه همرفتی (Convective Zone)',
        en: 'CONVECTIVE ZONE',
        radiusRatio: 0.90,
        color: isSirius ? '#0284c7' : '#f97316',
        temp: '۵,۵۰۰ تا ۲ میلیون °C',
        composition: 'جریان‌های جوشان پلاسمای یونیزه'
      }
    ];
  }

  // ۳. غول‌های گازی (مشتری، زحل، WASP-12b)
  if (['jupiter', 'saturn', 'wasp12b'].includes(item.id)) {
    return [
      {
        name: 'هسته سنگی-یخی متراکم',
        en: 'DENSE ROCK-ICE CORE',
        radiusRatio: 0.25,
        color: '#fef08a',
        temp: '۲۴,۰۰۰ °C',
        composition: 'سیلیکات‌ها، آهن و یخ‌های فوق‌فشرده (۱۰ تا ۲۰ برابر جرم زمین)'
      },
      {
        name: 'لایه هیدروژن فلزی مایع',
        en: 'LIQUID METALLIC HYDROGEN',
        radiusRatio: 0.72,
        color: '#38bdf8',
        temp: '۱۰,۰۰۰ °C',
        composition: 'هیدروژن رسانای الکتریکی (منشأ میدان مغناطیسی عظیم)'
      },
      {
        name: 'پوشش هیدروژن مولکولی و ابرهای آمونیاک',
        en: 'MOLECULAR HYDROGEN',
        radiusRatio: 0.92,
        color: '#f59e0b',
        temp: '-۱۱۰ °C در ابرهای بالایی',
        composition: 'هیدروژن (۹۰٪)، هلیوم (۱۰٪) و نوارهای طوفانی'
      }
    ];
  }

  // ۴. غول‌های یخی (اورانوس و نپتون)
  if (['uranus', 'neptune'].includes(item.id)) {
    return [
      {
        name: 'هسته سنگی سیلیکاتی',
        en: 'SILICATE-IRON CORE',
        radiusRatio: 0.28,
        color: '#fde047',
        temp: '۵,۰۰۰ °C',
        composition: 'آهن، نیکل و سنگ‌های متراکم'
      },
      {
        name: 'گوشته یخ داغ و باران الماس',
        en: 'HOT IONIC ICE MANTLE',
        radiusRatio: 0.76,
        color: '#22d3ee',
        temp: '۲,۰۰۰ تا ۴,۰۰۰ °C',
        composition: 'سیال فوق‌بحرانی آب، آمونیاک و متان (تولید کریستال الماس)'
      },
      {
        name: 'اتمسفر هیدروژن، هلیوم و متان',
        en: 'METHANE ATMOSPHERE',
        radiusRatio: 0.93,
        color: '#3b82f6',
        temp: '-۲۰۰ °C',
        composition: 'جذب نور قرمز توسط متان و ایجاد رنگ آبی-فیروزه‌ای'
      }
    ];
  }

  // ۵. قمرهای اقیانوسی (اروپا، گانیمد، تیتان، انسلادوس، تریتون)
  if (item.category === 'moon') {
    return [
      {
        name: 'هسته فلزی-سنگی گرم',
        en: 'TIDALLY HEATED CORE',
        radiusRatio: 0.42,
        color: '#f97316',
        temp: '۱,۲۰۰ °C',
        composition: 'آهن و سیلیکات (گرم‌شده توسط اصطکاک جزرومدی)'
      },
      {
        name: 'اقیانوس مایع زیرسطحی',
        en: 'SUBSURFACE LIQUID OCEAN',
        radiusRatio: 0.82,
        color: '#0ea5e9',
        temp: '۰ تا +۴ °C',
        composition: 'آب نمکی مایع (یا مخلوط آب-آمونیاک) مستعد حیات میکروبی'
      },
      {
        name: 'پوسته یخی سخت سطحی',
        en: 'CRUSTAL ICE SHELL',
        radiusRatio: 0.95,
        color: '#e0f2fe',
        temp: '-۱۷۰ °C',
        composition: 'یخ آب منجمد همراه با گسل‌ها و آب‌فشان‌ها'
      }
    ];
  }

  // ۶. سیارات سنگی و ابرزمین‌ها (زمین، مریخ، زهره، عطارد، 55 Cancri e، TRAPPIST-1e و...)
  const isDiamond = item.id === 'cancri55';
  return [
    {
      name: 'هسته داخلی جامد (Inner Core)',
      en: 'SOLID FE-NI CORE',
      radiusRatio: 0.28,
      color: '#ffffff',
      temp: '۵,۴۰۰ °C',
      composition: 'آلیاژ جامد آهن و نیکل تحت فشار ۳.۶ میلیون اتمسفر'
    },
    {
      name: 'هسته خارجی مذاب (Outer Core)',
      en: 'LIQUID OUTER CORE',
      radiusRatio: 0.54,
      color: '#f97316',
      temp: '۴,۰۰۰ °C',
      composition: 'آهن مذاب چرخان (تولیدکننده سپر مغناطیسی سیاره)'
    },
    {
      name: isDiamond ? 'گوشته الماس کریستالی خالص!' : 'گوشته سیلیکاتی (Mantle)',
      en: isDiamond ? 'PURE DIAMOND MANTLE' : 'SILICATE MANTLE',
      radiusRatio: 0.88,
      color: isDiamond ? '#38bdf8' : '#dc2626',
      temp: '۱,۰۰۰ تا ۳,۷۰۰ °C',
      composition: isDiamond
        ? 'لایه ضخیم کربن متبلور و الماس تحت فشار فوق‌العاده'
        : 'سنگ‌های نیمه‌مذاب غنی از منیزیم و آهن'
    }
  ];
}