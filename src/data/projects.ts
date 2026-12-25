/**
 * Central Portfolio Data & Bilingual Copy
 * Edit image paths, contact links, and project details in this single file.
 */

export type Language = 'en' | 'ar';

export type ProjectCategory =
  | 'All'
  | 'Key Visuals'
  | 'Social Media'
  | 'Branding'
  | 'Infographic';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface CaseStudySlide {
  image: string;
  caption?: LocalizedText;
}

export interface CaseStudy {
  id: string;
  index: string;
  client: LocalizedText;
  sector: LocalizedText;
  location: LocalizedText;
  year: string;
  slides: CaseStudySlide[];
  beforeMockVariant: 'meco' | 'virallab';
  beforeLabel: LocalizedText;
  afterLabel: LocalizedText;
  challenge: LocalizedText;
  direction: LocalizedText;
  execution: LocalizedText;
  result: LocalizedText;
  tools: string[];
}

export type PlaceholderVariant =
  | 'mugammar'
  | 'moka'
  | 'elmorzak'
  | 'warthia'
  | 'rabie'
  | 'sedra'
  | 'spiritual';

export interface PortfolioProject {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  client: LocalizedText;
  sector: LocalizedText;
  year: string;
  category: Exclude<ProjectCategory, 'All'>;
  secondaryCategories?: Exclude<ProjectCategory, 'All'>[];
  tags: string[];
  image?: string;
  images?: string[];
  placeholderVariant?: PlaceholderVariant;
  aspectClass?: string;
  featured?: boolean;
  brief: LocalizedText;
  role: LocalizedText;
  deliverables: LocalizedText;
  tools: string[];
}

export interface ExperienceItem {
  id: string;
  company: LocalizedText;
  role: LocalizedText;
  context?: LocalizedText;
  market: LocalizedText;
  type: LocalizedText;
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  items: string[];
}

export interface ServiceItem {
  id: string;
  index: string;
  title: LocalizedText;
  summary: LocalizedText;
  deliverables: LocalizedText;
  bestFor: LocalizedText;
}

export interface ProcessStep {
  id: string;
  index: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface TestimonialItem {
  id: string;
  quote: LocalizedText;
  author: LocalizedText;
  role: LocalizedText;
  company: LocalizedText;
  outcome: LocalizedText;
}

/* -------------------------------------------------------------------------- */
/*  Contact & Profile Links                                                   */
/* -------------------------------------------------------------------------- */
export const PROFILE_CONFIG = {
  brandWordmark: 'ADHAM.',
  portraitImage: '/src/assets/images/regenerated_image_1797745160078.png',
  whatsappUrl: 'https://wa.me/+201117183927',
  email: 'adhamgraphic00@gmail.com',
  behanceUrl: 'https://www.behance.net/AdhamAla',
  baaeedUrl: 'https://baaeed.com/u/Adham_Ala',
  copyrightYear: '2027',
};

/* -------------------------------------------------------------------------- */
/*  Impact Strip Metrics (Full-width row underneath hero split)               */
/* -------------------------------------------------------------------------- */
export const IMPACT_METRICS: { value: string; label: LocalizedText }[] = [
  {
    value: '+5',
    label: {
      en: 'Years Experience',
      ar: 'سنوات من الخبرة',
    },
  },
  {
    value: '20+',
    label: {
      en: 'Brands Served',
      ar: 'علامة تجارية',
    },
  },
  {
    value: '3 Markets',
    label: {
      en: 'Egypt & GCC Markets',
      ar: 'مصر والخليج والأردن',
    },
  },
  {
    value: 'AI + PSD',
    label: {
      en: 'AI + Photoshop Workflow',
      ar: 'سير عمل AI + Photoshop',
    },
  },
];

/* -------------------------------------------------------------------------- */
/*  Interactive Before / After Case Studies                                   */
/* -------------------------------------------------------------------------- */
export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'meco',
    index: '01',
    client: {
      en: 'MECO',
      ar: 'ميكو (MECO)',
    },
    sector: {
      en: 'Real Estate & Engineering Consultancy',
      ar: 'التطوير العقاري والاستشارات الهندسية',
    },
    location: {
      en: 'Riyadh, KSA',
      ar: 'الرياض، السعودية',
    },
    year: '2026',
    // To add more pages to this case study, append another { image, caption } object below:
    slides: [
      {
        image: '/public/assets/aistudio/Adham Alaa --portfolio 22- فايرل لاب.png',
        caption: { en: 'Project Overview', ar: 'نظرة عامة' },
      },
      {
        image: '/assets/aistudio/Adham_Alaa_--Portfolio-13_fac02609.webp',
        caption: { en: 'The Starting Point', ar: 'نقطة البداية' },
      },
      {
        image: '/assets/aistudio/Adham_Alaa_--Portfolio-14_658e5e34.webp',
        caption: { en: 'Moodboard', ar: 'لوحة الإلهام' },
      },
      {
        image: '/assets/aistudio/Adham_Alaa_--Portfolio-15_3c56cc41.webp',
        caption: { en: 'Final Campaign Showcase', ar: 'العرض النهائي للحملة' },
      },
      {
        image: '/assets/aistudio/Adham_Alaa_--Portfolio-16_be06497f.webp',
        caption: { en: 'Final Campaign Showcase', ar: 'العرض النهائي للحملة' },
      },
      {
        image: '/assets/aistudio/Adham_Alaa_--Portfolio-17_7749f682.webp',
        caption: { en: 'Final Campaign Showcase', ar: 'العرض النهائي للحملة' },
      },
      {
        image: '/assets/aistudio/Adham_Alaa_--Portfolio-18_a5d0913c.webp',
        caption: { en: 'Final Campaign Showcase', ar: 'العرض النهائي للحملة' },
      },
    ],
    beforeMockVariant: 'meco',
    beforeLabel: {
      en: 'The Starting Point',
      ar: 'نقطة البداية',
    },
    afterLabel: {
      en: 'Final Direction',
      ar: 'التوجه البصري النهائي',
    },
    challenge: {
      en: 'An inconsistent, text-heavy social feed relying on generic stock visuals that diluted MECO’s engineering authority in Riyadh’s competitive real estate market.',
      ar: 'محتوى رقمي غير متناسق ومزدحم بالنصوص يعتمد على صور جاهزة تقليدية أضعفت حضور ميكو الهندسي وسط المنافسة القوية في سوق العقار بالرياض.',
    },
    direction: {
      en: 'An architectural twilight palette—deep slate shadows, warm amber interior highlights, generous negative space, and disciplined bilingual grid hierarchy.',
      ar: 'هوية بصرية معمارية بإضاءة الغسق تجمع بين ظلال الإردواز العميقة وإضاءة العنبر الدافئة، مع مساحات تنفس مدروسة ونظام شبكي ثنائي اللغة.',
    },
    execution: {
      en: 'Built modular Photoshop key visual templates, refined architectural renders through AI-assisted lighting and realism passes, and standardized carousel systems.',
      ar: 'بناء قوالب مرنة في فوتوشوب، وتطوير المشاهد المعمارية بمعالجة واقعية للإضاءة والتفاصيل عبر أدوات الذكاء الاصطناعي، وتوحيد أنظمة الكاروسيل.',
    },
    result: {
      en: 'A unified, executive-grade social presence positioned directly toward institutional developers, engineering partners, and high-value Riyadh clients.',
      ar: 'حضور بصري موحّد بمستوى تنفيذي يخاطب المطورين العقاريين والشركات الهندسية وكبار العملاء في الرياض بثقة واحترافية.',
    },
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Magnific Spaces', 'Adobe Firefly'],
  },
  {
    id: 'viral-lab',
    index: '02',
    client: {
      en: 'Viral Lab',
      ar: 'فايرال لاب (Viral Lab)',
    },
    sector: {
      en: 'Digital Marketing Agency',
      ar: 'وكالة تسويق رقمي',
    },
    location: {
      en: 'Egypt & GCC',
      ar: 'مصر والخليج',
    },
    year: '2025,2026',
    // To add more pages to this case study, append another { image, caption } object below:
    slides: [
      {
        image: '/assets/aistudio/Adham_Alaa_--Portfolio-04_a124292c.webp',
        caption: { en: 'Project Overview', ar: 'نظرة عامة' },
      },
      {
        image: '/assets/aistudio/Adham_Alaa_--Portfolio-05_b19b2b82.webp',
        caption: { en: 'The Starting Point', ar: 'نقطة البداية' },
      },
      {
        image: '/assets/aistudio/Adham_Alaa_--Portfolio-06_82701135.webp',
        caption: { en: 'Moodboard', ar: 'لوحة الإلهام' },
      },
      {
        image: '/assets/aistudio/Adham_Alaa_--Portfolio-07_5a040430.webp',
        caption: { en: 'Final Campaign Showcase', ar: 'العرض النهائي للحملة' },
      },
      {
        image: '/assets/aistudio/Adham_Alaa_--Portfolio-08_892052dc.webp',
        caption: { en: 'Final Campaign Showcase', ar: 'العرض النهائي للحملة' },
      },
      {
        image: '/assets/aistudio/Adham_Alaa_--Portfolio-09_4e4648eb.webp',
        caption: { en: 'Final Campaign Showcase', ar: 'العرض النهائي للحملة' },
      },
      {
        image: '/assets/aistudio/Adham_Alaa_--Portfolio-10_8850e004.webp',
        caption: { en: 'Final Campaign Showcase', ar: 'العرض النهائي للحملة' },
      },
      {
        image: '/assets/aistudio/Adham_Alaa_--Portfolio-11_51bfa1c2.webp',
        caption: { en: 'Final Campaign Showcase', ar: 'العرض النهائي للحملة' },
      },
    ],
    beforeMockVariant: 'virallab',
    beforeLabel: {
      en: 'The Starting Point',
      ar: 'نقطة البداية',
    },
    afterLabel: {
      en: 'Final Direction',
      ar: 'التوجه البصري النهائي',
    },
    challenge: {
      en: 'Overly bright promotional templates and competing neon accents made the agency blend into ordinary social feeds rather than standing out as a creative partner.',
      ar: 'تصاميم ترويجية مزدحمة بألوان متنافرة جعلت الوكالة تبدو كأي حساب تسويقي تقليدي بدلاً من إبرازها كشريك إبداعي متميز.',
    },
    direction: {
      en: 'High-contrast obsidian studio direction anchored by sculptural glass refraction and disciplined crimson light—shifting from loud promos to curated visual statements.',
      ar: 'توجّه بصري سينمائي داكن يعتمد على انكسارات الزجاج الأسود وشعاع قرمزي دقيق، لتحويل المحتوى من إعلانات صاخبة إلى مشاهد فنية لافتة.',
    },
    execution: {
      en: 'Designed a cohesive campaign series blending custom studio lighting concepts, sharp typographic hierarchy, and AI-enhanced texture compositing for rapid social rollout.',
      ar: 'تصميم سلسلة حملات متكاملة تمزج بين مفهوم إضاءة استوديو مخصص، وتدرج طباعي حاد، ودمج خامات واقعية مدعومة بالذكاء الاصطناعي لسرعة النشر.',
    },
    result: {
      en: 'A bold, unmistakable visual signature that elevated brand perception across agency pitch decks, reels covers, and multi-channel social campaigns.',
      ar: 'بصمة بصرية جريئة ولا تخطئها العين رفعت من قيمة العلامة التجارية في العروض التقديمية، وأغلفة الفيديو، وحملات التواصل الاجتماعي.',
    },
    tools: ['Adobe Photoshop', 'Flow AI'],
  },
];

