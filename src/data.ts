import { CollectionItem, CraftFeature, WoodEssence } from './types';

export const TRANSLATIONS = {
  en: {
    brandName: 'Najjar',
    brandSub: 'Furniture & Decor',
    slogan: 'Crafting the Future from the Essence of Wood',
    heroTitle: 'Najjar - Crafting the Future from the Essence of Wood',
    heroSubtitle: 'Handcrafted luxury furniture that blends historical Arab craftsmanship with contemporary minimalist design. Made from 100% sustainable premium wood.',
    ctaExplore: 'Explore Collections',
    ctaConsultation: 'Book Private Consultation',
    navHome: 'Home',
    navCollections: 'Collections',
    navAbout: 'Commitment to Craft',
    navEssences: 'Wood Essences',
    navContact: 'Contact Us',
    uspWood: '100% Solid Premium Wood',
    uspCraft: 'Masterful Artisanship',
    uspDesign: 'Minimalist Arab Heritage',
    
    collectionsTitle: 'Featured Collections',
    collectionsSubtitle: 'Immerse yourself in our meticulously curated design suites, tailored for refined modern living.',
    filterAll: 'All Masterpieces',
    filterBed: 'Bedrooms',
    filterLiving: 'Living Rooms',
    filterDining: 'Dining Tables',
    viewDetails: 'Inquire Details',
    dimensionsLabel: 'Dimensions',
    
    craftTitle: 'Our Commitment to Craft',
    craftSubtitle: 'At the heart of Najjar lies a sacred devotion to the material. Each piece is born from a dialogue between the artisan and the timber.',
    craftDesc1: 'Every table, chair, and cabinet is individually handcrafted in our historic wood workshop, where traditional joinery methods meet modern design precision.',
    craftDesc2: 'We select only the finest logs, respecting their natural grains, knots, and history. Our finishes are made from organic oils and natural waxes, preserving the wood’s tactile essence.',
    
    essenceTitle: 'The Wood Essences',
    essenceSubtitle: 'Select the raw material of your future heirloom. Feel the density, admire the grain, and understand the soul of each wood species we use.',
    essenceOrigin: 'Origin',
    essenceGrain: 'Grain Pattern',
    essenceOak: 'American White Oak',
    essenceWalnut: 'European Walnut',
    essenceMahogany: 'Royal Mahogany',
    essencePine: 'Swedish Red Pine',
    
    consultTitle: 'Private Design Consultation',
    consultSubtitle: 'Request a bespoke commission or schedule a private viewing at our design atelier.',
    formName: 'Your Full Name',
    formEmail: 'Email Address',
    formPhone: 'Phone Number',
    formInterest: 'Collection of Interest',
    formMessage: 'Describe your space or custom requirements',
    formSubmit: 'Request Consultation',
    formSuccess: 'Thank you. Our private design concierge will contact you within 24 hours.',
    
    contactTitle: 'Get in Touch',
    contactAddress: 'Al-Sina’iyah District, Luxury Showroom, Riyadh, Saudi Arabia',
    contactPhone: '+966 50 123 4567',
    contactEmail: 'atelier@najjar.com',
    contactHours: 'Mon - Sat: 9:00 AM - 9:00 PM',
    footerCopyright: '© 2026 Najjar Furniture & Decor. All Rights Reserved.',
    footerDesign: 'Crafted with passion for natural luxury.',
  },
  ar: {
    brandName: 'نجار',
    brandSub: 'أثاث وديكور',
    slogan: 'نصنع المستقبل من جوهر الخشب',
    heroTitle: 'نجار - نصنع المستقبل من جوهر الخشب',
    heroSubtitle: 'أثاث فاخر يدوي الصنع يدمج الحرفية العربية العريقة مع التصاميم العصرية البسيطة. مصنوع من خشب طبيعي فاخر مستدام بنسبة 100٪.',
    ctaExplore: 'استكشف المجموعات',
    ctaConsultation: 'احجز استشارة خاصة',
    navHome: 'الرئيسية',
    navCollections: 'المجموعات',
    navAbout: 'التزامنا بالحرفية',
    navEssences: 'جواهر الخشب',
    navContact: 'اتصل بنا',
    uspWood: 'خشب صلب فاخر 100٪',
    uspCraft: 'حرفية يدوية فائقة',
    uspDesign: 'تصميم بسيط بهوية عربية',
    
    collectionsTitle: 'المجموعات المتميزة',
    collectionsSubtitle: 'انغمس في أجنحة التصميم المنسقة بعناية، والمصممة خصيصًا للحياة العصرية الراقية.',
    filterAll: 'جميع التحف',
    filterBed: 'غرف نوم',
    filterLiving: 'غرف معيشة',
    filterDining: 'طاولات طعام',
    viewDetails: 'استفسر عن التفاصيل',
    dimensionsLabel: 'الأبعاد',
    
    craftTitle: 'التزامنا بالحرفية والاتقان',
    craftSubtitle: 'في قلب "نجار" يكمن إخلاص مقدّس للمادة الخام. تولد كل قطعة من حوار دافئ بين الحرفي وجذع الشجرة.',
    craftDesc1: 'كل طاولة، كرسي، وخزانة تُصنع بشكل فردي في ورشتنا الخشبية التاريخية، حيث تلتقي طرق التعشيق والتركيب التقليدية مع دقة التصميم العصري الرشيق.',
    craftDesc2: 'نحن نختار فقط أرقى الأخشاب الطبيعية، محترمين تموجاتها الطبيعية، عقدها الفريدة، وتاريخها العريق. دهاناتنا مصنوعة بالكامل من زيوت عضوية وشموع طبيعية تحافظ على ملمس الخشب الأصلي ونبضه.',
    
    essenceTitle: 'جواهر الأخشاب',
    essenceSubtitle: 'اختر المادة الخام لقطعتك التاريخية القادمة. اشعر بالكثافة، وتأمل التموجات، وافهم روح كل فصيل خشبي نستخدمه.',
    essenceOrigin: 'المصدر',
    essenceGrain: 'نمط الألياف',
    essenceOak: 'البلوط الأبيض الأمريكي',
    essenceWalnut: 'الجوز الأوروبي الداكن',
    essenceMahogany: 'الماهوجني الملكي الأحمر',
    essencePine: 'الصنوبر السويدي الأحمر',
    
    consultTitle: 'استشارة تصميم خاصة',
    consultSubtitle: 'اطلب عملاً خاصاً مصمماً لك بالتفصيل، أو حدد موعداً لزيارة صالة عرضنا الخاصة.',
    formName: 'الاسم الكامل',
    formEmail: 'البريد الإلكتروني',
    formPhone: 'رقم الهاتف',
    formInterest: 'المجموعة المطلوبة',
    formMessage: 'صف مساحتك أو متطلباتك الخاصة',
    formSubmit: 'إرسال الطلب',
    formSuccess: 'شكرًا لك. سيتصل بك منسق التصاميم الخاص بنا خلال 24 ساعة القادمة.',
    
    contactTitle: 'تواصل معنا',
    contactAddress: 'منطقة الصناعية، صالة العرض الفاخرة، الرياض، المملكة العربية السعودية',
    contactPhone: '+966 50 123 4567',
    contactEmail: 'atelier@najjar.com',
    contactHours: 'الاثنين - السبت: 9:00 صباحاً - 9:00 مساءً',
    footerCopyright: '© 2026 نجار للأثاث والديكور. جميع الحقوق محفوظة.',
    footerDesign: 'صُنع بشغف ليعبر عن الفخامة الطبيعية والجمال المستدام.',
  }
};

