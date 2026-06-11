import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, RefreshCw, ChevronRight, MessageSquare, Star } from 'lucide-react';
import { Perfume, Language, ScentQuizQuestion } from '../types';
import { PERFUMES } from '../data/perfumes';

interface ScentQuizProps {
  language: Language;
  onAddToCart: (perfume: Perfume, sizeIndex: number) => void;
}

const QUIZ_QUESTIONS: ScentQuizQuestion[] = [
  {
    id: 1,
    textAr: 'ما هي الأجواء التي تصف مزاجك الحالي؟',
    textEn: 'Which atmosphere best describes your current mood?',
    options: [
      {
        id: 'warm',
        textAr: 'غروب الشمس الصحراوي الدافئ (العود، البخور، والتوابل)',
        textEn: 'Warm Desert Sunset (Oud, incense, and rich spices)',
        weight: { traditional: 4, niche: 2, french: 0, home: 1 }
      },
      {
        id: 'fresh',
        textAr: 'حدائق رياض مراكشي منعش بالصباح (الحمضيات وزهر اللافندر)',
        textEn: 'A Morning Riad Courtyard (Fresh citrus, lavender, and dews)',
        weight: { french: 3, home: 4, traditional: 1, niche: 1 }
      },
      {
        id: 'bold',
        textAr: 'الفخامة الملكية المستقلة (الجلود، التبغ، والقهوة الراقية)',
        textEn: 'Independent Royal Allure (Leather, rich tobacco, and black coffee)',
        weight: { niche: 5, traditional: 2, french: 1, home: 0 }
      },
      {
        id: 'romantic',
        textAr: 'حقول زهور فرنسا الخلابة (الياسمين، جوري بباودر المسك)',
        textEn: 'Lush Fields of Blooming Flowers (Jasmine, fresh rose, and powder)',
        weight: { french: 5, traditional: 2, home: 2, niche: 1 }
      }
    ]
  },
  {
    id: 2,
    textAr: 'ما هو مدى تركيز وثبات العطر الذي تفضله لليوم؟',
    textEn: 'What intensity and longevity do you expect from your fragrance?',
    options: [
      {
        id: 'beast',
        textAr: 'ثبات يدوم لأيام مع انتشار قوي ومبهر لمن حولك',
        textEn: 'Enchanting longevity that lasts for days, making a powerful entrance',
        weight: { traditional: 4, niche: 5, french: 1, home: 1 }
      },
      {
        id: 'medium',
        textAr: 'جذاب وناعم، يترك انطباعاً راقياً دون مبالغة',
        textEn: 'Seductive & moderate, leaving an elegant whispering trail',
        weight: { french: 4, traditional: 2, home: 2, niche: 3 }
      },
      {
        id: 'subtle',
        textAr: 'خفيف ومهدئ، مثالي للمنزل والأجواء الحميمية المريحة',
        textEn: 'Light, comforting & serene, best for wellness and relaxation',
        weight: { home: 5, french: 2, traditional: 1, niche: 1 }
      }
    ]
  },
  {
    id: 3,
    textAr: 'أين تحب أن ترتدي هذا العطر في الغالب؟',
    textEn: 'On what occasions do you primarily plan to wear this scent?',
    options: [
      {
        id: 'occasions',
        textAr: 'الأعراس والمجالس والمناسبات الفخمة ذات الزي الرسمي',
        textEn: 'Royal weddings, traditional gatherings, and grand formal events',
        weight: { traditional: 5, niche: 3, home: 2, french: 1 }
      },
      {
        id: 'daily',
        textAr: 'العمل، اللقاءات اليومية، والتنزه عصراً في الأجواء المنعشة',
        textEn: 'Daily work meetings, cafe appointments, and elegant daytime strolls',
        weight: { french: 5, niche: 2, traditional: 1, home: 1 }
      },
      {
        id: 'sanctuary',
        textAr: 'لتعطير البيت، الاسترخاء قبل النوم، والترحيب بالضيوف',
        textEn: 'Home styling, refreshing sheets, yoga, and welcoming guests',
        weight: { home: 5, French: 1, traditional: 2, niche: 1 }
      }
    ]
  }
];