/* -------------------------------------------------------------------------- */
/*  Filterable Portfolio Gallery (21 Curated Projects)                        */
/* -------------------------------------------------------------------------- */
export const PORTFOLIO_CATEGORIES: { id: ProjectCategory; label: LocalizedText }[] = [
  { id: 'All', label: { en: 'All', ar: 'الكل' } },
  { id: 'Key Visuals', label: { en: 'Key Visuals', ar: 'مشاهد رئيسية' } },
  { id: 'Social Media', label: { en: 'Social Media', ar: 'سوشيال ميديا' } },
  { id: 'Branding', label: { en: 'Branding', ar: 'هوية بصرية' } },
  { id: 'Infographic', label: { en: 'Infographic', ar: 'إنفوجرافيك' } },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'el-ghonemy-coffee',
    title: { en: 'El Ghonemy Coffee', ar: 'بن الغنيمي' },
    subtitle: { en: 'Specialty Roastery Campaign', ar: 'حملة محمصة قهوة مختصة' },
    client: { en: 'El Ghonemy Coffee', ar: 'بن الغنيمي' },
    sector: { en: 'F&B', ar: 'الأغذية والمشروبات' },
    year: '2026',
    category: 'Key Visuals',
    secondaryCategories: ['Social Media'],
    tags: ['Key Visual', 'Social Media', 'Photo Manipulation'],
    image: '/assets/aistudio/Adham_Alaa_--Portfolio-35_aac556f4.webp',
    images: [
      '/assets/aistudio/Adham_Alaa_--Portfolio-35_aac556f4.webp',
      '/assets/aistudio/Adham_Alaa_--Portfolio-52_f129066d.webp',
    ],
    featured: true,
    brief: {
      en: 'Hero launch campaign for a heritage coffee roastery seeking a richer, sensory-driven visual presence across Instagram and outdoor billboards.',
      ar: 'حملة إطلاق رئيسية لمحمصة قهوة عريقة بهدف بناء حضور بصري غني يبرز التفاصيل الحسية للتحميص عبر إنستغرام واللوحات الخارجية.',
    },
    role: {
      en: 'Lead Visual Designer — Concept, Compositing & Art Direction',
      ar: 'مصمم بصري رئيسي — الفكرة، الدمج، والإخراج الفني',
    },
    deliverables: {
      en: '3 Hero Key Visuals, 12 Social Media Posts, Story Cutdowns',
      ar: '٣ مشاهد رئيسية، ١٢ تصميم سوشيال ميديا، ومقاسات ستوري',
    },
    tools: ['Adobe Photoshop', 'Magnific Spaces', 'Adobe Firefly'],
  },
  {
    id: 'extreme-off-road',
    title: { en: 'Extreme Off Road', ar: 'إكستريم أوف رود' },
    subtitle: { en: 'Desert Performance Campaign', ar: 'حملة أداء الطرق الوعرة' },
    client: { en: 'Extreme Off Road', ar: 'إكستريم أوف رود' },
    sector: { en: 'Automotive', ar: 'السيارات' },
    year: '2026',
    category: 'Key Visuals',
    secondaryCategories: ['Social Media'],
    tags: ['Key Visual', 'Campaign', 'Compositing'],
    image: '/src/assets/images/Adham Alaa --portfolio 53 اكستريم Key visual.webp',
    images: [
      '/src/assets/images/Adham Alaa --portfolio 53 اكستريم Key visual.webp',
      '/assets/aistudio/Adham_Alaa_--Portfolio-45_fce61bb6.webp',
    ],
    featured: true,
    brief: {
      en: 'High-impact seasonal campaign engineered to capture desert torque, rugged durability, and twilight motion with realistic sand particle physics.',
      ar: 'حملة موسمية قوية لإبراز قوة الأداء الصحراوي والصلابة في أجواء الغسق مع معالجة واقعية لحركة الرمال والإضاءة.',
    },
    role: {
      en: 'Key Visual Designer — Scene Manipulation & Color Grading',
      ar: 'مصمم مشاهد رئيسية — دمج المشاهد والتلوين السينمائي',
    },
    deliverables: {
      en: 'Launch Key Visual, Paid Ads Suite, Reel Cover System',
      ar: 'مشهد إطلاق رئيسي، مجموعة إعلانات ممولة، وأغلفة ريلز',
    },
    tools: ['Adobe Photoshop', 'Blender', 'Magnific Spaces'],
  },
  {
    id: 'grand-kunafa',
    title: { en: 'Grand Kunafa', ar: 'جراند كنافة' },
    subtitle: { en: 'Artisanal Dessert Visuals', ar: 'مشاهد حلويات فاخرة' },
    client: { en: 'Grand Kunafa', ar: 'جراند كنافة' },
    sector: { en: 'F&B', ar: 'الأغذية والمشروبات' },
    year: '2025',
    category: 'Key Visuals',
    tags: ['Key Visual', 'Food Styling', 'Retouching'],
    image: '/assets/aistudio/Adham_Alaa_--Portfolio-36_bfac4bf3.webp',
    featured: false,
    brief: {
      en: 'Elevated dark-mode culinary direction celebrating crispy golden kunafa textures, warm syrup sheen, and crushed pistachio contrast for Ramadan and peak gifting seasons.',
      ar: 'توجّه بصري فاخر بخلفيات داكنة يبرز قرمشة الكنافة الذهبية ولمعان القطر وتباين الفستق الأخضر لمواسم رمضان والضيافة.',
    },
    role: {
      en: 'Visual Designer — Lighting Direction & Retouching',
      ar: 'مصمم بصري — توجيه الإضاءة والمعالجة الدقيقة',
    },
    deliverables: {
      en: 'Seasonal Key Visuals, Menu Hero Frames, Social Launch Grid',
      ar: 'مشاهد موسمية رئيسية، صور قائمة الطعام، وشبكة إطلاق سوشيال',
    },
    tools: ['Adobe Photoshop', 'Adobe Firefly', 'Flow AI'],
  },
  {
    id: 'mugammar-restaurant',
    title: { en: 'Mugammar Restaurant', ar: 'مطعم مجمّر' },
    subtitle: { en: 'Wood-Fire Grill Social Campaign', ar: 'حملة مطعم مشاوي على الحطب' },
    client: { en: 'Mugammar Restaurant', ar: 'مطعم مجمّر' },
    sector: { en: 'F&B', ar: 'الأغذية والمشروبات' },
    year: '2025',
    category: 'Social Media',
    tags: ['Social Media', 'Campaign', 'Typography'],
    image: '/assets/aistudio/Adham_Alaa_--Portfolio-48_ccb7682e.webp',
    placeholderVariant: 'mugammar',
    brief: {
      en: 'Monthly social media campaign built around glowing charcoal heat, smoky dark palettes, and bold Arabic headline framing designed to stop fast scrolling.',
      ar: 'حملة سوشيال ميديا شهرية مستوحاة من حرارة الجمر وأجواء الدخان الداكنة مع طباعة عربية جريئة تخطف الانتباه أثناء التصفح.',
    },
    role: {
      en: 'Social Media Designer — Grid Direction & Monthly Production',
      ar: 'مصمم سوشيال ميديا — توجيه الشبكة والإنتاج الشهري',
    },
    deliverables: {
      en: '18 Campaign Visuals, Carousel Series, Highlight Covers',
      ar: '١٨ تصميم حملة، سلاسل كاروسيل، وأغلفة أبرز القصص',
    },
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'ChatGPT'],
  },
  {
    id: 'moka',
    title: { en: 'MOKA', ar: 'موكا (MOKA)' },
    subtitle: { en: 'Modern Living Campaign', ar: 'حملة أثاث وتصاميم داخلية' },
    client: { en: 'MOKA Interiors', ar: 'موكا للأثاث والديكور' },
    sector: { en: 'Furniture & Interiors', ar: 'الأثاث والتصميم الداخلي' },
    year: '2025',
    category: 'Social Media',
    tags: ['Social Media', 'Art Direction', 'Layout'],
    image: '/assets/aistudio/Adham_Alaa_--Portfolio-56_18d24d76.webp',
    placeholderVariant: 'moka',
    brief: {
      en: 'Refined editorial social system presenting contemporary furniture collections with architectural spacing, calm warm neutrals, and tactile material focus.',
      ar: 'نظام محتوى بصري راقٍ يعرض مجموعات الأثاث العصري بمساحات معمارية هادئة وتدرجات دافئة تبرز جودة الخامات.',
    },
    role: {
      en: 'Mid-Level Graphic Designer — Campaign Art Direction',
      ar: 'مصمم جرافيك — الإخراج الفني للحملات',
    },
    deliverables: {
      en: 'Collection Lookbook Posts, Showroom Launch Ads, Carousels',
      ar: 'منشورات كولكشن، إعلانات افتتاح المعرض، وتصاميم كاروسيل',
    },
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Magnific Spaces'],
  },
  {
    id: 'el-morzak',
    title: { en: 'El Morzak', ar: 'المرزق' },
    subtitle: { en: 'Architectural Lighting Series', ar: 'حملة إضاءة وديكور حديث' },
    client: { en: 'El Morzak', ar: 'المرزق للإضاءة والديكور' },
    sector: { en: 'Lighting & Decor', ar: 'الإضاءة والديكور' },
    year: '2025',
    category: 'Social Media',
    tags: ['Social Media', 'Lighting Mood', 'Editorial'],
    image: '/assets/aistudio/Adham_Alaa_--Portfolio-51_6f9b632e.webp',
    placeholderVariant: 'elmorzak',
    brief: {
      en: 'Dramatic shadow-and-beam campaign showcasing how architectural pendants and warm accent lamps transform contemporary residential interiors.',
      ar: 'حملة درامية تعتمد على توازن الضوء والظل لإبراز دور وحدات الإضاءة المعمارية في تحويل المساحات السكنية العصرية.',
    },
    role: {
      en: 'Social Media Designer — Visual Concept & Execution',
      ar: 'مصمم سوشيال ميديا — الفكرة البصرية والتنفيذ',
    },
    deliverables: {
      en: 'Social Grid System, Product Spotlight Cards, Seasonal Offers',
      ar: 'نظام شبكة محتوى، بطاقات إبراز المنتجات، وعروض موسمية',
    },
    tools: ['Adobe Photoshop', 'Adobe Firefly', 'DaVinci Resolve'],
  },
  {
    id: 'warthia',
    title: { en: 'Warthia', ar: 'وارثية (Warthia)' },
    subtitle: { en: 'Heritage Luxury Identity', ar: 'هوية بصرية لقطع فاخرة' },
    client: { en: 'Warthia', ar: 'وارثية' },
    sector: { en: 'Luxury Objects', ar: 'المنتجات الفاخرة' },
    year: '2026',
    category: 'Branding',
    tags: ['Visual Identity', 'Branding', 'Luxury'],
    image: '/assets/aistudio/Adham_Alaa_--Portfolio-20_c9996b7a.webp',
    images: [
      '/assets/aistudio/Adham_Alaa_--Portfolio-20_c9996b7a.webp',
      '/assets/aistudio/Adham_Alaa_--Portfolio-21_40d28d90.webp',
    ],
    placeholderVariant: 'warthia',
    brief: {
      en: 'Minimalist monogram and identity system for a luxury objects house blending classical Arabic elegance with restrained modern print proportions.',
      ar: 'شعار رمزي ونظام هوية بصرية لدار مقتنيات فاخرة يمزج بين الأصالة العربية والبساطة المعاصرة في المطبوعات والعبوات.',
    },
    role: {
      en: 'Brand Designer — Identity System & Stationery',
      ar: 'مصمم هويات — نظام الهوية والمطبوعات',
    },
    deliverables: {
      en: 'Primary Mark, Monogram, Brand Guidelines, Packaging Direction',
      ar: 'الشعار الرئيسي، المونوغرام، دليل الهوية، وتوجيه التغليف',
    },
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
  },
  {
    id: 'rabie-al-malqa',
    title: { en: 'Rabie Al Malqa', ar: 'ربيع الملقا' },
    subtitle: { en: 'Riyadh Residential Identity', ar: 'هوية مشروع سكني بالرياض' },
    client: { en: 'Rabie Al Malqa', ar: 'ربيع الملقا' },
    sector: { en: 'Real Estate, Riyadh', ar: 'العقارات، الرياض' },
    year: '2026',
    category: 'Branding',
    tags: ['Visual Identity', 'Real Estate', 'Print'],
    image: '/assets/aistudio/Adham_Alaa_--Portfolio-22_105e450f.webp',
    images: [
      '/assets/aistudio/Adham_Alaa_--Portfolio-22_105e450f.webp',
      '/assets/aistudio/Adham_Alaa_--Portfolio-23_dda9a24d.webp',
    ],
    placeholderVariant: 'rabie',
    brief: {
      en: 'Distinctive visual identity crafted for a premier residential development in Al Malqa, Riyadh—balancing geometric architectural clarity with Gulf market prestige.',
      ar: 'هوية بصرية مميزة لمشروع سكني رائد في حي الملقا بالرياض، توازن بين الوضوح الهندسي وفخامة السوق الخليجي.',
    },
    role: {
      en: 'Brand & Visual Designer — Logo, System & Launch Collateral',
      ar: 'مصمم هويات بصرية — الشعار والنظام والمواد الإطلاقية',
    },
    deliverables: {
      en: 'Brand Identity, Sales Brochure Layout, Site Signage Concepts',
      ar: 'الهوية البصرية، تصميم الكتيب البيعي، ولوحات الموقع',
    },
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Magnific Spaces'],
  },
  {
    id: 'sedra',
    title: { en: 'Sedra', ar: 'سدرة (Sedra)' },
    subtitle: { en: 'Identity & Packaging System', ar: 'هوية بصرية وتصميم تغليف' },
    client: { en: 'Sedra', ar: 'سدرة' },
    sector: { en: 'Consumer Brand, Egypt', ar: 'علامة تجارية، مصر' },
    year: '2024',
    category: 'Branding',
    tags: ['Visual Identity', 'Packaging', 'Egypt'],
    image: '/assets/aistudio/Adham_Alaa_--Portfolio-26_38720e15.webp',
    images: [
      '/assets/aistudio/Adham_Alaa_--Portfolio-26_38720e15.webp',
      '/assets/aistudio/Adham_Alaa_--Portfolio-27_58f88fda.webp',
    ],
    placeholderVariant: 'sedra',
    brief: {
      en: 'Complete identity and tactile packaging architecture designed for shelf distinction, organic clarity, and cohesive e-commerce presentation.',
      ar: 'هوية بصرية متكاملة ونظام تغليف ملموس صُمم ليحقق تميزاً واضحاً على الرفوف وتناسقاً بصرياً في التجارة الإلكترونية.',
    },
    role: {
      en: 'Brand Designer — Identity & Packaging Production',
      ar: 'مصمم هويات — الهوية وإنتاج العبوات',
    },
    deliverables: {
      en: 'Logo Suite, Box & Label Dielines, Brand Color System',
      ar: 'مجموعة الشعارات، قوالب العلب والملصقات، ونظام الألوان',
    },
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Blender'],
  },
  {
    id: 'spiritual-series',
    title: { en: 'Spiritual Series', ar: 'سلسلة روحانية' },
    subtitle: { en: 'Editorial Infographic Visuals', ar: 'تصاميم إنفوجرافيك تحريرية' },
    client: { en: 'Editorial Initiative', ar: 'سلسلة محتوى تحريري' },
    sector: { en: 'Culture & Editorial', ar: 'الثقافة والمحتوى التحريري' },
    year: '2025',
    category: 'Infographic',
    tags: ['Infographic', 'Editorial', 'Arabic Typography'],
    image: '/assets/aistudio/Adham_Alaa_--Portfolio-31_665c6e48.webp',
    placeholderVariant: 'spiritual',
    brief: {
      en: 'A contemplative series of editorial carousels and infographics structuring spiritual reflections into calm, highly readable visual compositions.',
      ar: 'سلسلة تأملية من الكاروسيل والإنفوجرافيك التحريري تحوّل المعاني الروحانية إلى تكوينات بصرية هادئة وسهلة القراءة.',
    },
    role: {
      en: 'Editorial Designer — Information Hierarchy & Arabic Type',
      ar: 'مصمم تحريري — هيكلة المعلومات والخطوط العربية',
    },
    deliverables: {
      en: 'Multi-Slide Infographic Carousels, Quote Plates, Story Series',
      ar: 'شرائح إنفوجرافيك متعددة، لوحات اقتباسات، وسلاسل ستوري',
    },
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'ChatGPT'],
  },
  {
    id: 'cafe-americano',
    title: {
      en: 'Café Americano — Campaign & Teaser',
      ar: 'كافيه أمريكانو — حملة الإطلاق والتشويق',
    },
    subtitle: {
      en: 'Teaser Key Visual & Launch Campaign',
      ar: 'مشهد رئيسي تشويقي وحملة افتتاح',
    },
    client: {
      en: 'Café Americano',
      ar: 'كافيه أمريكانو',
    },
    sector: {
      en: 'Hospitality & Café',
      ar: 'الضيافة والمقاهي',
    },
    year: '2026',
    category: 'Key Visuals',
    secondaryCategories: ['Social Media'],
    tags: ['Key Visual', 'Social Media', 'Hospitality'],
    image: '/assets/aistudio/Adham_Alaa_--Portfolio-37_0b32826f.webp',
    images: [
      '/assets/aistudio/Adham_Alaa_--Portfolio-37_0b32826f.webp',
      '/assets/aistudio/Adham_Alaa_--Portfolio-50_7588c634.webp',
    ],
    featured: true,
    brief: {
      en: 'A cinematic teaser key visual and launch social media campaign combining dramatic crimson drapery, warm sunset tones, and editorial typography to build anticipation for the café opening.',
      ar: 'تصميم Key Visual تشويقي وحملة سوشيال ميديا لإطلاق الكافيه، يجمع بين الأجواء الدافئة والستائر الحمراء والتايبوجرافي التحريري لصناعة ترقّب قوي قبل الافتتاح.',
    },
    role: {
      en: 'Lead Visual Designer — Concept, Compositing & Art Direction',
      ar: 'مصمم بصري رئيسي — الفكرة، الدمج، والإخراج الفني',
    },
    deliverables: {
      en: 'Teaser Key Visual, Launch Countdown Series, Social Media Posts',
      ar: 'مشهد رئيسي تشويقي، سلسلة العد التنازلي للافتتاح، ومنشورات سوشيال ميديا',
    },
    tools: ['Adobe Photoshop', 'AI Workflows', 'Typography'],
  },
  {
    id: 'tarf-real-estate',
    title: {
      en: 'Tarf Real Estate',
      ar: 'ترف للخدمات العقارية',
    },
    subtitle: {
      en: 'Land Investment Social Campaign',
      ar: 'حملة استثمار الأراضي والعقارات',
    },
    client: {
      en: 'Tarf Real Estate Services',
      ar: 'ترف للخدمات العقارية',
    },
    sector: {
      en: 'Real Estate (Jordan)',
      ar: 'العقارات (الأردن)',
    },
    year: '2026',
    category: 'Social Media',
    tags: ['Real Estate', '3D Visuals', 'Jordan'],
    image: '/assets/aistudio/Adham_Alaa_--Portfolio-42_ed14e573.webp',
    brief: {
      en: 'A luxury real estate social media campaign blending deep burgundy and gold tones with conceptual 3D visual metaphors to build trust around land investment opportunities in Jordan.',
      ar: 'حملة سوشيال ميديا عقارية فاخرة تجمع بين درجات البرغندي والذهبي وتكوينات بصرية ثلاثية الأبعاد لتقديم فرص الاستثمار في الأراضي بالأردن بصورة موثوقة وراقية.',
    },
    role: {
      en: 'Visual & Social Media Designer — Art Direction & 3D Concept',
      ar: 'مصمم بصري وسوشيال ميديا — الإخراج الفني والتكوين ثلاثي الأبعاد',
    },
    deliverables: {
      en: 'Campaign Visual Series, Conceptual 3D Posts, Offer Layouts',
      ar: 'سلسلة تصاميم الحملة، بوستات مفاهيمية ثلاثية الأبعاد، وتصاميم العروض',
    },
    tools: ['Adobe Photoshop', 'AI Workflows', '3D Principles'],
  },
  {
    id: 'le-petit-souk',
    title: {
      en: 'Le Petit Souk',
      ar: 'لو بيتي سوق (Le Petit Souk)',
    },
    subtitle: {
      en: 'Custom Wardrobes & Furniture',
      ar: 'تصاميم خزائن وأثاث منزلي مخصص',
    },
    client: {
      en: 'Le Petit Souk',
      ar: 'لو بيتي سوق',
    },
    sector: {
      en: 'Custom Wardrobes & Furniture',
      ar: 'الخزائن المخصصة والأثاث',
    },
    year: '2026',
    category: 'Social Media',
    tags: ['Furniture', 'Interiors'],
    image: '/assets/aistudio/Adham_Alaa_--Portfolio-58_52dd51f9.webp',
    brief: {
      en: 'A warm, modern social media series highlighting custom wardrobe craft, smart storage organization, and refined interior finishes.',
      ar: 'سلسلة تصاميم سوشيال ميديا دافئة وعصرية تبرز جودة الخزائن المخصصة وحلول التنظيم الذكية والتفاصيل الراقية في التشطيب.',
    },
    role: {
      en: 'Social Media Designer — Layout Direction & Color Grading',
      ar: 'مصمم سوشيال ميديا — توجيه التكوين ومعالجة الألوان',
    },
    deliverables: {
      en: 'Social Media Campaign Series, Product Highlight Visuals, Line-Art Callouts',
      ar: 'سلسلة حملة سوشيال ميديا، تصاميم إبراز التفاصيل، ورسوم توضيحية خطية',
    },
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Color Grading'],
  },
  {
    id: 'arhebo-catering',
    title: {
      en: 'Arhebo Catering & Hospitality',
      ar: 'أرحبوا للضيافة والكاترينج',
    },
    subtitle: {
      en: 'Catering & Hospitality Campaign',
      ar: 'حملة ضيافة وولائم متكاملة',
    },
    client: {
      en: 'Arhebo',
      ar: 'أرحبوا للضيافة',
    },
    sector: {
      en: 'Catering & Hospitality (Saudi Arabia)',
      ar: 'الضيافة والكاترينج (السعودية)',
    },
    year: '2026',
    category: 'Social Media',
    tags: ['Hospitality', 'F&B', 'Saudi Arabia'],
    image: '/assets/aistudio/Adham_Alaa_--Portfolio-46_941b0be7.webp',
    brief: {
      en: 'A warm, culturally grounded social media campaign for a Saudi hospitality and catering brand showcasing curated dishes and effortless hosting.',
      ar: 'حملة سوشيال ميديا دافئة لعلامة ضيافة وكاترينج سعودية، تبرز تنوّع المأكولات وسهولة تجهيز العزائم بأسلوب قريب من الذائقة المحلية.',
    },
    role: {
      en: 'Social Media Designer — Visual Concept & Typography',
      ar: 'مصمم سوشيال ميديا — الفكرة البصرية والتايبوجرافي',
    },
    deliverables: {
      en: 'Social Media Campaign Posts, Menu Feature Visuals, Story Templates',
      ar: 'منشورات حملة سوشيال ميديا، تصاميم الأطباق، وقوالب الستوري',
    },
    tools: ['Adobe Photoshop', 'AI Workflows', 'Typography'],
  },
  {
    id: 'mo-practical-carry',
    title: {
      en: 'M&O Practical Carry',
      ar: 'M&O — شنط ومحافظ عملية',
    },
    subtitle: {
      en: 'Lifestyle Product Key Visual',
      ar: 'مشهد رئيسي لمنتجات يومية عملية',
    },
    client: {
      en: 'M&O',
      ar: 'M&O',
    },
    sector: {
      en: 'Bags & Leather Wallets',
      ar: 'الشنط والمحافظ الجلدية',
    },
    year: '2026',
    category: 'Key Visuals',
    tags: ['Lifestyle', 'Product'],
    image: '/assets/aistudio/Adham_Alaa_--Portfolio-34_619d943e.webp',
    brief: {
      en: 'A clean, warm lifestyle key visual showcasing everyday practical bags and wallets with balanced Arabic headline typography.',
      ar: 'Key Visual نظيف ودافئ يبرز عملية وأناقة الشنط والمحافظ اليومية مع توظيف متوازن للتايبوجرافي العربي.',
    },
    role: {
      en: 'Key Visual Designer — Retouching, Grading & Arabic Typography',
      ar: 'مصمم مشاهد رئيسية — المعالجة، التلوين، والتايبوجرافي العربي',
    },
    deliverables: {
      en: 'Hero Lifestyle Key Visual, Social Header Adaptation',
      ar: 'مشهد رئيسي لايف ستايل ومقاسات العرض الرقمية',
    },
    tools: ['Adobe Photoshop', 'Color Grading', 'Arabic Typography'],
  },
  {
    id: 'sard-real-estate',
    title: {
      en: 'SARD Real Estate Consulting',
      ar: 'صرد للاستشارات العقارية (SARD)',
    },
    subtitle: {
      en: 'Al Multaqa Holding Campaign',
      ar: 'حملة مجموعة الملتقى القابضة',
    },
    client: {
      en: 'SARD (Al Multaqa Holding)',
      ar: 'صرد (مجموعة الملتقى القابضة)',
    },
    sector: {
      en: 'Real Estate Consulting (Saudi Arabia)',
      ar: 'الاستشارات العقارية (السعودية)',
    },
    year: '2026',
    category: 'Social Media',
    tags: ['Real Estate', 'Corporate', 'Saudi Arabia'],
    image: '/assets/aistudio/Adham_Alaa_--Portfolio-40_0763c1f6.webp',
    brief: {
      en: 'A strategic navy-and-gold social media campaign developed within Al Multaqa Holding to communicate real estate consulting and investment expertise.',
      ar: 'حملة سوشيال ميديا استراتيجية بألوان الكحلي والذهبي ضمن مجموعة الملتقى القابضة، لإبراز خبرات الاستشارات العقارية واتخاذ القرارات الاستثمارية المدروسة.',
    },
    role: {
      en: 'Mid-Level Graphic Designer — Campaign System & Art Direction',
      ar: 'مصمم جرافيك — نظام الحملة والإخراج الفني',
    },
    deliverables: {
      en: 'Corporate Social Media Series, Investment Insight Carousels',
      ar: 'سلسلة منشورات مؤسسية وتصاميم توعوية للاستثمار العقاري',
    },
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Brand Systems'],
  },
  {
    id: 'tasaru-real-estate',
    title: {
      en: 'TASARU Real Estate Development',
      ar: 'تسارع للتطوير العقاري (TASARU)',
    },
    subtitle: {
      en: 'Al Multaqa Holding Campaign',
      ar: 'حملة مجموعة الملتقى القابضة',
    },
    client: {
      en: 'TASARU (Al Multaqa Holding)',
      ar: 'تسارع (مجموعة الملتقى القابضة)',
    },
    sector: {
      en: 'Real Estate Investment (Saudi Arabia)',
      ar: 'الاستثمار العقاري (السعودية)',
    },
    year: '2026',
    category: 'Social Media',
    tags: ['Real Estate', 'Corporate', 'Saudi Arabia'],
    image: '/assets/aistudio/Adham_Alaa_--Portfolio-41_55448ed5.webp',
    brief: {
      en: 'A bold green visual campaign simplifying real estate evaluation and property development decisions for investors and homebuyers in Saudi Arabia.',
      ar: 'حملة بصرية جريئة باللون الأخضر ضمن مجموعة الملتقى القابضة، لتبسيط قرارات التقييم والاستثمار والتطوير العقاري للجمهور السعودي.',
    },
    role: {
      en: 'Mid-Level Graphic Designer — Visual Concept & Brand Systems',
      ar: 'مصمم جرافيك — الفكرة البصرية وتطبيق الهوية',
    },
    deliverables: {
      en: 'Educational Campaign Posts, Property Evaluation Visuals',
      ar: 'تصاميم حملة توعوية ومشاهد تقييم الفرص العقارية',
    },
    tools: ['Adobe Photoshop', 'AI Workflows', 'Brand Systems'],
  },
  {
    id: 'luna-care',
    title: {
      en: 'Luna Care — Visual Identity & Packaging',
      ar: 'لونا كير — الهوية البصرية والتغليف',
    },
    subtitle: {
      en: 'Personal Care Packaging System',
      ar: 'نظام هوية وتغليف منتجات عناية',
    },
    client: {
      en: 'Luna Care',
      ar: 'لونا كير (Luna Care)',
    },
    sector: {
      en: 'Personal Care Products (Jordan)',
      ar: 'منتجات العناية الشخصية (الأردن)',
    },
    year: '2026',
    category: 'Branding',
    tags: ['Packaging', 'Identity', 'Jordan'],
    image: '/assets/aistudio/Adham_Alaa_--Portfolio-24_9622f818.webp',
    images: [
      '/assets/aistudio/Adham_Alaa_--Portfolio-24_9622f818.webp',
      '/assets/aistudio/Adham_Alaa_--Portfolio-25_ae253825.webp',
    ],
    brief: {
      en: 'A refined soft-lavender and plum visual identity system showcasing product packaging, color palette, typography, and retail applications (product & packaging showcase only).',
      ar: 'نظام هوية بصرية أنيق بدرجات اللافندر والبرغندي الهادئ، يستعرض تصميم العبوات ولوحة الألوان والخطوط وتطبيقات العرض للمنتجات.',
    },
    role: {
      en: 'Brand Designer — Packaging Direction & Visual System',
      ar: 'مصمم هويات — توجيه التغليف وبناء النظام البصري',
    },
    deliverables: {
      en: 'Packaging Showcase, Color Palette System, Retail & Digital Mockups',
      ar: 'استعراض العبوات، لوحة الألوان، وتطبيقات العرض الرقمية والمطبوعة',
    },
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Packaging Mockups'],
  },
  {
    id: 'editorial-arabic-infographics',
    title: {
      en: 'Editorial Arabic Infographics',
      ar: 'سلسلة إنفوجرافيك عربي تحريرية',
    },
    subtitle: {
      en: 'Vertical Storytelling Infographic Trio',
      ar: 'ثلاثية إنفوجرافيك قصصي عمودي',
    },
    client: {
      en: 'Personal Editorial Series',
      ar: 'سلسلة تحريرية خاصة',
    },
    sector: {
      en: 'Editorial & Information Design',
      ar: 'المحتوى التحريري وتصميم المعلومات',
    },
    year: '2026',
    category: 'Infographic',
    tags: ['Editorial', 'Arabic Typography'],
    image: '/assets/aistudio/Adham_Alaa_--Portfolio-29_cfbadc84.webp',
    images: [
      '/assets/aistudio/Adham_Alaa_--Portfolio-29_cfbadc84.webp',
      '/assets/aistudio/Adham_Alaa_--Portfolio-30_263f442b.webp',
    ],
    brief: {
      en: "A curated trio of vertical Arabic infographics ('Kingdom of Bees', 'A Sound You Can See', and 'Drops of Rain') blending moody storytelling visuals with structured information hierarchy.",
      ar: 'سلسلة إنفوجرافيك عربي (مملكة النحل، صوت يُرى، قطرات لا تكافئ قعراً من الغيث) تدمج السرد البصري الدافئ مع تنظيم واضح للمعلومات.',
    },
    role: {
      en: 'Editorial Designer — Information Hierarchy & Arabic Type',
      ar: 'مصمم تحريري — هيكلة المعلومات والخطوط العربية',
    },
    deliverables: {
      en: '3 Vertical Editorial Infographics, Custom Visual Compositions',
      ar: '٣ تصاميم إنفوجرافيك تحريرية عمودية بتكوينات بصرية مخصصة',
    },
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Arabic Typography'],
  },
  {
    id: 'vital-dose',
    title: {
      en: 'Vital Dose',
      ar: 'فايتل دوز (Vital Dose)',
    },
    subtitle: {
      en: 'Beverages & Seasonal Social Campaign',
      ar: 'حملة مشروبات باردة وحلويات موسمية',
    },
    client: {
      en: 'Vital Dose',
      ar: 'فايتل دوز',
    },
    sector: {
      en: 'Beverages & Café',
      ar: 'المشروبات والمقاهي',
    },
    year: '2026',
    category: 'Social Media',
    tags: ['F&B', 'Beverages'],
    image: '/assets/aistudio/Adham_Alaa_--Portfolio-49_fa8cfef4.webp',
    brief: {
      en: 'A crisp, energetic blue-and-white social media campaign highlighting refreshing cold beverages, desserts, and seasonal Ramadan offerings.',
      ar: 'حملة سوشيال ميديا منعشة بدرجات الأزرق والأبيض تبرز المشروبات الباردة والحلويات والعروض الموسمية.',
    },
    role: {
      en: 'Social Media Designer — Campaign Design & Color Grading',
      ar: 'مصمم سوشيال ميديا — تصميم الحملة ومعالجة الألوان',
    },
    deliverables: {
      en: 'Product Spotlight Posts, Ramadan Seasonal Visuals, Grid Layouts',
      ar: 'بوستات إبراز المنتجات، تصاميم رمضانية موسمية، وتنسيق الشبكة',
    },
    tools: ['Adobe Photoshop', 'Color Grading', 'Campaign Design'],
  },
  {
    id: 'marjan-seafood',
    title: {
      en: 'Marjan Seafood',
      ar: 'مطعم مرجان للمأكولات البحرية',
    },
    subtitle: {
      en: 'Seafood & Ramadan Social Campaign',
      ar: 'حملة مأكولات بحرية وعروض رمضان',
    },
    client: {
      en: 'Marjan Seafood',
      ar: 'مرجان للمأكولات البحرية',
    },
    sector: {
      en: 'Restaurant (Egypt)',
      ar: 'المطاعم (مصر)',
    },
    year: '2026',
    category: 'Social Media',
    tags: ['F&B', 'Ramadan', 'Egypt'],
    image: '/assets/aistudio/Adham_Alaa_--Portfolio-47_34ba966e.webp',
    brief: {
      en: 'A vibrant, appetizing social media campaign featuring freshly prepared seafood combos and seasonal Ramadan offers.',
      ar: 'حملة سوشيال ميديا حيوية وشهية لمطعم مرجان تبرز وجبات المأكولات البحرية والعروض الموسمية في رمضان.',
    },
    role: {
      en: 'Visual & Social Media Designer — Compositing & Food Advertising',
      ar: 'مصمم بصري وسوشيال ميديا — الدمج وإعلانات الأغذية',
    },
    deliverables: {
      en: 'Combo Campaign Posts, Ramadan Offer Frames, Social Banners',
      ar: 'منشورات الوجبات والعروض الرمضانية ولافتات السوشيال ميديا',
    },
    tools: ['Adobe Photoshop', 'Compositing', 'Food Advertising'],
  },
];