export const COLLECTION_ITEMS: CollectionItem[] = [
  {
    id: 'bed-1',
    category: { en: 'Bedrooms', ar: 'غرف نوم' },
    title: { en: 'Sands of Arabia Bed Suite', ar: 'سرير رمال الجزيرة الوجيه' },
    description: {
      en: 'Low-profile minimalist platform bed crafted from solid European Walnut. Headboard features thin floating wood ribs that create an elegant shadow effect.',
      ar: 'سرير أرضي منخفض مصمم ببساطة عصرية فائقة من خشب الجوز الأوروبي الصلب، يتميز اللوح الأمامي بشرائح خشبية عائمة ومتباعدة تصنع ظلالاً دافئة ساحرة.'
    },
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=800&auto=format&fit=crop',
    price: '$4,800',
    dimensions: '220cm x 200cm x 90cm'
  },
  {
    id: 'bed-2',
    category: { en: 'Bedrooms', ar: 'غرف نوم' },
    title: { en: 'Oasis Oak Wardrobe', ar: 'خزانة واحة البلوط' },
    description: {
      en: 'Bespoke high-contrast American White Oak wardrobe with sliding doors featuring handcrafted geometric wooden lattice handles that nod to traditional Mashrabiya.',
      ar: 'خزانة ملابس فاخرة مصنوعة من البلوط الأبيض الأمريكي، ذات أبواب منزلقة بمقابض خشبية هندسية محفورة يدوياً مستوحاة من تفاصيل المشربية العربية.'
    },
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=800&auto=format&fit=crop',
    price: '$6,200',
    dimensions: '240cm x 65cm x 220cm'
  },
  {
    id: 'living-1',
    category: { en: 'Living Rooms', ar: 'غرف معيشة' },
    title: { en: 'Dune Walnut Coffee Table Set', ar: 'مجموعة طاولات قهوة كثبان الجوز' },
    description: {
      en: 'A trio of nesting organic-shaped coffee tables. Made from high-grade solid Walnut, showcasing the magnificent swirling growth rings of the wood tree.',
      ar: 'مجموعة من ثلاث طاولات قهوة متداخلة ذات أشكال عضوية منسابة، مصنوعة بالكامل من خشب الجوز الصلب الفاخر الذي يبرز حلقات النمو المتموجة والمذهلة للشجرة.'
    },
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800&auto=format&fit=crop',
    price: '$2,400',
    dimensions: 'Various diameters: 90cm, 70cm, 50cm'
  },
  {
    id: 'living-2',
    category: { en: 'Living Rooms', ar: 'غرف معيشة' },
    title: { en: 'Diwan Minimalist Sofa Base', ar: 'قاعدة ديوان الخشبية المودرن' },
    description: {
      en: 'Premium American White Oak structural sofa base with deep floating lines, upholstered with high-density luxurious neutral linen cushions.',
      ar: 'هيكل أريكة "الديوان" الهيكلي مصنوع من البلوط الأبيض بلمسات معمارية مستقيمة وعميقة، ومكتسٍ بوسائد فخمة من الكتان الطبيعي ذي الألوان المحايدة الهادئة.'
    },
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop',
    price: '$5,900',
    dimensions: '260cm x 95cm x 75cm'
  },
  {
    id: 'dining-1',
    category: { en: 'Dining Tables', ar: 'طاولات طعام' },
    title: { en: 'The Najjar Heritage Dining Table', ar: 'طاولة طعام نجار التراثية الراقية' },
    description: {
      en: 'Our signature masterpiece. Solid 4cm thick single-slab Oak table with live edges, supported by an architecturally striking angled pedestal joinery base.',
      ar: 'تحفتنا الأساسية الخالدة. طاولة طعام من قطعة واحدة سميكة (4 سم) من خشب البلوط الفاخر مع حواف طبيعية حرة، ترتكز على قاعدة خشبية ذات زوايا هندسية متداخلة.'
    },
    image: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?q=80&w=800&auto=format&fit=crop',
    price: '$7,500',
    dimensions: '280cm x 110cm x 76cm'
  },
  {
    id: 'dining-2',
    category: { en: 'Dining Tables', ar: 'طاولات طعام' },
    title: { en: 'Palmyra Round Dining Table', ar: 'طاولة طعام تدمر الدائرية الفخمة' },
    description: {
      en: 'Sleek circular dining table crafted from Walnut. Features a central pedestal composed of repeating hand-carved fluted wooden columns.',
      ar: 'طاولة طعام دائرية ناعمة من خشب الجوز الغني، تتميز بقاعدة مركزية مكونة من أعمدة خشبية مضلعة ومحفورة يدوياً بشكل متكرر يحاكي الفن المعماري الكلاسيكي.'
    },
    image: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?q=80&w=800&auto=format&fit=crop',
    price: '$5,300',
    dimensions: 'Ø150cm x 76cm'
  }
];

