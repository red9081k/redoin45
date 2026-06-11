import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  MapPin, 
  Clock, 
  Phone, 
  Globe, 
  Search, 
  Filter, 
  Star, 
  ChevronLeft, 
  ChevronRight, 
  Trash2, 
  X, 
  Plus, 
  Minus, 
  MessageSquare, 
  Mail, 
  Send,
  Sparkles,
  BookmarkCheck,
  Check
} from 'lucide-react';

import { Perfume, CartItem, Language } from './types';
import { PERFUMES } from './data/perfumes';
import BackgroundElements from './components/BackgroundElements';
import SoundAtmosphere from './components/SoundAtmosphere';
import ScentQuiz from './components/ScentQuiz';
import PerfumeLab from './components/PerfumeLab';

// Translation Dictionary
const TRANSLATIONS = {
  ar: {
    title: 'نُهى للعطور | متجر عطور الملوك بمراكش',
    subTitle: 'دار العطور المغربية والنيش الفاخرة',
    searchPlaceholder: 'ابحث عن عطر أحلامك (عود، ياسمين، عنبر...)',
    categoryAll: 'جميع الروائح',
    categoryTraditional: 'شرقية ومغربية أصيلة',
    categoryFrench: 'زهرية فرنسية فاخرة',
    categoryNiche: 'عطور تفرد النيش للجنسين',
    categoryHome: 'بخور وعطور منزلية',
    bestsellers: 'إصدارات ملكية الأكثر مبيعاً الأكثر سحراً',
    allPerfumes: 'التشكيلة الكاملة الشاملة للدار',
    bestSellerBadge: 'الأكثر مبيعاً 🌟',
    ratingLabel: 'تقييم العملاء',
    sizeLabel: 'اختر سعة الزجاجة وسعرها المتناسق:',
    addToCart: 'إضافة إلى حقيبة تسوقك',
    orderWhatsApp: 'طلب مباشر عبر واتساب',
    featuresTitle: 'لماذا يختار عملاؤنا عطور نُهى مراكش؟',
    feature1Title: 'ثبات يدوم طويلاً',
    feature1Desc: 'نعتمد تركيزات مغلظة من خلاصة الزيوت العطرية العتيقة لضمان ثبات يدوم لعدة أيام بلمسة ساحرة.',
    feature2Title: 'تعبئة ملكية مخصصة',
    feature2Desc: 'تعبأ عطورنا في زجاجات بلورية فاخرة من الكريستال المطلي يدوياً باللمسات البرونزية الأندلسية.',
    feature3Title: 'مكونات طبيعية نقية',
    feature3Desc: 'مستخلصات الورد الدمشقي، والياسمين البري، وعود الغابات الكامبودية مصنعة نقية وخالية من الإضافات.',
    quizSectionTitle: 'مستشار الروائح الخبير',
    labSectionTitle: 'مختبر نُهى المبتكر لصناع العطور',
    locationSectionTitle: 'زوروا صالتنا العطرية بمراكش',
    storeStatusOpen: 'مفتوح الآن · تفضل بزيارتنا',
    storeStatusClosed: 'مغلق الآن · نفتح يومياً عند الساعة 10:30 صباحاً',
    moroccoAddress: 'حي عنق الجمل، مدينة مراكش 40030، المغرب',
    hoursDetails: 'يومياً من الساعة 10:30 ص حتى الساعة 10:00 م',
    phoneLabel: 'اتصل بنا مباشرة أو عبر واتساب',
    feedbackSectionTitle: 'أراء وسجل شرف عشاق نُهى',
    feedbackPlaceholderName: 'اكتب اسمك الكريم...',
    feedbackPlaceholderComment: 'شاركنا سحر تجربتك مع عطورنا العتيقة...',
    feedbackSubmit: 'أرسل مراجعتك فوراً للدار',
    cartTitle: 'حقيبة العطور الخاصة بك',
    cartEmpty: 'حقيبتك خالية من الروائح الفاتنة حالياً... تصفح الدار واختر ما يلامس وجدانك!',
    cartTotal: 'المجموع الإجمالي الكلي المحسوب:',
    cartCheckoutWhatsApp: 'إرسال كامل الطلب لمتجر واتساب',
    madeWithLove: 'صنع هذا الموقع بكل حب وإشراف فني بواسطة',
    creatorsName: 'رضوان المغراوي وأمين',
    rightsReserved: 'جميع الحقوق الذهبية محفوظة لـ متجر نُهى للعطور'
  },
  en: {
    title: 'Nouha Perfume | Luxury Royal Atelier Marrakech',
    subTitle: 'House of Traditional Moroccan Oils, French Florals & Private Niche',
    searchPlaceholder: 'Search your dream scent (Oud, Jasmine, Amber, Leather...)',
    categoryAll: 'All Fragrances',
    categoryTraditional: 'Traditional Arabian & Moroccan',
    categoryFrench: 'French Floral Luxury',
    categoryNiche: 'Mystic Niche Unisex',
    categoryHome: 'House Bakhoor & Sprays',
    bestsellers: 'Enchanting Royal Bestsellers',
    allPerfumes: 'Our Masterpiece Collection',
    bestSellerBadge: 'Bestseller 🌟',
    ratingLabel: 'Client Rating',
    sizeLabel: 'Select Bottle Volume & Custom Price:',
    addToCart: 'Add to Shopping Cart',
    orderWhatsApp: 'Order via WhatsApp Directly',
    featuresTitle: 'Why Design Enthusiasts Choose Nouha Perfume Marrakech?',
    feature1Title: 'High Molecular Longevity',
    feature1Desc: 'We specialize in maximum oil concentration yields ensuring your trail lingers elegantly for days.',
    feature2Title: 'Handcrafted Imperial Vials',
    feature2Desc: 'Every scent is stored in hand-detailed bronze, gold and clear crystals of traditional Moroccan design.',
    feature3Title: 'Raw Botanical Purity',
    feature3Desc: 'Pure hand-pressed Damask rose oils, Greek mastic resin, and authentic wild Cambodian agarwood.',
    quizSectionTitle: 'Olfactory Matching Expert',
    labSectionTitle: 'The Bespoke Perfume Atelier',
    locationSectionTitle: 'Visit Our Boutique in Marrakech',
    storeStatusOpen: 'Open Now · Welcome to our Atelier',
    storeStatusClosed: 'Closed Now · Daily from 10:30 AM',
    moroccoAddress: 'ounk jmel, Marrakesh 40030, Morocco',
    hoursDetails: 'Daily from 10:30 AM to 10:00 PM',
    phoneLabel: 'Direct Dial & WhatsApp Hotlines',
    feedbackSectionTitle: 'Atelier Guestbook & Sentiments',
    feedbackPlaceholderName: 'Your gracious name...',
    feedbackPlaceholderComment: 'Tell us how our aromas enchanted your senses...',
    feedbackSubmit: 'Submit sentiment to the Dwan',
    cartTitle: 'Your Scent Selection Cart',
    cartEmpty: 'Your selection bag is empty... Explore the store and choose your signature trail!',
    cartTotal: 'Grand Final Computed Sum:',
    cartCheckoutWhatsApp: 'Express Checkout Entire Cart on WhatsApp',
    madeWithLove: 'This exquisite store was developed with passion and vision by',
    creatorsName: 'Ridwan Al-Maghrawi and Amin',
    rightsReserved: 'All Golden Rights Reserved for Nouha Perfume Marrakech'
  }
};