/* -------------------------------------------------------------------------- */
/*  Experience Timeline (7 Roles)                                             */
/* -------------------------------------------------------------------------- */
export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'al-multaqa',
    company: { en: 'Al Multaqa Holding', ar: 'مجموعة الملتقى القابضة' },
    role: { en: 'Mid-Level Graphic Designer', ar: 'مصمم جرافيك (Mid-Level)' },
    context: { en: 'MECO, SARD, TASARU', ar: 'ميكو، سرد، تسارع' },
    market: { en: 'Saudi Arabia', ar: 'السعودية' },
    type: { en: 'Holding Group', ar: 'مجموعة قابضة' },
  },
  {
    id: '01-worth',
    company: { en: '01 Worth', ar: '01 Worth' },
    role: { en: 'Mid-Level Graphic Designer', ar: 'مصمم جرافيك (Mid-Level)' },
    market: { en: 'Regional Agency', ar: 'وكالة إقليمية' },
    type: { en: 'Creative Agency', ar: 'وكالة إبداعية' },
  },
  {
    id: 'non-stop',
    company: { en: 'Non Stop', ar: 'Non Stop' },
    role: { en: 'Mid-Level Graphic Designer', ar: 'مصمم جرافيك (Mid-Level)' },
    market: { en: 'Jordan & GCC', ar: 'الأردن والخليج' },
    type: { en: 'Marketing Agency', ar: 'وكالة تسويق' },
  },
  {
    id: 'viral-lab-exp',
    company: { en: 'Viral Lab', ar: 'فايرال لاب (Viral Lab)' },
    role: { en: 'Mid-Level Graphic Designer', ar: 'مصمم جرافيك (Mid-Level)' },
    market: { en: 'Egypt & GCC', ar: 'مصر والخليج' },
    type: { en: 'Digital Agency', ar: 'وكالة رقمية' },
  },
  {
    id: 'sonaa-elmnow',
    company: { en: 'Sonaa Elmnow', ar: 'صناع المنو' },
    role: { en: 'Media Team Leader', ar: 'قائد فريق الميديا' },
    market: { en: 'Egypt', ar: 'مصر' },
    type: { en: 'Leadership', ar: 'إدارة فريق' },
  },
  {
    id: 'masters-way',
    company: { en: 'Masters Way Gym', ar: 'Masters Way Gym' },
    role: { en: 'Graphic Designer', ar: 'مصمم جرافيك' },
    market: { en: 'Egypt', ar: 'مصر' },
    type: { en: 'Fitness Brand', ar: 'علامة رياضية' },
  },
  {
    id: 'freelance',
    company: { en: 'Freelance', ar: 'عمل حر (Freelance)' },
    role: { en: 'Mid-Level Graphic Designer', ar: 'مصمم جرافيك (Mid-Level)' },
    market: { en: 'Egypt, KSA & Jordan', ar: 'مصر، السعودية والأردن' },
    type: { en: 'Independent', ar: 'مستقل' },
  },
];