export default function ScentQuiz({ language, onAddToCart }: ScentQuizProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({
    traditional: 0,
    french: 0,
    niche: 0,
    home: 0
  });
  const [result, setResult] = useState<Perfume | null>(null);

  const handleOptionSelect = (weight: Record<string, number>) => {
    // Accumulate weights
    const nextScores = { ...scores };
    Object.keys(weight).forEach((category) => {
      nextScores[category] = (nextScores[category] || 0) + weight[category];
    });
    setScores(nextScores);

    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate winner category
      let highestCategory = 'traditional';
      let highestScore = -1;

      Object.keys(nextScores).forEach((cat) => {
        if (nextScores[cat] > highestScore) {
          highestScore = nextScores[cat];
          highestCategory = cat;
        }
      });

      // Filter catalog by winner category and pick high rated/bestseller
      const matchingPerfumes = PERFUMES.filter(p => p.category === highestCategory);
      const chosen = matchingPerfumes[Math.floor(Math.random() * matchingPerfumes.length)] || PERFUMES[0];
      setResult(chosen);
      setCurrentStep(3); // Result step
    }
  };

  const restartQuiz = () => {
    setCurrentStep(0);
    setScores({ traditional: 0, french: 0, niche: 0, home: 0 });
    setResult(null);
  };

  const handleWhatsAppOrder = (perfume: Perfume) => {
    const size = perfume.sizes[1] || perfume.sizes[0]; // pick standard size
    const messageText = language === 'ar'
      ? `مرحباً متجر عطور نُهى، قمت باجتياز اختبار العطور الذكي ووجدته يقترح لي عطر: *${perfume.nameAr}*، حجم *${size.ml} مل* بسعر *${size.price} درهم*. أريد تأكيد طلب هذا العطور الرائعة لطفا!`
      : `Hello Nouha Perfume Marrakesh! I completed your Scent Match quiz and got matched with: *${perfume.nameEn}* (${size.ml}ml - Price: ${size.price} MAD). I would love to order this beautiful creation please!`;

    const cleanNum = '212627656594'; // official Moroccan phone number
    const finalUrl = `https://wa.me/${cleanNum}?text=${encodeURIComponent(messageText)}`;
    window.open(finalUrl, '_blank');
  };

  const isRtl = language === 'ar';

  return (
    <div id="scent-diagnostic-quiz" className="relative p-6 pt-10 pb-10 md:p-12 rounded-2xl border border-amber-500/15 bg-gradient-to-b from-[#1b1918] via-[#100f0e] to-[#121110] overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/3 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-rose-500/3 rounded-full blur-2xl pointer-events-none" />

      {/* Title */}
      <div className="text-center mb-8">
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-500/10 text-xs font-mono text-amber-300 font-medium mb-3">
          <HelpCircle className="w-3.5 h-3.5" />
          {isRtl ? 'مستشار العطور الذكي' : 'Scent Selection Assistant'}
        </span>
        <h3 className="text-2xl md:text-3xl font-serif font-medium text-amber-100 tracking-tight">
          {isRtl ? 'اكتشف عبيرك الاستثنائي الخاص' : 'Find Your Signature Aroma'}
        </h3>
        <p className="text-gray-400 text-xs md:text-sm mt-2 max-w-xl mx-auto leading-relaxed">
          {isRtl 
            ? 'أجب عن 3 أسئلة بسيطة مستوحاة من رغباتك ودعنا نختار لك العطر الأنسب لشخصيتك ومناسبتك الحالية'
            : 'Answer 3 gentle questions about your desires, and allow our botanical guide to choose the exact perfume match.'}
        </p>
      </div>

      <AnimatePresence mode="wait">
        {currentStep < QUIZ_QUESTIONS.length ? (
          <motion.div
            key={`step-${currentStep}`}
            initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isRtl ? 20 : -20 }}
            transition={{ duration: 0.3 }}
            className="max-w-2xl mx-auto"
          >
            {/* Step progress bar */}
            <div className="flex justify-between items-center mb-6">
              <span className="text-[10px] font-mono text-amber-400/75">
                {isRtl ? `خطوة ${currentStep + 1} من 3` : `Step ${currentStep + 1} of 3`}
              </span>
              <div className="flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className={`h-1.5 w-8 rounded-full transition-all duration-300 ${
                      i <= currentStep ? 'bg-amber-400' : 'bg-gray-800'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Question Text */}
            <h4 className="text-base md:text-lg text-amber-200/90 font-medium mb-6 text-center leading-relaxed">
              {isRtl ? QUIZ_QUESTIONS[currentStep].textAr : QUIZ_QUESTIONS[currentStep].textEn}
            </h4>

            {/* Answer Options */}
            <div className="grid grid-cols-1 gap-3.5">
              {QUIZ_QUESTIONS[currentStep].options.map((option) => (
                <button
                  key={option.id}
                  id={`quiz-opt-${currentStep}-${option.id}`}
                  onClick={() => handleOptionSelect(option.weight)}
                  className="w-full text-start p-4 hover:p-4.5 rounded-xl border border-gray-800 hover:border-amber-500/40 bg-[#161413]/70 hover:bg-[#1a1817] text-gray-300 hover:text-amber-100 transition-all duration-300 cursor-pointer flex items-center justify-between group"
                >
                  <span className="text-xs md:text-sm leading-relaxed">
                    {isRtl ? option.textAr : option.textEn}
                  </span>
                  <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-amber-400 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="quiz-result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl mx-auto text-center"
          >
            {result && (
              <div className="p-1 rounded-2xl bg-gradient-to-b from-amber-500/20 to-transparent">
                <div className="p-6 md:p-8 bg-[#151312] rounded-2xl border border-amber-500/10">
                  <span className="text-[10px] font-mono tracking-widest text-amber-400 uppercase">
                    {isRtl ? 'عبيرك المقترح المطابق' : 'YOUR PERFECT SCENT MATCH'}
                  </span>

                  <h4 className="text-2xl font-serif font-semibold text-amber-100 mt-2 mb-4">
                    {isRtl ? result.nameAr : result.nameEn}
                  </h4>

                  {/* Perfume Image & Info Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center text-start">
                    <div className="relative rounded-xl overflow-hidden aspect-square max-w-[240px] mx-auto bg-warm border border-amber-500/15">
                      <img
                        src={result.image}
                        alt={result.nameEn}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-2 right-2 px-2 py-1 bg-[#100f0e]/85 rounded-md flex items-center gap-1 border border-amber-500/20 text-yellow-400 text-[10px]">
                        <Star className="w-3 h-3 fill-amber-400 stroke-amber-400" />
                        <span>{result.rating}</span>
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase tracking-wider font-mono text-amber-300/80 bg-amber-500/10 px-2 py-0.5 rounded">
                        {isRtl ? `قسم: ${result.category === 'traditional' ? 'شرقي مغربي' : result.category === 'french' ? 'فرنسي فاخر' : result.category === 'niche' ? 'نيش مستقل' : 'بخور منزلي'}` : `Section: ${result.category}`}
                      </span>
                      <p className="text-gray-400 text-xs md:text-sm leading-relaxed mt-3">
                        {isRtl ? result.descriptionAr : result.descriptionEn}
                      </p>

                      {/* Notes Details */}
                      <div className="mt-4 border-t border-gray-800/80 pt-3">
                        <span className="text-[10px] font-mono text-amber-400/90 block mb-1">
                          {isRtl ? 'المكونات العطرية الأساسية ' : 'Primary Fragrance Notes'}
                        </span>
                        <div className="flex flex-wrap gap-1.5 mt-1.5">
                          {(isRtl ? result.notes.baseAr : result.notes.baseEn).slice(0,3).map((item, idx) => (
                            <span key={idx} className="text-[9px] bg-gray-900 text-gray-300 px-2 py-1 rounded border border-gray-800">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Pricing Info */}
                      <div className="mt-5 flex items-baseline gap-2">
                        <span className="text-xs text-gray-500 font-mono">
                          {isRtl ? 'تبدأ الأسعار من' : 'Prices starting from'}
                        </span>
                        <span className="text-xl font-bold font-mono text-amber-300">
                          {result.sizes[0].price} {isRtl ? 'د.م.' : 'MAD'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-8 flex flex-col sm:flex-row gap-3.5 justify-center">
                    <button
                      onClick={() => handleWhatsAppOrder(result)}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 hover:scale-[1.02] text-[#fff] text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-lg shrink-0 cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4 fill-white" />
                      {isRtl ? 'طلب عبر الواتساب فوراً' : 'Order Now on WhatsApp'}
                    </button>

                    <button
                      onClick={() => onAddToCart(result, 0)}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-transparent hover:bg-amber-500/10 hover:text-amber-300 text-amber-200 border border-amber-500/30 text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer"
                    >
                      {isRtl ? 'إضافة إلى سلة تسوقك' : 'Add to Shopping Cart'}
                    </button>

                    <button
                      onClick={restartQuiz}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-transparent hover:bg-gray-800 text-gray-400 hover:text-gray-200 text-xs tracking-wider transition-all duration-300 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      {isRtl ? 'إعادة تشغيل الاختبار' : 'Retake Quiz'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
