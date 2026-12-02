export type Language = 'fa' | 'en';

// ---------------------------------------------------------------------------
// English is the "source of truth". The Persian dictionary below is typed as
// `Dictionary`, so TypeScript errors if a key is missing in either language.
// ---------------------------------------------------------------------------

const heroAccentEn = 'exceptional digital experiences';
const heroAccentFa = 'تجربه‌های دیجیتال ماندگار';

const en = {
  meta: {
    title: 'NEXORA — Premium Digital Agency',
    description:
      'NEXORA is a premium digital agency crafting websites, web applications, brand identities and digital strategy for ambitious businesses.',
  },
  common: {
    skipToContent: 'Skip to content',
  },
  languageSwitcher: {
    label: 'فارسی',
    aria: 'Switch language to Persian',
  },
  nav: {
    ariaMain: 'Main navigation',
    home: 'Home',
    services: 'Services',
    about: 'About',
    projects: 'Projects',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  hero: {
    eyebrow: 'Premium Digital Agency',
    title: `Turning bold ideas into ${heroAccentEn}.`,
    accent: heroAccentEn,
    description:
      'NEXORA helps ambitious businesses grow through strategic design, modern technology, and exceptional digital experiences.',
    ctaServices: 'Explore Our Services',
    ctaWork: 'View Our Work',
    chips: ['Design', 'Code', 'Strategy'],
    visualLabel: 'Abstract geometric composition with the NEXORA monogram',
  },
  services: {
    eyebrow: 'Services',
    title: 'Everything your digital presence needs',
    description: 'Five focused disciplines, delivered by one cohesive team.',
    items: [
      {
        title: 'Website Development',
        description:
          'Fast, accessible, search-friendly websites engineered with modern frameworks and built to scale.',
      },
      {
        title: 'UI/UX Design',
        description:
          'Research-led interfaces that feel effortless, from the first wireframe to a polished design system.',
      },
      {
        title: 'Web Applications',
        description:
          'Dashboards, portals and platforms with clean architecture and dependable performance.',
      },
      {
        title: 'Digital Branding',
        description:
          'Distinctive identities, from logo and typography to a consistent visual language across every channel.',
      },
      {
        title: 'SEO & Digital Strategy',
        description:
          'Clear roadmaps, technical SEO and content strategy that turn visibility into measurable growth.',
      },
    ],
  },
  about: {
    eyebrow: 'About NEXORA',
    title: 'A modern agency where design and engineering work as one.',
    description:
      'NEXORA is a modern digital agency that pairs strategic thinking with refined design and clean engineering. We work closely with ambitious teams to shape products and brands that feel considered, perform well and grow with the business.',
    strengths: [
      {
        title: 'Strategy first',
        description: 'Every decision starts from your goals and your audience.',
      },
      {
        title: 'Considered design',
        description: 'Minimal, precise visuals with a clear hierarchy.',
      },
      {
        title: 'Clean engineering',
        description: 'Maintainable code, fast pages and accessible markup.',
      },
      {
        title: 'Transparent process',
        description: 'Clear milestones and honest communication throughout.',
      },
    ],
    visualLabels: ['Design', 'Engineering'],
    visualAlt: 'Abstract composition of a circle and a square representing design and engineering',
  },
  statistics: {
    eyebrow: 'By the numbers',
    title: 'Our work in numbers',
    note: 'Illustrative demo figures for portfolio purposes only. They are not real-world achievements.',
    items: [
      { value: 50, suffix: '+', label: 'Projects Completed' },
      { value: 30, suffix: '+', label: 'Happy Clients' },
      { value: 5, suffix: '+', label: 'Years of Experience' },
      { value: 98, suffix: '%', label: 'Client Satisfaction' },
    ],
  },
  projects: {
    eyebrow: 'Selected Work',
    title: 'Concept projects, crafted with care',
    description: 'Three fictional case studies that show our approach to design and engineering.',
    viewProject: 'View Project',
    conceptNote: 'All projects shown here are fictional concepts created for this portfolio.',
    modal: {
      close: 'Close',
      deliverables: 'Deliverables',
      cta: 'Start a similar project',
      fictional: 'Fictional concept project',
    },
    items: [
      {
        title: 'AURORA',
        category: 'Luxury E-commerce',
        description:
          'A refined storefront for a premium jewellery house, focused on editorial product storytelling and a frictionless checkout.',
        alt: 'Mockup of a luxury e-commerce storefront with a featured product and product cards',
        deliverables: ['Storefront UI design', 'Product page system', 'Checkout experience'],
      },
      {
        title: 'VERTEX',
        category: 'Corporate Technology Website',
        description:
          'A confident corporate presence for an engineering firm, turning complex technology into clear, credible messaging.',
        alt: 'Mockup of a corporate technology website with a bar chart and statistic tiles',
        deliverables: ['Information architecture', 'Corporate website', 'Content and CMS structure'],
      },
      {
        title: 'MONO',
        category: 'Creative Branding Studio',
        description:
          'A bold, typographic identity for a creative studio, built around a single monogram and a restrained palette.',
        alt: 'Mockup of a branding studio identity with a monogram, colour swatches and a type specimen',
        deliverables: ['Logo and monogram', 'Typography and colour system', 'Brand guidelines'],
      },
    ],
  },
  process: {
    eyebrow: 'How We Work',
    title: 'A clear path from idea to launch',
    steps: [
      { title: 'Discovery', description: 'We learn your business, your audience and your goals.' },
      {
        title: 'Strategy',
        description: 'We define positioning, scope and a measurable roadmap.',
      },
      { title: 'Design', description: 'We craft the visual language and the interface.' },
      { title: 'Development', description: 'We build with clean, scalable code.' },
      { title: 'Launch', description: 'We release, measure and keep improving.' },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: "Let's build something exceptional",
    description: 'Tell us a little about your project and your goals.',
    demoNotice: 'Demo form: validation runs in your browser and no message is sent.',
    emailLabel: 'Email',
    emailValue: 'hello@nexora.example',
    labels: {
      name: 'Name',
      email: 'Email',
      subject: 'Subject',
      message: 'Message',
    },
    placeholders: {
      name: 'Your full name',
      email: 'name@example.com',
      subject: 'What is this about?',
      message: 'Tell us about your project…',
    },
    submit: 'Send Message',
    formError: 'Please correct the highlighted fields.',
    errors: {
      nameRequired: 'Please enter your name.',
      nameShort: 'Your name must be at least 2 characters.',
      emailRequired: 'Please enter your email address.',
      emailInvalid: 'Please enter a valid email address.',
      subjectRequired: 'Please enter a subject.',
      messageRequired: 'Please write a message.',
      messageShort: 'Your message should be at least 10 characters.',
    },
    success: {
      title: 'Form validated successfully',
      description: 'This is a frontend demo, so your message was not actually sent.',
      reset: 'Fill the form again',
    },
  },
  footer: {
    description:
      'A premium digital agency crafting websites, products and brands for ambitious businesses.',
    navigation: 'Navigation',
    services: 'Services',
    social: 'Social',
    socialNote: 'Placeholder links',
    rights: 'All rights reserved.',
    demoNote: 'NEXORA is a fictional agency created for portfolio purposes.',
    backToTop: 'Back to top',
  },
};

export type Dictionary = typeof en;

const fa: Dictionary = {
  meta: {
    title: 'NEXORA | آژانس دیجیتال پریمیوم',
    description:
      'NEXORA یک آژانس دیجیتال پریمیوم است که برای کسب‌وکارهای جاه‌طلب، وب‌سایت، اپلیکیشن وب، هویت بصری و استراتژی دیجیتال طراحی و توسعه می‌دهد.',
  },
  common: {
    skipToContent: 'پرش به محتوای اصلی',
  },
  languageSwitcher: {
    label: 'English',
    aria: 'تغییر زبان به انگلیسی',
  },
  nav: {
    ariaMain: 'ناوبری اصلی',
    home: 'خانه',
    services: 'خدمات',
    about: 'درباره ما',
    projects: 'نمونه‌کارها',
    contact: 'تماس با ما',
    openMenu: 'باز کردن منو',
    closeMenu: 'بستن منو',
  },
  hero: {
    eyebrow: 'آژانس دیجیتال پریمیوم',
    title: `ایده‌های بزرگ را به ${heroAccentFa} تبدیل می‌کنیم.`,
    accent: heroAccentFa,
    description:
      'NEXORA با طراحی استراتژیک، فناوری‌های مدرن و تجربه‌های دیجیتال استثنایی، به رشد کسب‌وکارهای جاه‌طلب کمک می‌کند.',
    ctaServices: 'خدمات ما را ببینید',
    ctaWork: 'نمونه‌کارها را ببینید',
    chips: ['طراحی', 'توسعه', 'استراتژی'],
    visualLabel: 'ترکیب هندسی انتزاعی همراه با نشان NEXORA',
  },
  services: {
    eyebrow: 'خدمات',
    title: 'هر آنچه حضور دیجیتال شما نیاز دارد',
    description: 'پنج تخصص متمرکز، در یک تیم هماهنگ.',
    items: [
      {
        title: 'توسعه وب‌سایت',
        description:
          'وب‌سایت‌های سریع، قابل‌دسترس و سئوپسند که با فریم‌ورک‌های مدرن ساخته می‌شوند و برای رشد آماده‌اند.',
      },
      {
        title: 'طراحی UI/UX',
        description:
          'رابط‌های کاربری مبتنی بر پژوهش که استفاده از آن‌ها روان است؛ از اولین وایرفریم تا یک سیستم طراحی کامل.',
      },
      {
        title: 'اپلیکیشن‌های وب',
        description: 'داشبورد، پورتال و پلتفرم‌هایی با معماری تمیز و عملکرد قابل‌اتکا.',
      },
      {
        title: 'برندینگ دیجیتال',
        description:
          'هویت بصری متمایز؛ از لوگو و تایپوگرافی تا زبان بصری یکپارچه در تمام کانال‌ها.',
      },
      {
        title: 'سئو و استراتژی دیجیتال',
        description:
          'نقشه‌راه روشن، سئوی فنی و استراتژی محتوا که دیده‌شدن را به رشد قابل‌اندازه‌گیری تبدیل می‌کند.',
      },
    ],
  },
  about: {
    eyebrow: 'درباره NEXORA',
    title: 'آژانسی مدرن که در آن طراحی و مهندسی یکپارچه کار می‌کنند.',
    description:
      'NEXORA یک آژانس دیجیتال مدرن است که تفکر استراتژیک را با طراحی دقیق و مهندسی تمیز ترکیب می‌کند. ما نزدیک با تیم‌های جاه‌طلب کار می‌کنیم تا محصولات و برندهایی بسازیم که حساب‌شده‌اند، خوب عمل می‌کنند و همراه کسب‌وکار رشد می‌کنند.',
    strengths: [
      {
        title: 'ابتدا استراتژی',
        description: 'هر تصمیم از اهداف و مخاطب شما شروع می‌شود.',
      },
      {
        title: 'طراحی حساب‌شده',
        description: 'ظاهری مینیمال و دقیق با سلسله‌مراتب بصری روشن.',
      },
      {
        title: 'مهندسی تمیز',
        description: 'کد قابل‌نگهداری، صفحه‌های سریع و ساختار دسترس‌پذیر.',
      },
      {
        title: 'فرایند شفاف',
        description: 'مراحل مشخص و ارتباط صادقانه در تمام مسیر.',
      },
    ],
    visualLabels: ['طراحی', 'مهندسی'],
    visualAlt: 'ترکیب انتزاعی یک دایره و یک مربع به نشانه‌ی طراحی و مهندسی',
  },
  statistics: {
    eyebrow: 'در یک نگاه',
    title: 'کارنامه ما در اعداد',
    note: 'اعداد نمایشی و صرفاً برای نمونه‌کار هستند و بیانگر دستاوردهای واقعی نیستند.',
    items: [
      { value: 50, suffix: '+', label: 'پروژه تکمیل‌شده' },
      { value: 30, suffix: '+', label: 'مشتری راضی' },
      { value: 5, suffix: '+', label: 'سال تجربه' },
      { value: 98, suffix: '%', label: 'رضایت مشتری' },
    ],
  },
  projects: {
    eyebrow: 'نمونه‌کارها',
    title: 'پروژه‌های مفهومی، ساخته‌شده با دقت',
    description: 'سه مطالعه‌موردی فرضی که رویکرد ما به طراحی و مهندسی را نشان می‌دهد.',
    viewProject: 'مشاهده پروژه',
    conceptNote: 'همه‌ی پروژه‌های این بخش مفهومی و فرضی هستند و برای این نمونه‌کار ساخته شده‌اند.',
    modal: {
      close: 'بستن',
      deliverables: 'خروجی‌ها',
      cta: 'شروع پروژه‌ای مشابه',
      fictional: 'پروژه مفهومی (فرضی)',
    },
    items: [
      {
        title: 'AURORA',
        category: 'فروشگاه آنلاین لوکس',
        description:
          'ویترینی ظریف برای یک برند جواهرات پریمیوم، با تمرکز بر روایت تصویری محصول و فرایند خرید بی‌دغدغه.',
        alt: 'نمونه تصویری از یک فروشگاه آنلاین لوکس با محصول ویژه و کارت‌های محصول',
        deliverables: ['طراحی رابط فروشگاه', 'سیستم صفحه محصول', 'تجربه پرداخت'],
      },
      {
        title: 'VERTEX',
        category: 'وب‌سایت شرکتی فناوری',
        description:
          'حضوری مطمئن برای یک شرکت مهندسی که فناوری پیچیده را به پیام‌هایی روشن و معتبر تبدیل می‌کند.',
        alt: 'نمونه تصویری از وب‌سایت شرکتی فناوری با نمودار میله‌ای و کارت‌های آمار',
        deliverables: ['معماری اطلاعات', 'وب‌سایت شرکتی', 'ساختار محتوا و CMS'],
      },
      {
        title: 'MONO',
        category: 'استودیوی برندینگ خلاق',
        description:
          'هویتی جسور و تایپوگرافیک برای یک استودیوی خلاق، بر پایه‌ی یک مونوگرام و پالت رنگی کم‌حاشیه.',
        alt: 'نمونه تصویری از هویت بصری یک استودیوی برندینگ با مونوگرام، پالت رنگ و نمونه‌ی تایپوگرافی',
        deliverables: ['لوگو و مونوگرام', 'سیستم تایپوگرافی و رنگ', 'راهنمای برند'],
      },
    ],
  },
  process: {
    eyebrow: 'نحوه کار',
    title: 'مسیری روشن از ایده تا راه‌اندازی',
    steps: [
      { title: 'کشف و شناخت', description: 'کسب‌وکار، مخاطب و اهداف شما را می‌شناسیم.' },
      {
        title: 'استراتژی',
        description: 'جایگاه‌یابی، دامنه‌ی کار و نقشه‌راهی قابل‌اندازه‌گیری تعریف می‌کنیم.',
      },
      { title: 'طراحی', description: 'زبان بصری و رابط کاربری را طراحی می‌کنیم.' },
      { title: 'توسعه', description: 'با کدی تمیز و مقیاس‌پذیر می‌سازیم.' },
      { title: 'راه‌اندازی', description: 'منتشر می‌کنیم، اندازه می‌گیریم و بهبود را ادامه می‌دهیم.' },
    ],
  },
  contact: {
    eyebrow: 'تماس',
    title: 'بیایید چیزی استثنایی بسازیم',
    description: 'کمی درباره‌ی پروژه و اهداف خود برای ما بنویسید.',
    demoNotice: 'فرم نمایشی: اعتبارسنجی در مرورگر شما انجام می‌شود و هیچ پیامی ارسال نمی‌شود.',
    emailLabel: 'ایمیل',
    emailValue: 'hello@nexora.example',
    labels: {
      name: 'نام',
      email: 'ایمیل',
      subject: 'موضوع',
      message: 'پیام',
    },
    placeholders: {
      name: 'نام و نام خانوادگی',
      email: 'name@example.com',
      subject: 'موضوع پیام شما',
      message: 'درباره‌ی پروژه‌ی خود بنویسید…',
    },
    submit: 'ارسال پیام',
    formError: 'لطفاً فیلدهای مشخص‌شده را اصلاح کنید.',
    errors: {
      nameRequired: 'لطفاً نام خود را وارد کنید.',
      nameShort: 'نام باید حداقل ۲ نویسه باشد.',
      emailRequired: 'لطفاً ایمیل خود را وارد کنید.',
      emailInvalid: 'لطفاً یک ایمیل معتبر وارد کنید.',
      subjectRequired: 'لطفاً موضوع پیام را وارد کنید.',
      messageRequired: 'لطفاً پیام خود را بنویسید.',
      messageShort: 'پیام شما باید حداقل ۱۰ نویسه باشد.',
    },
    success: {
      title: 'فرم با موفقیت اعتبارسنجی شد',
      description: 'این یک نسخه‌ی نمایشی است و پیام شما در واقع ارسال نشد.',
      reset: 'پر کردن دوباره‌ی فرم',
    },
  },
  footer: {
    description:
      'یک آژانس دیجیتال پریمیوم که برای کسب‌وکارهای جاه‌طلب، وب‌سایت، محصول و برند می‌سازد.',
    navigation: 'ناوبری',
    services: 'خدمات',
    social: 'شبکه‌های اجتماعی',
    socialNote: 'پیوندهای نمایشی',
    rights: 'تمامی حقوق محفوظ است.',
    demoNote: 'NEXORA یک آژانس فرضی است که برای نمونه‌کار ساخته شده است.',
    backToTop: 'بازگشت به بالا',
  },
};

export const translations: Record<Language, Dictionary> = { en, fa };