export const CRAFT_FEATURES: CraftFeature[] = [
  {
    id: 'craft-1',
    title: { en: 'Meticulous Joinery', ar: 'تعشيقات خشبية بلا مسامير' },
    description: {
      en: 'We honor ancient carpentry. Mortise and tenon joints form the skeletal integrity of our furniture, requiring zero metallic screws or modern fast glues.',
      ar: 'نحن نقدس مهنة النجارة التقليدية. مفاصل النقر واللسان تشكل الترابط الهيكلي لقطعنا، مما يلغي تماماً الحاجة إلى المسامير المعدنية أو المواد اللاصقة الكيميائية.'
    },
    iconName: 'Hammer'
  },
  {
    id: 'craft-2',
    title: { en: 'Tactile Organic Oil Finish', ar: 'لمسات نهائية من زيوت عضوية' },
    description: {
      en: 'We reject plastic lacquers. Our artisans buff each wood surface with organic linseed oil and beeswax, allowing the timber to breathe and develop a rich patina over decades.',
      ar: 'نحن نرفض الدهانات البلاستيكية. يدهن حرفيونا الخشب بالزيت العضوي المستخرج من بذر الكتان وشمع العسل الطبيعي، مما يسمح للخشب بالتنفس واكتساب لمعان عتيق مع مرور الزمن.'
    },
    iconName: 'Sparkles'
  },
  {
    id: 'craft-3',
    title: { en: 'Sustainably Forested', ar: 'أخشاب مستدامة وموثقة' },
    description: {
      en: 'Every fiber tells a story of responsibility. We source our logs strictly from certified forests that enforce replanting, safeguarding the earth while building your future.',
      ar: 'كل ليف خشبي يروي قصة مسؤولية. نحن نستورد جذوعنا حصرياً من غابات معتمدة تفرض زراعة أشجار بديلة، لنحمي الأرض بينما نصنع قطعكم الأثرية.'
    },
    iconName: 'Leaf'
  }
];