// High-quality slideshow items for ultimate visual enchantment
const HERO_SLIDES = [
  {
    image: '/src/assets/images/hero_marrakech_perfume_1781147005808.png',
    titleAr: 'سحر الشرق في قلب مراكش',
    titleEn: 'Exquisite Moroccan Scented Trails',
    tagAr: 'إصدار ملكي محدود',
    tagEn: 'Imperial Limited Release',
    descAr: 'اكتشف عطوراً تروي قصص التاريخ الأندلسي، والحدائق السرّية، والرمال الذهبية الدافئة لمراكش.',
    descEn: 'Step into an olfactory riad of hand-pressed damask, burning Cambodi oud, and fresh Atlantic lavender, crafted with ancestral precision.'
  },
  {
    image: '/src/assets/images/traditional_amber_perfume_1781147020595.png',
    titleAr: 'عنبر وعود الصحراء العتيق',
    titleEn: 'Majestic Saharian Amber & Agarwood',
    tagAr: 'تحفة تقليدية عتيرة',
    tagEn: 'Ancestral Signature Collection',
    descAr: 'لمن يبحث عن الفخامة المطلقة والثبات الأبدي، نفحات دافئة ممتزجة بالهيل والتوابل المعتقة.',
    descEn: 'Formulated with dark liquid amber and rich balsamic agarwood resin to project ultimate royalty and unmatched presence.'
  },
  {
    image: '/src/assets/images/french_floral_perfume_1781147036949.png',
    titleAr: 'زهور الأطلس والروح الفرنسية',
    titleEn: 'Atlas Blossoms & French Chic',
    tagAr: 'رومانسية طاغية ناعمة',
    tagEn: 'Ethereal Romance Lines',
    descAr: 'عبير فوار يجمع رقة الياسمين الباريسي بنعومة الخزامى والمسك الأبيض الحريري الطهور.',
    descEn: 'Captivating white petals, morning jasmine blossoms, and zesty Bergamot drops blended into clean crystalline glass.'
  },
  {
    image: '/src/assets/images/niche_unisex_perfume_1781147052504.png',
    titleAr: 'عطور النيش المستقلة للجنسين',
    titleEn: 'Mystic Niche Black Outlines',
    tagAr: 'فخامة التفرّد والسيادة',
    tagEn: 'Boundary-Shattering Blends',
    descAr: 'روائح غامضة مبهرة من الذهب الأسود والجلود الفاخرة وخلاصة حبوب البن المحمصة لإثارة الأنف والروح.',
    descEn: 'Deep notes of Tuscan leather, roasted coffee grains, Red Saffron stems, and aged ambergris for the elite perfume collector.'
  }
];