/* -------------------------------------------------------------------------- */
/*  Grouped Skill Tags                                                        */
/* -------------------------------------------------------------------------- */
export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'core',
    title: { en: 'Core', ar: 'المهارات الأساسية' },
    items: [
      'Social Media Design',
      'Key Visuals',
      'Photo Manipulation',
      'Branding',
      'Typography',
      'Video Editing',
    ],
  },
  {
    id: 'software',
    title: { en: 'Software', ar: 'البرامج والأدوات' },
    items: [
      'Adobe Photoshop',
      'Adobe Illustrator',
      'DaVinci Resolve',
      'CapCut',
      'Blender',
      'After Effects',
    ],
  },
  {
    id: 'ai',
    title: { en: 'AI Workflow', ar: 'سير عمل الذكاء الاصطناعي' },
    items: ['Adobe Firefly', 'Magnific Spaces', 'Flow AI', 'ChatGPT'],
  },
];

/* -------------------------------------------------------------------------- */
/*  Services & How We Work Process                                            */
/* -------------------------------------------------------------------------- */
export const SERVICES: ServiceItem[] = [
  {
    id: 'social-campaigns',
    index: '01',
    title: {
      en: 'Social Media Campaigns',
      ar: 'حملات السوشيال ميديا',
    },
    summary: {
      en: 'Monthly content systems, launch campaigns, and cohesive carousel grids built for high recall and consistent Arabic/English typography.',
      ar: 'أنظمة محتوى شهرية، حملات إطلاق، وتصاميم كاروسيل متماسكة بهوية بصرية واضحة وتدرج طباعي عربي وإنجليزي متقن.',
    },
    deliverables: {
      en: 'Campaign grids, ad creatives, story adaptations & reel covers',
      ar: 'شبكات محتوى، إعلانات ممولة، مقاسات ستوري، وأغلفة ريلز',
    },
    bestFor: {
      en: 'Agencies, F&B, Retail & Real Estate',
      ar: 'الوكالات، المطاعم، التجزئة، والعقارات',
    },
  },
  {
    id: 'key-visuals',
    index: '02',
    title: {
      en: 'Key Visuals & AI Compositing',
      ar: 'المشاهد الرئيسية والدمج المدعوم بالذكاء الاصطناعي',
    },
    summary: {
      en: 'Scroll-stopping hero frames combining Photoshop manipulation, studio lighting logic, and realistic AI-assisted textures with strict brand consistency.',
      ar: 'مشاهد رئيسية لافتة تجمع بين الدمج الاحترافي في فوتوشوب وإضاءة استوديو واقعية مع تسريع مدعوم بالذكاء الاصطناعي يحافظ على اتساق الهوية.',
    },
    deliverables: {
      en: 'Hero launch visuals, OOH/billboard masters & retouching passes',
      ar: 'تصاميم الإطلاق الرئيسية، اللوحات الخارجية، والمعالجة الدقيقة',
    },
    bestFor: {
      en: 'Product Launches & Seasonal Campaigns',
      ar: 'إطلاق المنتجات والحملات الموسمية',
    },
  },
  {
    id: 'brand-identity',
    index: '03',
    title: {
      en: 'Visual Identity & Packaging',
      ar: 'الهويات البصرية وتصميم التغليف',
    },
    summary: {
      en: 'Distinctive logos, typographic systems, and tactile packaging direction tailored to stand out in competitive Egypt, Saudi Arabia, and Jordan markets.',
      ar: 'شعارات مميزة، أنظمة طباعة، وتوجيه تغليف ملموس مصمم ليبرز وسط المنافسة في أسواق مصر والسعودية والأردن.',
    },
    deliverables: {
      en: 'Primary mark, brand guide, stationery & packaging mockups',
      ar: 'الشعار الرئيسي، دليل الهوية، المطبوعات، ونماذج التغليف',
    },
    bestFor: {
      en: 'New Ventures & Brand Repositioning',
      ar: 'المشاريع الجديدة وإعادة بناء الهوية',
    },
  },
];