export const WOOD_ESSENCES: WoodEssence[] = [
  {
    id: 'oak',
    name: { en: 'American White Oak', ar: 'البلوط الأبيض الأمريكي' },
    origin: { en: 'Appalachian Forests, USA', ar: 'غابات الأبلاش، الولايات المتحدة' },
    color: 'Honey Cream',
    hex: '#e3cca5',
    description: {
      en: 'Renowned for its incredible density, high durability, and stunning straight grain patterns. Its bright honey tint brings light and an organic airy feel to modern spaces.',
      ar: 'يُعرف بكثافته الهائلة وقدرته العالية على التحمل ومقاومة الخدوش، مع تموجات ألياف مستقيمة رائعة. يعطي لونه العسلي المشرق اتساعاً وإحساساً طبيعياً رائعاً في المساحات المودرن.'
    },
    grainPattern: 'Straight, deep coarse texture / مستقيمة ذات ملمس غني بارز'
  },
  {
    id: 'walnut',
    name: { en: 'European Walnut', ar: 'الجوز الأوروبي الداكن' },
    origin: { en: 'Bavarian Highlands, Germany', ar: 'مرتفعات بافاريا، ألمانيا' },
    color: 'Deep Chocolate Espresso',
    hex: '#523c28',
    description: {
      en: 'The ultimate wood of royalty. European Walnut exhibits swirling, chocolate-toned heartwood that projects high-end luxury, unmatched depth, and artistic drama.',
      ar: 'أرقى أنواع الخشب التي ارتبطت بالملوك والنخبة. يتميز خشب الجوز بتموجات حلزونية دافئة ولون شوكولاتة عميق يضفي الفخامة القصوى والعمق الفني لأي تصميم.'
    },
    grainPattern: 'Curly and wavy figured grain / مموجة وحلزونية تشبه اللوحات الطبيعية'
  },
  {
    id: 'mahogany',
    name: { en: 'Royal Mahogany', ar: 'الماهوجني الملكي الأحمر' },
    origin: { en: 'Certified Sourced, Honduras', ar: 'مصادر معتمدة، هندوراس' },
    color: 'Rich Amber Red',
    hex: '#803c28',
    description: {
      en: 'Famous for its deep reddish-brown color that darkens over time, and a beautiful shimmering chatoyancy under natural light. Resistant to rot and decay.',
      ar: 'شهير بلونه البني المحمر الفاخر الذي يزداد دكاناً وجمالاً بمرور السنين، ويتميز بلمعانه الحريري الرائع الذي يتألق تحت ضوء الشمس المباشر.'
    },
    grainPattern: 'Interlocking ribbon grain / ألياف شريطية متداخلة متلألئة'
  },
  {
    id: 'pine',
    name: { en: 'Swedish Red Pine', ar: 'الصنوبر السويدي الأحمر' },
    origin: { en: 'Taiga Biome, Sweden', ar: 'غابات التايجا الباردة، السويد' },
    color: 'Soft Warm Amber',
    hex: '#f5d59c',
    description: {
      en: 'A soft, highly expressive wood filled with beautiful knots and rich honey-like hues. Perfect for modern rustic accents and achieving absolute Scandinavian warmth.',
      ar: 'خشب ناعم ومرن للغاية ذو تعبيرات فنية كثيرة مليء بالعقد الطبيعية الجذابة والألوان الشبيهة بالعسل. رائع للمسات الطبيعية وتحقيق الدفء الاسكندنافي البسيط.'
    },
    grainPattern: 'Uneven fine rings with rustic knots / حلقات ناعمة مع عقد ريفية عريضة'
  }
];