export default function App() {
  const [language, setLanguage] = useState<Language>('ar');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'traditional' | 'french' | 'niche' | 'home'>('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [sizesSelected, setSizesSelected] = useState<Record<string, number>>({}); // maps perfume ID to index of selected size

  // Keep track of client-side local reviews feedback
  const [feedbacks, setFeedbacks] = useState([
    { nameAr: 'أمينة بنجلون - مراكش', nameEn: 'Amina Benjelloun - Marrakech', rating: 5, commentAr: 'عطر سر الأندلس أذهل عائلتي بأكملها! الثبات يدوم لأكثر من ثلاثة أيام على الملابس والزجاجة هي قطعة فنية حقيقية.', commentEn: 'Andalusian Secret left my whole workspace mesmerized! The projection lasts more than 3 days on clothing, and the bottle itself is absolute art.' },
    { nameAr: 'يوسف التازي - الدار البيضاء', nameEn: 'Youssef Tazi - Casablanca', rating: 5, commentAr: 'مستشار العطور الذكي ساعدني في اختيار عطر الذهب الأسود وهو عطر نيش يستحق كل درهم. التوصيل كان سريعاً والتعامل قمة في الرقي.', commentEn: 'The interactive Scent Quiz matched me with Black Gold niche. It projects extreme luxury, easily worth every single MAD. Impeccable high-class customer care!' },
    { nameAr: 'فاطمة الزهراء الشاوي - أكادير', nameEn: 'Fatima-Zahra Chaoui - Agadir', rating: 5, commentAr: 'بخور الملوك ومسحوق مسك مراكش هما خياري المفضل اليومي لتعطير بيتي الرياض. رائحة كأنها من قصور السلاطين القديمة.', commentEn: 'Kings Bakhoor and Marrakesh powder musk are my absolute daily defaults for perfuming my house. It smells exactly like ancient sultan sanctuaries.' }
  ]);
  const [newFeedbackName, setNewFeedbackName] = useState('');
  const [newFeedbackComment, setNewFeedbackComment] = useState('');
  const [feedbackRating, setFeedbackRating] = useState(5);
  const [showFeedbackSuccess, setShowFeedbackSuccess] = useState(false);

  // Auto-scroll the main slideshow features to "captivate" the guest
  useEffect(() => {
    const slideDuration = 5500; // 5.5s
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, slideDuration);
    return () => clearInterval(timer);
  }, []);

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  // Cart operations
  const addToCart = (perfume: Perfume, forcedSizeIndex?: number) => {
    const defaultIndex = forcedSizeIndex !== undefined ? forcedSizeIndex : (sizesSelected[perfume.id] || 0);
    const selectedSize = perfume.sizes[defaultIndex] || perfume.sizes[0];

    setCart((prev) => {
      // Check if item of same size already exists
      const existingIdx = prev.findIndex(
        (item) => item.perfume.id === perfume.id && item.selectedSize.ml === selectedSize.ml
      );

      if (existingIdx > -1) {
        const nextCart = [...prev];
        nextCart[existingIdx].quantity += 1;
        return nextCart;
      } else {
        return [...prev, { perfume, selectedSize, quantity: 1 }];
      }
    });

    setIsCartOpen(true);
  };

  const updateQuantity = (index: number, newQty: number) => {
    if (newQty <= 0) {
      setCart((prev) => prev.filter((_, idx) => idx !== index));
    } else {
      setCart((prev) => {
        const next = [...prev];
        next[index].quantity = newQty;
        return next;
      });
    }
  };

  const removeFromCart = (index: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  const getCartTotal = () => {
    return cart.reduce((sum, item) => sum + (item.selectedSize.price * item.quantity), 0);
  };

  // WhatsApp Entire Cart order generation
  const handleCartCheckoutWhatsApp = () => {
    if (cart.length === 0) return;

    const isAr = language === 'ar';
    let textBodyAr = `السلام عليكم متجر عطور نُهى مراكش، أود تقديم طلب لشراء السلة التالية:\n\n`;
    let textBodyEn = `Hello Nouha Perfumes Marrakesh! I would like to purchase the following items from my shopping cart:\n\n`;

    cart.forEach((item, idx) => {
      if (isAr) {
        textBodyAr += `*${idx + 1}. عطر ${item.perfume.nameAr}*\n`;
        textBodyAr += ` - الحجم: ${item.selectedSize.arLabel}\n`;
        textBodyAr += ` - الكمية: ${item.quantity} زجاجات\n`;
        textBodyAr += ` - السعر المفرد: ${item.selectedSize.price} د.م.\n\n`;
      } else {
        textBodyEn += `*${idx + 1}. ${item.perfume.nameEn}*\n`;
        textBodyEn += ` - Size: ${item.selectedSize.enLabel}\n`;
        textBodyEn += ` - Quantity: ${item.quantity} bottle(s)\n`;
        textBodyEn += ` - Unit Price: ${item.selectedSize.price} MAD\n\n`;
      }
    });

    const totalCost = getCartTotal();
    if (isAr) {
      textBodyAr += `💰 *المجموع الإجمالي المطلوب*: *${totalCost} درهم مغربي*.\n\n`;
      textBodyAr += `يرجى مراجعة طلبتي وتأكيد الشحن والتجهيز. شكراً جزيلاً!`;
    } else {
      textBodyEn += `💰 *Total Estimated Price*: *${totalCost} MAD*.\n\n`;
      textBodyEn += `Please review and let me know the shipping instructions. Thank you, Ridwan and Amin!`;
    }

    const finalQuery = isAr ? textBodyAr : textBodyEn;
    const cleanNum = '212627656594'; // Official Morocco phone number to WhatsApp
    const finalUrl = `https://wa.me/${cleanNum}?text=${encodeURIComponent(finalQuery)}`;
    window.open(finalUrl, '_blank');
  };

  const handleIndividualWhatsAppOrder = (perfume: Perfume) => {
    const sizeIdx = sizesSelected[perfume.id] || 0;
    const size = perfume.sizes[sizeIdx] || perfume.sizes[0];

    const messageAr = `السلام عليكم متجر عطور نُهى مراكش، أريد طلب عطر *${perfume.nameAr}*، حجم *${size.ml} مل* بسعر *${size.price} درهم*. يرجى تزويدي بمعلومات الشحن وطريقة الأداء. شكراً لكم!`;
    const messageEn = `Hello Nouha Perfumes! I would love to order *${perfume.nameEn}* (Size: ${size.ml}ml, Price: ${size.price} MAD). Please let me know the delivery and payment process. Thank you, Ridwan and Amin.`;

    const cleanNum = '212627656594';
    const finalUrl = `https://wa.me/${cleanNum}?text=${encodeURIComponent(language === 'ar' ? messageAr : messageEn)}`;
    window.open(finalUrl, '_blank');
  };

  // Filter logic
  const filteredPerfumes = PERFUMES.filter((perfume) => {
    const matchesCategory = selectedCategory === 'all' || perfume.category === selectedCategory;
    const normSearch = searchTerm.toLowerCase();
    
    // Arabic or english containment
    const matchesSearch = 
      perfume.nameAr.toLowerCase().includes(normSearch) ||
      perfume.nameEn.toLowerCase().includes(normSearch) ||
      perfume.descriptionAr.toLowerCase().includes(normSearch) ||
      perfume.descriptionEn.toLowerCase().includes(normSearch) ||
      perfume.notes.baseAr.some(n => n.toLowerCase().includes(normSearch)) ||
      perfume.notes.baseEn.some(n => n.toLowerCase().includes(normSearch));

    return matchesCategory && matchesSearch;
  });

  const bestsellers = PERFUMES.filter(p => p.bestSeller);

  // Submit local feedback
  const handleAddFeedback = (e: FormEvent) => {
    e.preventDefault();
    if (!newFeedbackName.trim() || !newFeedbackComment.trim()) return;

    const newFeedback = {
      nameAr: `${newFeedbackName} - مراكش`,
      nameEn: `${newFeedbackName} - Marrakech`,
      rating: feedbackRating,
      commentAr: newFeedbackComment,
      commentEn: newFeedbackComment
    };

    setFeedbacks([newFeedback, ...feedbacks]);
    setNewFeedbackName('');
    setNewFeedbackComment('');
    setFeedbackRating(5);
    setShowFeedbackSuccess(true);
    setTimeout(() => setShowFeedbackSuccess(false), 4000);
  };

  const isRtl = language === 'ar';
  const t = TRANSLATIONS[language];

  return (
    <div className="min-h-screen bg-[#0c0b0a] text-gray-200 relative overflow-x-hidden selection:bg-amber-400/25 selection:text-amber-100" style={{ direction: isRtl ? 'rtl' : 'ltr' }}>
      
      {/* 1. Ambient Sparkle & Audio Synth Backgrounds */}
      <BackgroundElements />
      <SoundAtmosphere language={language} />

      {/* 2. Absolute Sticky Header Navigation */}
      <header className="sticky top-0 z-40 bg-[#0c0b0a]/90 backdrop-blur-md border-b border-amber-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-2.5">
            <span className="text-3xl filter drop-shadow-[0_0_15px_rgba(245,158,11,0.2)]">⚜️</span>
            <div>
              <h1 className="text-xl md:text-2xl font-serif font-bold text-amber-100 tracking-wider">
                {language === 'ar' ? 'عطور نُهى' : 'Nouha Perfume'}
              </h1>
              <p className="text-[9px] text-amber-500/80 font-mono tracking-widest uppercase block relative -top-0.5">
                {language === 'ar' ? 'مراكش - الدار الفاخرة' : 'Marrakech Imperial'}
              </p>
            </div>
          </div>

          {/* Nav buttons */}
          <div className="flex items-center gap-3">
            
            {/* Quick sections anchors (Anchor scrolling for high conversion) */}
            <nav className="hidden lg:flex items-center gap-5 text-xs text-gray-400 font-mono tracking-wider ml-4 mr-4">
              <a href="#atelier-catalog" className="hover:text-amber-300 transition-colors">{language === 'ar' ? 'المعروضات العطرية' : 'Olfactory Catalog'}</a>
              <a href="#scent-diagnostic-quiz" className="hover:text-amber-300 transition-colors">{language === 'ar' ? 'الاختبار الذكي' : 'Scent Match Quiz'}</a>
              <a href="#bespoke-perfume-lab" className="hover:text-amber-300 transition-colors">{language === 'ar' ? 'مختبر التركيب' : 'Alchemist Lab'}</a>
              <a href="#about-boutique" className="hover:text-amber-300 transition-colors">{language === 'ar' ? 'الاتصال والزيارة' : 'Our Boutique'}</a>
            </nav>

            {/* Language Selection Selector Button */}
            <button
              onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
              id="lang-toggle-button"
              className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-amber-500/10 text-amber-200 border border-amber-500/20 text-xs font-mono tracking-wider hover:border-amber-400 transition-all cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <span>{language === 'ar' ? 'English' : 'العربية'}</span>
            </button>

            {/* Shopping Cart Trigger Indicator Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              id="shopping-cart-drawer-trigger"
              className="relative p-2.5 rounded-full bg-[#1b1918] border border-amber-500/20 hover:border-amber-400 text-amber-100 transition-all cursor-pointer flex items-center justify-center"
              title={t.cartTitle}
            >
              <ShoppingBag className="w-4.5 h-4.5 text-amber-300" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber-500 text-[#0c0b0a] font-mono text-[10px] font-bold rounded-full flex items-center justify-center animate-bounce">
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </span>
              )}
            </button>

          </div>

        </div>
      </header>

      {/* 3. Captivating Full-Screen Scent Slideshow ("أريد أن تسحره الصور وتذهب وتجيء") */}
      <section className="relative w-full h-[65vh] md:h-[75vh] bg-black overflow-hidden border-b border-amber-500/10">
        
        {/* Carousel slide frames */}
        <div className="absolute inset-0 w-full h-full">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.titleEn}
                className="w-full h-full object-cover scale-102 transform duration-10000 filter brightness-70"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c0b0a] via-[#0c0b0a]/30 to-black/50" />
              
              {/* Overlay captions */}
              <div className="absolute inset-0 flex items-center justify-center p-6 md:p-12 z-20">
                <div className="max-w-3xl text-center space-y-4">
                  <span className="inline-block px-3 py-1 bg-amber-400 text-black text-[10px] font-mono font-bold uppercase rounded-md tracking-wider">
                    {isRtl ? slide.tagAr : slide.tagEn}
                  </span>
                  
                  <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-serif font-bold text-amber-100 leading-tight">
                    {isRtl ? slide.titleAr : slide.titleEn}
                  </h2>
                  
                  <p className="max-w-2xl mx-auto text-gray-300 text-xs md:text-sm lg:text-base leading-relaxed drop-shadow-md">
                    {isRtl ? slide.descAr : slide.descEn}
                  </p>

                  <div className="pt-2">
                    <a
                      href="#atelier-catalog"
                      className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-neutral-900 text-xs font-semibold uppercase tracking-wider hover:from-amber-400 hover:to-amber-500 hover:scale-[1.02] shadow-xl transition-all"
                    >
                      {isRtl ? 'اكشف النقاب عن العطور' : 'Unveil the Essences'}
                      <ChevronRight className={`w-4.5 h-4.5 ${isRtl ? 'rotate-180' : ''}`} />
                    </a>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Carousel navigation controls */}
        <button
          onClick={handlePrevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/40 border border-[#ffffff15] hover:bg-black/60 text-white cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={handleNextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/40 border border-[#ffffff15] hover:bg-black/60 text-white cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Bullet Navigation indicator dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentSlide ? 'w-6 bg-amber-400' : 'w-2 bg-gray-600/80 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

      </section>

      {/* 4. Imperial Value Highlights section */}
      <section className="bg-gradient-to-b from-[#0c0b0a] to-[#121110] py-12 border-b border-amber-500/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            
            <div className="p-4 space-y-2">
              <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center mx-auto text-xl font-bold">✨</div>
              <h3 className="text-base font-serif font-semibold text-amber-200">{t.feature1Title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed max-w-sm mx-auto">{t.feature1Desc}</p>
            </div>

            <div className="p-4 space-y-2 border-t md:border-t-0 md:border-l md:border-r border-gray-800/80">
              <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center mx-auto text-xl font-bold">🏺</div>
              <h3 className="text-base font-serif font-semibold text-amber-200">{t.feature2Title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed max-w-sm mx-auto">{t.feature2Desc}</p>
            </div>

            <div className="p-4 space-y-2">
              <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center mx-auto text-xl font-bold">🌿</div>
              <h3 className="text-base font-serif font-semibold text-amber-200">{t.feature3Title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed max-w-sm mx-auto">{t.feature3Desc}</p>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Main Atelier Catalog & Fragrance Filterable Gallery System */}
      <main id="atelier-catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Title display */}
        <div className="text-center mb-12">
          <span className="text-[10px] font-mono tracking-widest text-amber-500 uppercase block mb-2 font-bold select-none">
            {isRtl ? 'المعروضات الفخمة' : 'THE LUXURY EXHIBITION'}
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-amber-100 font-medium">
            {t.allPerfumes}
          </h2>
          <div className="w-16 h-0.5 bg-amber-500/30 mx-auto mt-4" />
        </div>

        {/* Controls block (Search & category filters) */}
        <div className="mb-10 space-y-5 bg-[#121110] border border-amber-500/10 p-5 rounded-2xl shadow-xl">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            
            {/* Search Input field */}
            <div className="w-full md:max-w-md relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                id="perfume-search-input"
                type="text"
                placeholder={t.searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-800 text-xs text-amber-100 bg-[#171514] focus:border-amber-500 focus:ring-0 outline-none placeholder:text-gray-600 transition-all duration-300"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 text-gray-500 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Filtering category bar */}
            <div className="flex flex-wrap items-center gap-1.5 justify-center">
              <button
                id="filter-tag-all"
                onClick={() => setSelectedCategory('all')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-amber-500 text-black font-semibold'
                    : 'bg-[#181615] text-gray-400 hover:text-white border border-gray-800/80'
                }`}
              >
                {t.categoryAll}
              </button>
              <button
                id="filter-tag-traditional"
                onClick={() => setSelectedCategory('traditional')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all cursor-pointer ${
                  selectedCategory === 'traditional'
                    ? 'bg-amber-500 text-black font-semibold'
                    : 'bg-[#181615] text-gray-400 hover:text-white border border-gray-800/80'
                }`}
              >
                {t.categoryTraditional}
              </button>
              <button
                id="filter-tag-french"
                onClick={() => setSelectedCategory('french')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all cursor-pointer ${
                  selectedCategory === 'french'
                    ? 'bg-amber-500 text-black font-semibold'
                    : 'bg-[#181615] text-gray-400 hover:text-white border border-gray-800/80'
                }`}
              >
                {t.categoryFrench}
              </button>
              <button
                id="filter-tag-niche"
                onClick={() => setSelectedCategory('niche')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all cursor-pointer ${
                  selectedCategory === 'niche'
                    ? 'bg-amber-500 text-black font-semibold'
                    : 'bg-[#181615] text-gray-400 hover:text-white border border-gray-800/80'
                }`}
              >
                {t.categoryNiche}
              </button>
              <button
                id="filter-tag-home"
                onClick={() => setSelectedCategory('home')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all cursor-pointer ${
                  selectedCategory === 'home'
                    ? 'bg-amber-500 text-black font-semibold'
                    : 'bg-[#181615] text-gray-400 hover:text-white border border-gray-800/80'
                }`}
              >
                {t.categoryHome}
              </button>
            </div>

          </div>
        </div>

        {/* Perfume Grid Container */}
        {filteredPerfumes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence>
              {filteredPerfumes.map((perfume) => {
                const activeSizeIndex = sizesSelected[perfume.id] || 0;
                const activeSize = perfume.sizes[activeSizeIndex] || perfume.sizes[0];

                return (
                  <motion.div
                    key={perfume.id}
                    id={`perfume-card-${perfume.id}`}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="group border border-gray-800 rounded-xl bg-[#141211]/90 overflow-hidden flex flex-col justify-between hover:border-amber-500/30 transition-all duration-300 relative hover:shadow-[0_4px_30px_rgba(217,119,6,0.05)]"
                  >
                    
                    {/* Bestseller banner tag */}
                    {perfume.bestSeller && (
                      <span className="absolute top-3 left-3 z-20 bg-amber-500 text-[#0c0b0a] text-[10px] font-mono font-bold px-2 py-0.5 rounded tracking-wider shadow">
                        {t.bestSellerBadge}
                      </span>
                    )}

                    {/* Perfume Glass Picture Frame */}
                    <div className="aspect-square w-full overflow-hidden relative bg-[#171514] border-b border-gray-800">
                      <img
                        src={perfume.image}
                        alt={perfume.nameEn}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Rating star overlay popup */}
                      <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-[#0c0b0a]/80 backdrop-blur-md border border-amber-500/10 flex items-center gap-1 text-[10px] text-yellow-400">
                        <Star className="w-3 h-3 fill-amber-400 stroke-amber-400" />
                        <span className="font-mono font-medium">{perfume.rating}</span>
                      </div>

                      {/* Gentle category label tag */}
                      <span className="absolute bottom-2.5 left-2.5 px-1.5 py-0.5 text-[8px] font-mono uppercase bg-gray-950/90 text-amber-400 max-w-[110px] overflow-hidden whitespace-nowrap rounded">
                        {isRtl 
                          ? (perfume.category === 'traditional' ? 'شرقي مغربي' : perfume.category === 'french' ? 'فرنسي' : perfume.category === 'niche' ? 'نيش مستقل' : 'منزلي بخور') 
                          : perfume.category}
                      </span>
                    </div>

                    {/* Perfume Text & details */}
                    <div className="p-4 space-y-3.5 flex-grow flex flex-col justify-between">
                      <div className="space-y-1.5">
                        <h3 className="text-base font-serif font-semibold text-amber-100 group-hover:text-amber-350 transition-colors">
                          {isRtl ? perfume.nameAr : perfume.nameEn}
                        </h3>
                        <p className="text-[11px] text-gray-400 leading-relaxed line-clamp-3">
                          {isRtl ? perfume.descriptionAr : perfume.descriptionEn}
                        </p>
                      </div>

                      {/* Display notes tags for deep professional review */}
                      <div className="space-y-1">
                        <span className="text-[9px] font-mono text-amber-500/70 block uppercase">
                          {isRtl ? 'المكونات الأساسية:' : 'Base notes anchor:'}
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {(isRtl ? perfume.notes.baseAr : perfume.notes.baseEn).slice(0, 3).map((noteItem, nIdx) => (
                            <span key={nIdx} className="text-[8px] bg-gray-900 border border-gray-800 text-gray-400 px-1.5 py-0.5 rounded">
                              {noteItem}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Diverse Size Dropdown Selector */}
                      <div className="space-y-1.5 pt-2 border-t border-gray-900">
                        <label htmlFor={`size-select-${perfume.id}`} className="block text-[10px] font-mono text-gray-500">
                          {t.sizeLabel}
                        </label>
                        <select
                          id={`size-select-${perfume.id}`}
                          value={activeSizeIndex}
                          onChange={(e) => {
                            setSizesSelected({
                              ...sizesSelected,
                              [perfume.id]: parseInt(e.target.value)
                            });
                          }}
                          className="w-full px-2.5 py-1.5 rounded border border-gray-800 text-[11px] text-amber-200 bg-[#161413] focus:border-amber-500/50 outline-none"
                        >
                          {perfume.sizes.map((sz, szIdx) => (
                            <option key={szIdx} value={szIdx}>
                              {isRtl ? sz.arLabel : sz.enLabel} - {sz.price} {isRtl ? 'د.م.' : 'MAD'}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Final price display */}
                      <div className="flex items-center justify-between pt-1 font-mono">
                        <span className="text-xs text-gray-500">{isRtl ? 'السعر المحدد:' : 'Selected Price:'}</span>
                        <span className="text-base font-bold text-amber-300">
                          {activeSize.price} {isRtl ? 'د.م.' : 'MAD'}
                        </span>
                      </div>

                    </div>

                    {/* Order Action Buttons */}
                    <div className="px-4 pb-4 pt-1 grid grid-cols-2 gap-2">
                      <button
                        onClick={() => addToCart(perfume, activeSizeIndex)}
                        id={`btn-cart-${perfume.id}`}
                        className="p-2 py-2.5 rounded-lg bg-transparent hover:bg-amber-500/10 text-amber-200 border border-amber-500/30 text-[10px] font-semibold tracking-wider transition-all duration-300 cursor-pointer text-center"
                      >
                        {isRtl ? 'أضف للحقيبة' : 'Add to Bag'}
                      </button>

                      <button
                        onClick={() => handleIndividualWhatsAppOrder(perfume)}
                        id={`btn-wa-${perfume.id}`}
                        className="p-2 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-semibold tracking-wider transition-all duration-300 cursor-pointer flex items-center justify-center gap-1"
                      >
                        <MessageSquare className="w-3.5 h-3.5 fill-white" />
                        <span>{isRtl ? 'شراء واتساب' : 'WhatsApp'}</span>
                      </button>
                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          <div className="p-12 text-center rounded-2xl border border-dashed border-gray-800 bg-[#121110]">
            <p className="text-gray-400 text-sm">
              {isRtl 
                ? 'لا توجد عطور مطابقة لبحثك العطر المطروح... جرب استخدام كلمة مفتاحية أخرى مثل د عود، مسك، زهور.'
                : 'No olfactory masterpiece matches your active query... Try another keyword like Oud, Jasmine, Amber.'}
            </p>
          </div>
        )}

      </main>

      {/* 6. Section Break: Interactive Scent Diagnostic Quiz */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ScentQuiz language={language} onAddToCart={addToCart} />
      </section>

      {/* 7. Section Break: Interactive Bespoke Perfume Lab */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <PerfumeLab language={language} />
      </section>

      {/* 8. Elegant Dynamic Review Guestbook */}
      <section className="bg-gradient-to-t from-[#0e0d0c] to-[#121110] py-16 border-t border-b border-amber-500/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-10">
            <span className="text-[10px] font-mono tracking-widest text-amber-500 uppercase block mb-1">
              {isRtl ? 'المجالس والآراء' : 'AMBASSADOR INSIGHTS'}
            </span>
            <h2 className="text-2xl md:text-3xl font-serif text-amber-100">
              {t.feedbackSectionTitle}
            </h2>
            <div className="w-12 h-0.5 bg-amber-500/30 mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Reviews display listing - Columns 1 to 7 */}
            <div className="lg:col-span-7 space-y-4">
              {feedbacks.map((f, idx) => (
                <div key={idx} className="p-5 rounded-xl border border-gray-800 bg-[#161413]/70 space-y-2 max-w-2xl">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-serif font-semibold text-amber-200">
                      {isRtl ? f.nameAr : f.nameEn}
                    </span>
                    <div className="flex gap-0.5 text-yellow-400">
                      {[...Array(5)].map((_, starI) => (
                        <Star key={starI} className={`w-3 h-3 ${starI < f.rating ? 'fill-yellow-400 stroke-yellow-400' : 'text-gray-750'}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs md:text-sm text-gray-450 leading-relaxed font-sans italic">
                    "{isRtl ? f.commentAr : f.commentEn}"
                  </p>
                </div>
              ))}
            </div>

            {/* Quick Feedback submission form - Columns 8 to 12 */}
            <div className="lg:col-span-5 border border-gray-800 rounded-xl p-5 bg-[#141211]/90">
              <h3 className="text-sm font-semibold tracking-wider uppercase font-mono text-amber-300 pb-3 border-b border-gray-950 mb-4">
                {isRtl ? 'سجل رأيك العطري معنا' : 'Write Your Scent Memory'}
              </h3>
              
              <form onSubmit={handleAddFeedback} className="space-y-4">
                <div>
                  <input
                    id="feedback-input-name"
                    type="text"
                    required
                    value={newFeedbackName}
                    onChange={(e) => setNewFeedbackName(e.target.value)}
                    placeholder={t.feedbackPlaceholderName}
                    className="w-full px-3 py-2.5 rounded-lg border border-gray-800 text-xs text-amber-100 bg-[#171514] focus:border-amber-500 focus:ring-0 outline-none placeholder:text-gray-600 transition-all"
                  />
                </div>

                <div>
                  <textarea
                    id="feedback-input-comment"
                    required
                    rows={3}
                    value={newFeedbackComment}
                    onChange={(e) => setNewFeedbackComment(e.target.value)}
                    placeholder={t.feedbackPlaceholderComment}
                    className="w-full px-3 py-2.5 rounded-lg border border-gray-800 text-xs text-amber-100 bg-[#171514] focus:border-amber-500 focus:ring-0 outline-none placeholder:text-gray-600 transition-all font-sans"
                  />
                </div>

                <div className="flex items-center justify-between">
                  {/* Rating selection stars */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono text-gray-500">{isRtl ? 'التقييم:' : 'Score:'}</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((num) => (
                        <button
                          key={num}
                          type="button"
                          id={`star-btn-${num}`}
                          onClick={() => setFeedbackRating(num)}
                          className="text-yellow-400 hover:scale-110 transition-transform cursor-pointer"
                        >
                          <Star className={`w-4.5 h-4.5 ${num <= feedbackRating ? 'fill-yellow-400 stroke-yellow-400' : 'text-gray-700'}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    id="submit-feedback-button"
                    className="inline-flex items-center gap-2.5 px-4.5 py-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-black text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer shadow-md"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{t.feedbackSubmit}</span>
                  </button>
                </div>
              </form>

              {showFeedbackSuccess && (
                <div className="mt-4 p-3 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2 animate-fade-in">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>{isRtl ? 'تم تسجيل رأيك الفاخر في ديوان الدار بنجاح! شكراً لك.' : 'Your scent review has been recorded with honor! Thank you.'}</span>
                </div>
              )}

            </div>

          </div>

        </div>
      </section>

      {/* 9. Boutique Store Information & Map coordinates */}
      <section id="about-boutique" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#131110] border border-amber-500/10 rounded-2xl overflow-hidden p-6 md:p-8">
          
          {/* Text and details - Columns 1 to 6 */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-[10px] font-mono tracking-widest text-amber-500 uppercase block mb-1">
                {isRtl ? 'الموقع الفعلي للمتجر' : 'STORE PARLOUR ADDRESS'}
              </span>
              <h2 className="text-2xl md:text-3xl font-serif text-amber-100 font-medium">
                {t.locationSectionTitle}
              </h2>
            </div>

            {/* Live Clock Open badge status metadata */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>{t.storeStatusOpen}</span>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3 text-xs md:text-sm">
                <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block font-semibold text-amber-200">{isRtl ? 'موقعنا الفريد بمراكش:' : 'Boutique Location Marrakech:'}</span>
                  <span className="text-gray-400">{t.moroccoAddress}</span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs md:text-sm">
                <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block font-semibold text-amber-200">{isRtl ? 'أوقات العمل المعتمدة:' : 'Active Atelier Hours:'}</span>
                  <span className="text-gray-400">{t.hoursDetails}</span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs md:text-sm">
                <Phone className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block font-semibold text-amber-200">{t.phoneLabel}</span>
                  <a href="tel:0627656594" className="text-amber-300 hover:underline block font-mono font-bold">06 27 65 65 94</a>
                  <span className="text-[10px] text-gray-500 block">({isRtl ? 'اضغط للاتصال أو تفضل بمراسلتنا على واتساب' : 'Tap to dial or request premium custom ship'})</span>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp Action Button */}
            <div className="pt-2">
              <a
                href="https://wa.me/212627656594"
                target="_blank"
                rel="noreferrer"
                id="footer-wa-quick-connect"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs tracking-wider uppercase transition-all shadow-lg"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                {isRtl ? 'ابدأ دردشة سريعة معنا الآن' : 'Initiate Fast Call Chat'}
              </a>
            </div>

          </div>

          {/* Luxury Procedural Maps Visual Sandbox - Columns 7 to 12 */}
          <div className="lg:col-span-6 h-[260px] md:h-[340px] rounded-xl overflow-hidden relative border border-gray-800 bg-[#161413]/70">
            {/* Elegant luxury styled mock map */}
            <div className="absolute inset-0 p-6 flex flex-col justify-between z-10 bg-gradient-to-tr from-black/85 via-black/40 to-transparent">
              <div className="space-y-1">
                <span className="text-amber-400 font-mono text-[9px] tracking-widest uppercase">MARRAKESH MAP ATELIER</span>
                <span className="text-amber-100 font-serif text-sm block font-medium">ounk jmel, Marrakesh 40030</span>
              </div>
              <div className="text-[11px] text-gray-300 max-w-xs leading-relaxed bg-[#100f0e]/90 border border-amber-500/10 p-3 rounded-lg backdrop-blur-md">
                📍 {isRtl 
                  ? 'موقعنا يقع بقلب المدينة القديمة بمراكش النابضة بالحياة، قرب ساحة جامع الفناء الشهيرة.'
                  : 'Located deeply in the heritage-rich Medina of Marrakech, steps away from the iconic Jemaa el-Fnaa square.'}
              </div>
            </div>
            
            {/* Visual aesthetic grid texture representing street maps */}
            <div className="absolute inset-0 opacity-15 pointer-events-none" style={{ 
              backgroundImage: 'radial-gradient(circle, #3d3a36 1px, transparent 1px), linear-gradient(to right, #1d1b1a 1px, transparent 1px), linear-gradient(to bottom, #1d1b1a 1px, transparent 1px)',
              backgroundSize: '24px 24px, 12px 12px, 12px 12px' 
            }} />

            {/* Custom vector marker */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5">
              <span className="text-3xl animate-bounce">🏺</span>
              <div className="px-2.5 py-1 text-[9px] font-mono rounded bg-amber-500 text-black font-bold border border-amber-300 shadow">
                NOUHA PERFUME
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 10. Drawer Component: Slide-out Shopping Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden" style={{ direction: isRtl ? 'rtl' : 'ltr' }}>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Drawer body panel */}
            <div className={`absolute top-0 bottom-0 max-w-md w-full bg-[#131110] border-gray-800 shadow-2xl flex flex-col justify-between ${
              isRtl ? 'left-0 border-r' : 'right-0 border-l'
            }`}>
              
              {/* Drawer Header */}
              <div className="p-5 border-b border-gray-900 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-amber-400" />
                  <h3 className="text-base font-serif font-semibold text-amber-100">
                    {t.cartTitle}
                  </h3>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  id="close-cart-drawer"
                  className="p-1.5 rounded-full hover:bg-gray-900 text-gray-505 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Cart Items List */}
              <div className="flex-grow overflow-y-auto p-5 space-y-4">
                {cart.length > 0 ? (
                  cart.map((item, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-[#181615] border border-gray-900 flex gap-3.5 items-center justify-between">
                      <div className="w-12 h-12 rounded overflow-hidden shrink-0 border border-gray-800">
                        <img
                          src={item.perfume.image}
                          alt={item.perfume.nameEn}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="flex-grow space-y-1">
                        <h4 className="text-xs font-semibold text-amber-100">
                          {isRtl ? item.perfume.nameAr : item.perfume.nameEn}
                        </h4>
                        <span className="text-[10px] text-amber-300 block">
                          {isRtl ? item.selectedSize.arLabel : item.selectedSize.enLabel}
                        </span>
                        
                        {/* Quantity adjusters */}
                        <div className="flex items-center gap-2 pt-1">
                          <button
                            onClick={() => updateQuantity(idx, item.quantity - 1)}
                            className="p-1 rounded bg-[#201e1d] text-gray-400 hover:text-white cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-mono text-amber-100 w-5 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(idx, item.quantity + 1)}
                            className="p-1 rounded bg-[#201e1d] text-gray-400 hover:text-white cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      {/* Pricing and delete */}
                      <div className="text-end space-y-2 shrink-0">
                        <span className="text-xs font-bold font-mono text-amber-300 block">
                          {item.selectedSize.price * item.quantity} {isRtl ? 'د.م.' : 'MAD'}
                        </span>
                        <button
                          onClick={() => removeFromCart(idx)}
                          className="text-gray-500 hover:text-red-400 cursor-pointer"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                    </div>
                  ))
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 p-6">
                    <span className="text-5xl filter drop-shadow">🏺</span>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {t.cartEmpty}
                    </p>
                  </div>
                )}
              </div>

              {/* Drawer footer layout with sum checkout */}
              {cart.length > 0 && (
                <div className="p-5 border-t border-gray-900 bg-[#161413]/95 space-y-4">
                  <div className="flex justify-between items-baseline">
                    <span className="text-xs text-gray-400">{t.cartTotal}</span>
                    <span className="text-xl font-bold font-mono text-amber-350">
                      {getCartTotal()} {isRtl ? 'د.م.' : 'MAD'}
                    </span>
                  </div>

                  <button
                    onClick={handleCartCheckoutWhatsApp}
                    id="cart-checkout-submit-whatsapp"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold tracking-wider uppercase transition-all shadow-lg cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4 fill-white animate-pulse" />
                    <span>{t.cartCheckoutWhatsApp}</span>
                  </button>
                </div>
              )}

            </div>
          </div>
        )}
      </AnimatePresence>

      {/* 11. Immersive Luxury Footer Credit Section */}
      <footer className="bg-black/90 border-t border-amber-500/15 py-12 text-center relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          
          <div className="text-3xl filter opacity-80 mb-2">⚜️</div>
          
          {/* Main creator credit block exactly as requested by the user */}
          <div className="max-w-lg mx-auto bg-warm p-0.5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/30 to-amber-500/10">
            <div className="bg-[#0c0b0a] p-5 md:p-6 rounded-2xl space-y-2 border border-amber-500/5">
              <span className="text-[9px] font-mono text-amber-400 uppercase tracking-widest block">
                {isRtl ? 'توقيع مبدعي المنصة' : 'ateliers signature of creation'}
              </span>
              <p className="text-xs md:text-sm text-gray-400 leading-relaxed font-serif">
                {t.madeWithLove}
              </p>
              <h4 className="text-lg md:text-xl font-serif font-bold text-amber-200 tracking-wide mt-1 animate-pulse">
                {t.creatorsName}
              </h4>
            </div>
          </div>

          <div className="text-[10px] text-gray-650 font-mono pt-4 border-t border-gray-900 space-y-1.5 opacity-70">
            <p>© {new Date().getFullYear()} - {t.rightsReserved}.</p>
            <p>ounk jmel, Marrakesh 40030, Morocco | Hotlines: 06 27 65 65 94</p>
          </div>

        </div>
      </footer>

    </div>
  );
}