export const WORK_PROCESS: ProcessStep[] = [
  {
    id: 'discover',
    index: '01',
    title: { en: 'Brief & Audit', ar: 'فهم المشروع والتحليل' },
    description: {
      en: 'Align on campaign goals, target audience, platform formats, and existing visual gaps before opening Photoshop.',
      ar: 'تحديد أهداف الحملة والجمهور المستهدف والمنصات ونقاط الضعف البصرية الحالية قبل بدء التنفيذ.',
    },
  },
  {
    id: 'direction',
    index: '02',
    title: { en: 'Visual Direction', ar: 'التوجّه البصري' },
    description: {
      en: 'Set a clear lighting mood, color hierarchy, and typographic anchor so every asset speaks with one voice.',
      ar: 'بناء أسلوب واضح للإضاءة والألوان والخطوط لضمان أن كل تصميم يعكس صوت العلامة التجارية.',
    },
  },
  {
    id: 'craft',
    index: '03',
    title: { en: 'Craft & AI Production', ar: 'التنفيذ والإنتاج الواقعي' },
    description: {
      en: 'Execute high-detail compositing, vector precision, and controlled AI-assisted passes for believable realism and speed.',
      ar: 'تنفيذ الدمج الدقيق والرسوم المتجهة مع معالجة واقعية مدعومة بالذكاء الاصطناعي لسرعة وجودة عالية.',
    },
  },
  {
    id: 'deliver',
    index: '04',
    title: { en: 'Refinement & Delivery', ar: 'المراجعة والتسليم' },
    description: {
      en: 'Deliver crisp, organized source files and platform-ready exports sized cleanly for feeds, stories, ads, and print.',
      ar: 'تسليم ملفات منظمة ومقاسات جاهزة للنشر عبر المنصات، القصص، الإعلانات الممولة، والطباعة.',
    },
  },
];

/* -------------------------------------------------------------------------- */
/*  Client Testimonials — Replace sample names/quotes with verified feedback  */
/* -------------------------------------------------------------------------- */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-meco',
    quote: {
      en: 'Adham transformed our fragmented social grid into a disciplined architectural presence that finally matches our engineering reputation in Riyadh.',
      ar: 'حوّل أدهم حساباتنا من محتوى متفرق إلى حضور بصري معماري منضبط يعكس بالفعل مكانتنا الهندسية في سوق الرياض.',
    },
    author: { en: 'Marketing Team', ar: 'فريق التسويق' },
    role: { en: 'Real Estate & Engineering', ar: 'العقارات والاستشارات الهندسية' },
    company: { en: 'MECO · Riyadh', ar: 'ميكو · الرياض' },
    outcome: {
      en: 'Unified executive visual direction across Riyadh campaigns',
      ar: 'توجّه بصري موحّد بمستوى تنفيذي عبر حملات الرياض',
    },
  },
  {
    id: 't-ghonemy',
    quote: {
      en: 'The key visuals gave our product launch a genuine studio feel—rich textures, believable lighting, and fast turnaround across every social size.',
      ar: 'المشاهد الرئيسية منحت إطلاق منتجاتنا إحساس استوديو حقيقي—خامات غنية وإضاءة واقعية وسرعة في تسليم كل المقاسات.',
    },
    author: { en: 'Brand Lead', ar: 'مسؤول العلامة التجارية' },
    role: { en: 'F&B & Specialty Coffee', ar: 'الأغذية والمشروبات' },
    company: { en: 'El Ghonemy Coffee', ar: 'بن الغنيمي' },
    outcome: {
      en: 'Cohesive launch suite spanning hero key visuals & lifestyle posts',
      ar: 'حملة إطلاق متكاملة بين المشاهد الرئيسية ومنشورات اللايف ستايل',
    },
  },
  {
    id: 't-virallab',
    quote: {
      en: 'Reliable, fast on revisions, and sharp with art direction. He blends AI acceleration with classic Photoshop craft better than most designers we worked with.',
      ar: 'ملتزم بالمواعيد، سريع في التعديلات، ورؤيته الفنية حادة. يجمع بين سرعة الذكاء الاصطناعي وإتقان فوتوشوب باحترافية عالية.',
    },
    author: { en: 'Creative Management', ar: 'إدارة الإبداع' },
    role: { en: 'Digital Marketing Agency', ar: 'وكالة تسويق رقمي' },
    company: { en: 'Viral Lab · Egypt & GCC', ar: 'فايرال لاب · مصر والخليج' },
    outcome: {
      en: 'Consistent agency-grade output across pitch decks & campaigns',
      ar: 'مخرجات احترافية متسقة في العروض التقديمية والحملات',
    },
  },
];

export const BRIEF_SERVICE_OPTIONS: LocalizedText[] = [
  { en: 'Social Media Campaign / Retainer', ar: 'حملة سوشيال ميديا / عقد شهري' },
  { en: 'Key Visuals & Product Launch', ar: 'مشاهد رئيسية وإطلاق منتج' },
  { en: 'Visual Identity & Packaging', ar: 'هوية بصرية وتصميم تغليف' },
  { en: 'Full-Time / Remote Design Role', ar: 'فرصة عمل عن بُعد / دوام كامل' },
];

/* -------------------------------------------------------------------------- */
/*  UI Copy Dictionary                                                        */
/* -------------------------------------------------------------------------- */
export const UI_COPY = {
  nav: {
    work: { en: 'Work', ar: 'الأعمال' },
    caseStudies: { en: 'Case Studies', ar: 'دراسات الحالة' },
    services: { en: 'Services', ar: 'الخدمات' },
    about: { en: 'About', ar: 'عني' },
    contact: { en: 'Contact', ar: 'تواصل' },
    letsTalk: { en: "Let's Talk", ar: 'ابدأ مشروعك' },
    langToggle: { en: 'AR', ar: 'EN' },
    langToggleAria: { en: 'Switch language to Arabic', ar: 'تبديل اللغة إلى الإنجليزية' },
  },
  hero: {
    availability: {
      en: 'Available for Remote Roles & Brand Projects',
      ar: 'متاح للعمل عن بُعد ومشاريع العلامات التجارية',
    },
    headline: {
      en: 'Brand & Visual Designer',
      ar: 'مصمم جرافيك وهويات بصرية',
    },
    subline: {
      en: '+5 years crafting scroll-stopping Social Media Campaigns, Key Visuals, and Visual Identities—blending Adobe Photoshop & Illustrator craft with realistic AI workflows.',
      ar: 'أكثر من ٥ سنوات في تصميم حملات السوشيال ميديا، المشاهد الرئيسية، والهويات البصرية—بدمج احترافية فوتوشوب وإليستريتور مع سير عمل ذكاء اصطناعي واقعي ومتسق.',
    },
    ctaPrimary: {
      en: 'Explore Selected Work',
      ar: 'استكشف الأعمال المختارة',
    },
    ctaWhatsapp: {
      en: 'Direct WhatsApp',
      ar: 'تواصل عبر واتساب',
    },
    portraitCaption: {
      en: 'Adham Elsadek · Egypt & GCC',
      ar: 'أدهم الصادق · مصر والخليج',
    },
  },
  marquee: {
    items: {
      en: [
        'Key Visuals',
        'Social Media Campaigns',
        'Visual Identities',
        'Photo Manipulation',
        'AI-Assisted Direction',
        'Egypt · KSA · Jordan',
      ],
      ar: [
        'مشاهد رئيسية',
        'حملات السوشيال ميديا',
        'الهويات البصرية',
        'الدمج والتلاعب بالصور',
        'إخراج مدعوم بالذكاء الاصطناعي',
        'مصر · السعودية · الأردن',
      ],
    },
  },
  caseStudies: {
    kicker: {
      en: 'Visual Transformation',
      ar: 'التحول البصري',
    },
    title: {
      en: 'Before & After Case Studies',
      ar: 'دراسات حالة قبل وبعد',
    },
    subtitle: {
      en: 'Drag the handle horizontally to compare the original social presence with the redesigned visual direction.',
      ar: 'اسحب المؤشر أفقياً للمقارنة بين الحضور الرقمي السابق والتوجّه البصري الجديد.',
    },
    editPreviewOn: { en: 'Exit Edit Preview', ar: 'إنهاء وضع المعاينة' },
    editPreviewOff: { en: 'Edit Preview', ar: 'معاينة صورك' },
    resetImages: { en: 'Reset Images', ar: 'استعادة الافتراضي' },
    dropHint: { en: 'Drop image or click to swap', ar: 'اسحب صورة أو اضغط للاستبدال' },
    swapBefore: { en: 'Swap Before', ar: 'تغيير قبل' },
    swapAfter: { en: 'Swap After', ar: 'تغيير بعد' },
    labels: {
      challenge: { en: 'Challenge', ar: 'التحدي' },
      direction: { en: 'Direction', ar: 'التوجّه البصري' },
      execution: { en: 'Execution', ar: 'التنفيذ' },
      result: { en: 'Result', ar: 'النتيجة' },
    },
  },
  gallery: {
    kicker: { en: 'Selected Archive', ar: 'أرشيف مختار' },
    title: { en: 'Portfolio Gallery', ar: 'معرض الأعمال' },
    subtitle: {
      en: 'Curated commercial campaigns, key visuals, and brand identities produced across F&B, real estate, automotive, and luxury sectors.',
      ar: 'مجموعة مختارة من الحملات التجارية والمشاهد الرئيسية والهويات البصرية في قطاعات الأغذية والعقارات والسيارات والفخامة.',
    },
    emptyState: {
      en: 'No projects found in this category.',
      ar: 'لا توجد مشاريع في هذا التصنيف حالياً.',
    },
    viewProject: { en: 'View Case', ar: 'عرض المشروع' },
    swapImage: { en: 'Swap Image', ar: 'تبديل الصورة' },
  },
  services: {
    kicker: { en: 'How I Help Brands', ar: 'الخدمات وطريقة العمل' },
    title: { en: 'Services & Process', ar: 'الخدمات ومراحل التنفيذ' },
    subtitle: {
      en: 'Clear deliverables, reliable turnarounds, and a structured workflow built for remote teams and fast-moving regional brands.',
      ar: 'مخرجات واضحة، التزام بالمواعيد، ومنهجية عمل منظمة تناسب الفرق عن بُعد والعلامات التجارية الطموحة.',
    },
    deliverablesLabel: { en: 'Deliverables', ar: 'المخرجات' },
    bestForLabel: { en: 'Best For', ar: 'الأنسب لـ' },
    processTitle: { en: 'How We Work', ar: 'خطوات العمل' },
    ctaPrompt: { en: 'Discuss a project', ar: 'ناقش مشروعك' },
  },
  testimonials: {
    kicker: { en: 'Client Perspectives', ar: 'آراء العملاء والنتائج' },
    title: { en: 'Trusted Across Regional Markets', ar: 'ثقة ممتدة في الأسواق الإقليمية' },
    subtitle: {
      en: 'Selected feedback from real estate, F&B, and agency collaborations across Egypt, Saudi Arabia, and Jordan.',
      ar: 'مقتطفات من تجارب التعاون في قطاعات العقارات والأغذية والوكالات في مصر والسعودية والأردن.',
    },
    outcomeLabel: { en: 'Outcome', ar: 'الأثر' },
  },
  lightbox: {
    close: { en: 'Close', ar: 'إغلاق' },
    previous: { en: 'Previous', ar: 'السابق' },
    next: { en: 'Next', ar: 'التالي' },
    brief: { en: 'Project Brief', ar: 'نبذة عن المشروع' },
    role: { en: 'Role', ar: 'الدور' },
    deliverables: { en: 'Deliverables', ar: 'المخرجات' },
    tools: { en: 'Tools Used', ar: 'الأدوات المستخدمة' },
    zoomIn: { en: 'Zoom image', ar: 'تكبير الصورة' },
    zoomOut: { en: 'Exit zoom', ar: 'إلغاء التكبير' },
    swipeHint: { en: 'Swipe or use arrows to browse', ar: 'اسحب أو استخدم الأسهم للتنقل' },
  },
  about: {
    kicker: { en: 'Profile & Craft', ar: 'النبذة والخبرة' },
    title: { en: 'About Adham', ar: 'عن أدهم الصادق' },
    bio1: {
      en: 'With more than five years of hands-on design experience serving brands across Egypt, Saudi Arabia, and Jordan, I help businesses turn scattered content into sharp, memorable visual systems.',
      ar: 'بخبرة عملية تمتد لأكثر من خمس سنوات في خدمة العلامات التجارية في مصر والمملكة العربية السعودية والأردن، أساعد الشركات على تحويل المحتوى العشوائي إلى أنظمة بصرية متماسكة ومؤثرة.',
    },
    bio2: {
      en: 'My production pipeline combines foundational Photoshop compositing, Illustrator precision, and disciplined AI-assisted workflows—focused exclusively on realistic lighting, believable textures, and strict brand consistency rather than synthetic gimmicks.',
      ar: 'يجمع أسلوبي بين أساسيات الدمج الاحترافي في فوتوشوب ودقة إليستريتور مع سير عمل منضبط مدعوم بالذكاء الاصطناعي—مع تركيز كامل على واقعية الإضاءة والخامات واتساق الهوية البصرية بعيداً عن المبالغات المصطنعة.',
    },
    experienceTitle: { en: 'Experience', ar: 'الخبرة العملية' },
    educationTitle: { en: 'Education', ar: 'التعليم' },
    educationDegree: {
      en: 'Bachelor of Computer Science — 10th of Ramadan City',
      ar: 'بكالوريوس علوم الحاسب — مدينة العاشر من رمضان',
    },
    skillsTitle: { en: 'Capabilities & Stack', ar: 'المهارات والأدوات' },
  },
  contact: {
    kicker: { en: 'Start a Conversation', ar: 'لنبدأ الحديث' },
    title: {
      en: 'Have a brand or campaign in mind?',
      ar: 'هل لديك علامة تجارية أو حملة في ذهنك؟',
    },
    subtitle: {
      en: 'Share a quick project brief below to launch a pre-filled WhatsApp or email message—or reach out directly on any channel.',
      ar: 'شاركني تفاصيل سريعة عن مشروعك لفتح رسالة واتساب أو بريد إلكتروني جاهزة—أو تواصل مباشرة عبر أي قناة.',
    },
    whatsapp: { en: 'WhatsApp', ar: 'واتساب' },
    email: { en: 'Email', ar: 'البريد الإلكتروني' },
    behance: { en: 'Behance', ar: 'بيهانس' },
    baaeed: { en: 'Baaeed', ar: 'بعيد' },
    directChannelsTitle: { en: 'Direct Channels', ar: 'قنوات التواصل المباشرة' },
    briefTitle: { en: 'Quick Project Brief', ar: 'ملخص سريع للمشروع' },
    nameLabel: { en: 'Your Name', ar: 'الاسم' },
    namePlaceholder: { en: 'e.g. Tariq Al-Mansoor', ar: 'مثال: طارق المنصور' },
    brandLabel: { en: 'Brand / Company', ar: 'العلامة التجارية / الشركة' },
    brandPlaceholder: { en: 'e.g. Riyadh Developments', ar: 'مثال: شركة تطوير عقاري' },
    serviceLabel: { en: 'What do you need?', ar: 'ما الخدمة المطلوبة؟' },
    timelineLabel: { en: 'Target Timeline', ar: 'المدة الزمنية المتوقعة' },
    timelinePlaceholder: { en: 'e.g. Launch in 2 weeks', ar: 'مثال: إطلاق خلال أسبوعين' },
    messageLabel: { en: 'Project Details', ar: 'تفاصيل المشروع' },
    messagePlaceholder: {
      en: 'Share your goals, deliverables, or links to your current social page...',
      ar: 'اكتب أهدافك، المخرجات المطلوبة، أو رابط حسابك الحالي...',
    },
    sendWhatsapp: { en: 'Send via WhatsApp', ar: 'إرسال عبر واتساب' },
    sendEmail: { en: 'Send via Email', ar: 'إرسال عبر البريد' },
    copyright: {
      en: `© ${PROFILE_CONFIG.copyrightYear} Adham Elsadek. All Rights Reserved.`,
      ar: `© ${PROFILE_CONFIG.copyrightYear} أدهم الصادق. جميع الحقوق محفوظة.`,
    },
    backToTop: { en: 'Back to Top', ar: 'العودة للأعلى' },
  },
};
