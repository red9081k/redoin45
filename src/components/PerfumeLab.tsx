import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, MessageSquare, Plus, Check, Beaker, HelpCircle } from 'lucide-react';
import { Language, BespokeBlend } from '../types';

interface PerfumeLabProps {
  language: Language;
}

// Custom formulation options
const BASE_NOTES = [
  { id: 'oud', labelAr: 'العود الكامبودي الملكي', labelEn: 'Royal Cambodian Oud', price: 150, descAr: 'ثقيل، دخاني، فخم، يدوم لعدة أيام', descEn: 'Dense, smoky, royal, lasts for days' },
  { id: 'amber', labelAr: 'العنبر الدافئ السيّال', labelEn: 'Warm Liquid Amber', price: 120, descAr: 'بلسمي، محلى بدفء الصحراء الذهبية', descEn: 'Balsamic, sweetened with golden desert warmth' },
  { id: 'musk', labelAr: 'المسك الأبيض النقي المطهّر', labelEn: 'Pristine White Musk', price: 90, descAr: 'نظيف جداً، يشبه رائحة النظافة والباودر الهادئ', descEn: 'Ultra-clean, reminiscent of pure powder and light silk' },
  { id: 'sandal', labelAr: 'خشب الصندل المغربي العتيق', labelEn: 'Ancient Moroccan Sandalwood', price: 100, descAr: 'ترابي، دافئ، كريمي ومريح للأعصاب', descEn: 'Woody, creamy, grounding and deeply comforting' }
];

const HEART_NOTES = [
  { id: 'rose', labelAr: 'الورد الجوري الدمشقي القديم', labelEn: 'Aged Damascus Damask Rose', price: 80, descAr: 'رومانسية طاغية تفوح بعبق بساتين الملوك', descEn: 'Overwhelming romance reflecting royal botanical gardens' },
  { id: 'jasmine', labelAr: 'ياسمين الأندلس الأبيض النادر', labelEn: 'Rare Andalusian White Jasmine', price: 70, descAr: 'حلو، غني، زهر بري يضفي أناقة وضوح قوية', descEn: 'Sweet, honeyed, rich wild blossoms bringing high elegance' },
  { id: 'lavender', labelAr: 'خزامى جبال الأطلس المغربية المهدئة', labelEn: 'Soothing Moroccan Atlas Lavender', price: 50, descAr: 'عشبي ومريح، يبعث بالسكينة والبهجة الفاخرة', descEn: 'Herbal and serene, triggering sheer wellness and tranquility' },
  { id: 'saffron', labelAr: 'خيوط الزعفران المغربي الأحمر', labelEn: 'Moroccan Red Saffron Threads', price: 95, descAr: 'تابلي دافئ، ملكي غامض ولمسات أرستقراطية', descEn: 'Warm spiced, exotic, mysterious and highly luxurious' }
];

const TOP_NOTES = [
  { id: 'bergamot', labelAr: 'البرغموت الإيطالي البارد', labelEn: 'Crisp Italian Bergamot', price: 30, descAr: 'حمضي، فوار ومنعش للروح والذهن', descEn: 'Sparkling, citrusy and highly rejuvenating' },
  { id: 'orange', labelAr: 'براعم زهر البرتقال (النيرولي)', labelEn: 'Neroli Blossoms (Zahr el-Bourdi)', price: 40, descAr: 'حلو المذاق، طازج، مأخوذ من فروع رياضات مراكش', descEn: 'Bittersweet, fresh, absolute signature of Marrakech courtyards' },
  { id: 'mint', labelAr: 'النعناع البلدي المغربي البارد', labelEn: 'Cool Wild Moroccan Mint', price: 25, descAr: 'منعش ببرودة الثلج المنعش للجسم والأنف', descEn: 'Ice-cool, crisp, stimulating and highly fresh' }
];

const BOTTLE_SIZES = [
  { ml: 50, labelAr: 'عبوة الفخامة الذهبية (50 مل)', labelEn: 'Luxury Gold Vial (50ml)', baseMultiplier: 1.0, containerCost: 50 },
  { ml: 100, labelAr: 'القارورة الإمبراطوريّة الكبرى (100 مل)', labelEn: 'Imperial Sovereign Flask (100ml)', baseMultiplier: 1.6, containerCost: 80 }
];

export default function PerfumeLab({ language }: PerfumeLabProps) {
  const [selectedBase, setSelectedBase] = useState(BASE_NOTES[0]);
  const [selectedHeart, setSelectedHeart] = useState(HEART_NOTES[0]);
  const [selectedTop, setSelectedTop] = useState(TOP_NOTES[0]);
  const [selectedSize, setSelectedSize] = useState(BOTTLE_SIZES[0]);
  const [customName, setCustomName] = useState('');
  const [totalPrice, setTotalPrice] = useState(300);

  // Recalculate price whenever components change
  useEffect(() => {
    const rawSum = selectedBase.price + selectedHeart.price + selectedTop.price;
    const sizeAdjustedPrice = Math.round((rawSum * selectedSize.baseMultiplier) + selectedSize.containerCost);
    setTotalPrice(sizeAdjustedPrice);
  }, [selectedBase, selectedHeart, selectedTop, selectedSize]);

  const handleOrderCustomPerfume = () => {
    const cleanName = customName.trim() || (language === 'ar' ? 'سحر مراكش الملكي' : 'Royal Magic of Marrakech');
    
    const messageAr = `السلام عليكم متجر عطور نُهى. قمت بتركيب وطلب عطر خاص بي عبر مختبر العطور الافتراضي للمتجر:\n\n` +
      `- *اسم عُطري المبتكر*: 🧪 ${cleanName}\n` +
      `- *قاعدة العطر*: ${selectedBase.labelAr}\n` +
      `- *قلب العطر*: ${selectedHeart.labelAr}\n` +
      `- *قمة العطر (الرأس)*: ${selectedTop.labelAr}\n` +
      `- *حجم الزجاجة المطلوب*: ${selectedSize.labelAr}\n\n` +
      `*السعر الإجمالي النهائي الكلي المحسوب*: *${totalPrice} درهم مغربي*.\n` +
      `أود تأكيد طلبي لتقوموا بتركيبه ورشه بالحب يدوياً وشحنه لي! شكرا جزيلا لمتجر عطور نُهى مراكش.`;

    const messageEn = `Hello Nouha Perfumes! I designed a custom bespoke fragrance bottle using your online formulation mixer:\n\n` +
      `- *Bespoke Blend Name*: 🧪 ${cleanName}\n` +
      `- *Base Anchor Note*: ${selectedBase.labelEn}\n` +
      `- *Heart Middle Note*: ${selectedHeart.labelEn}\n` +
      `- *Top Head Note*: ${selectedTop.labelEn}\n` +
      `- *Selected Volume*: ${selectedSize.labelEn}\n\n` +
      `*Final Computed Cost*: *${totalPrice} MAD*.\n` +
      `Please let me know when you can formulate and dispatch my custom bottle! Thank you, Ridwan and Amin.`;

    const finalMsg = language === 'ar' ? messageAr : messageEn;
    const cleanNum = '212627656594'; // official Morocco phone
    const finalUrl = `https://wa.me/${cleanNum}?text=${encodeURIComponent(finalMsg)}`;
    window.open(finalUrl, '_blank');
  };

  const isRtl = language === 'ar';

  return (
    <div id="bespoke-perfume-lab" className="mt-14 relative p-6 pt-10 pb-10 md:p-12 rounded-2xl border border-amber-500/15 bg-gradient-to-t from-[#141211] via-[#100f0e] to-[#121110] overflow-hidden">
      {/* Decorative floating test tubes background visual */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] opacity-[0.02] border border-amber-200 rounded-full blur-xl pointer-events-none" />

      {/* Lab Header */}
      <div className="text-center mb-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-xs font-mono text-amber-300 font-medium mb-3">
          <Beaker className="w-3.5 h-3.5" />
          {isRtl ? 'مختبر نُهى الافتراضي للعطور المخصصة' : 'Interactive Bespoke Atelier Lab'}
        </span>
        <h3 className="text-2xl md:text-3xl font-serif font-medium text-amber-100 tracking-tight">
          {isRtl ? 'صمّم عُطرك الخاص بيدك ودعنا نركّبه لك' : 'Masterpiece Perfume Creator'}
        </h3>
        <p className="text-gray-400 text-xs md:text-sm mt-2 max-w-xl mx-auto leading-relaxed">
          {isRtl 
            ? 'امزج واخلط نوتات العطور الفخمة من عود ومسك وياسمين واصنع تحفة فنية تلائم بصمتك واختبر مزيجك المتناسق معنا فورًا.'
            : 'Unleash your inner alchemist. Select pristine botanical extracts to formulate a scent profile reflecting your authentic self.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Step Customizers - Grid Columns 1 to 7 */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* 1. Base Note Selection */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-semibold tracking-wider text-amber-300 font-mono flex items-center gap-1">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-amber-500/20 text-yellow-300 text-[10px]">1</span>
                {isRtl ? 'قاعدة لتثبيت العطر (Base Note) - الدفء والثبات' : 'Anchor Note (Base) - Warmth & Longevity'}
              </span>
              <span className="text-[10px] text-gray-500 font-mono">+{selectedBase.price} MAD</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {BASE_NOTES.map((note) => (
                <button
                  key={note.id}
                  id={`lab-base-${note.id}`}
                  onClick={() => setSelectedBase(note)}
                  className={`p-3.5 rounded-xl border text-start transition-all duration-300 cursor-pointer ${
                    selectedBase.id === note.id
                      ? 'border-amber-400 bg-amber-500/5 text-amber-100 shadow-md shadow-amber-500/2'
                      : 'border-gray-800 bg-[#161413]/70 text-gray-400 hover:border-gray-700 hover:text-gray-300'
                  }`}
                >
                  <div className="flex justify-between items-center font-medium text-xs md:text-sm">
                    <span>{isRtl ? note.labelAr : note.labelEn}</span>
                    {selectedBase.id === note.id && <Check className="w-3.5 h-3.5 text-amber-400" />}
                  </div>
                  <p className="text-[10px] text-gray-500 mt-1 font-sans">{isRtl ? note.descAr : note.descEn}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Heart Note Selection */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-semibold tracking-wider text-amber-300 font-mono flex items-center gap-1">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-amber-500/20 text-yellow-300 text-[10px]">2</span>
                {isRtl ? 'قلب العطر النابض (Heart Note) - جوهر الرائحة وروحه' : 'Middle Note (Heart) - Essence & Character'}
              </span>
              <span className="text-[10px] text-gray-500 font-mono">+{selectedHeart.price} MAD</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {HEART_NOTES.map((note) => (
                <button
                  key={note.id}
                  id={`lab-heart-${note.id}`}
                  onClick={() => setSelectedHeart(note)}
                  className={`p-3.5 rounded-xl border text-start transition-all duration-300 cursor-pointer ${
                    selectedHeart.id === note.id
                      ? 'border-amber-400 bg-amber-500/5 text-amber-100 shadow-md shadow-amber-500/2'
                      : 'border-gray-800 bg-[#161413]/70 text-gray-400 hover:hover:border-gray-700 hover:text-gray-300'
                  }`}
                >
                  <div className="flex justify-between items-center font-medium text-xs md:text-sm">
                    <span>{isRtl ? note.labelAr : note.labelEn}</span>
                    {selectedHeart.id === note.id && <Check className="w-3.5 h-3.5 text-amber-400" />}
                  </div>
                  <p className="text-[10px] text-gray-500 mt-1 font-sans">{isRtl ? note.descAr : note.descEn}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Top Note Selection */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-semibold tracking-wider text-amber-300 font-mono flex items-center gap-1">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-amber-500/20 text-yellow-300 text-[10px]">3</span>
                {isRtl ? 'الانطباع الأول (Top Note) - رأس العطر المنعش الفوار' : 'Opening Note (Top) - Sparkle & First Impression'}
              </span>
              <span className="text-[10px] text-gray-500 font-mono">+{selectedTop.price} MAD</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {TOP_NOTES.map((note) => (
                <button
                  key={note.id}
                  id={`lab-top-${note.id}`}
                  onClick={() => setSelectedTop(note)}
                  className={`p-3.5 rounded-xl border text-start transition-all duration-300 cursor-pointer ${
                    selectedTop.id === note.id
                      ? 'border-amber-400 bg-amber-500/5 text-amber-100 shadow-md shadow-amber-500/2'
                      : 'border-gray-800 bg-[#161413]/70 text-gray-400 hover:hover:border-gray-700 hover:text-gray-300'
                  }`}
                >
                  <div className="flex justify-between items-center font-medium text-xs">
                    <span>{isRtl ? note.labelAr : note.labelEn}</span>
                    {selectedTop.id === note.id && <Check className="w-3.5 h-3.5 text-amber-400" />}
                  </div>
                  <p className="text-[10px] text-gray-500 mt-1 font-sans leading-tight">{isRtl ? note.descAr : note.descEn}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 4. Bottle Size Selection */}
          <div>
            <span className="block text-xs font-semibold tracking-wider text-amber-300 font-mono mb-3 flex items-center gap-1">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-amber-500/20 text-yellow-300 text-[10px]">4</span>
              {isRtl ? 'حجم زجاجة العطر وتغليفها' : 'Select Volume & Packaging style'}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BOTTLE_SIZES.map((size) => (
                <button
                  key={size.ml}
                  id={`lab-size-${size.ml}`}
                  onClick={() => setSelectedSize(size)}
                  className={`p-4 rounded-xl border text-start transition-all duration-300 cursor-pointer ${
                    selectedSize.ml === size.ml
                      ? 'border-amber-400 bg-amber-500/5 text-amber-100 shadow-md shadow-amber-500/2'
                      : 'border-gray-800 bg-[#161413]/70 text-gray-400 hover:hover:border-gray-700 hover:text-gray-300'
                  }`}
                >
                  <div className="flex justify-between items-center font-medium text-xs md:text-sm">
                    <span>{isRtl ? size.labelAr : size.labelEn}</span>
                    {selectedSize.ml === size.ml && <Check className="w-4 h-4 text-amber-400" />}
                  </div>
                  <p className="text-[10px] text-gray-500 mt-1">
                    {isRtl 
                      ? `بمعامل ضرب ${size.baseMultiplier}x وتكلفة حاوية زجاجية تبلغ ${size.containerCost} د.م.`
                      : `Applied Scale: ${size.baseMultiplier}x, Flask premium cost: +${size.containerCost} MAD`}
                  </p>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Custom formulation display & final order box - Grid Columns 8 to 12 */}
        <div className="lg:col-span-5 border border-amber-500/10 rounded-2xl p-6 md:p-8 bg-black/40 backdrop-blur-md relative overflow-hidden flex flex-col justify-between self-stretch h-full">
          {/* Subtle flask graphic */}
          <div className="absolute -bottom-10 -right-10 w-44 h-44 opacity-[0.03] pointer-events-none">
            🧪
          </div>

          <div className="space-y-6">
            <div className="text-center pb-4 border-b border-gray-800/80">
              <span className="text-xs uppercase tracking-widest text-amber-400 font-mono block">
                {isRtl ? 'تفاصيل تركيبتك الحالية' : 'YOUR BESPOKE ACTIVE FORMULA'}
              </span>
              <div className="text-3xl font-bold font-mono text-amber-300 mt-2.5">
                {totalPrice} <span className="text-xs font-normal text-amber-400/80">{isRtl ? 'درهم مغربي' : 'MAD'}</span>
              </div>
            </div>

            {/* Formulation listing details */}
            <div className="space-y-4">
              <div className="flex justify-between items-start text-xs">
                <span className="text-gray-500 uppercase font-mono tracking-wider">{isRtl ? 'المقدمة (علوية):' : 'Top opening:'}</span>
                <span className="text-amber-200 font-medium text-end">{isRtl ? selectedTop.labelAr : selectedTop.labelEn}</span>
              </div>
              <div className="flex justify-between items-start text-xs">
                <span className="text-gray-500 uppercase font-mono tracking-wider">{isRtl ? 'القلب (الجوهر):' : 'Heart essence:'}</span>
                <span className="text-amber-200 font-medium text-end">{isRtl ? selectedHeart.labelAr : selectedHeart.labelEn}</span>
              </div>
              <div className="flex justify-between items-start text-xs">
                <span className="text-gray-500 uppercase font-mono tracking-wider">{isRtl ? 'القاعدة (التثبيت):' : 'Base anchor:'}</span>
                <span className="text-amber-200 font-medium text-end">{isRtl ? selectedBase.labelAr : selectedBase.labelEn}</span>
              </div>
              <div className="flex justify-between items-start text-xs">
                <span className="text-gray-500 uppercase font-mono tracking-wider">{isRtl ? 'الحجم والتغليف:' : 'Size & Vial:'}</span>
                <span className="text-amber-200 font-medium text-end">{isRtl ? selectedSize.ml : selectedSize.ml} ml</span>
              </div>
            </div>

            {/* Input bespoke fragrance name */}
            <div className="mt-6 pt-4 border-t border-gray-800/80">
              <label htmlFor="custom-scent-name" className="block text-xs font-mono text-gray-400 mb-2">
                {isRtl ? 'اسم عُطرك المبتكر الخاص (اختياري):' : 'Give Your Scent a Beautiful Name (Optional):'}
              </label>
              <input
                id="custom-scent-name"
                type="text"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder={isRtl ? 'مثال: نسمات الأطلس المغربية' : 'e.g., Midnight Sahara Breeze'}
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-800 text-amber-100 bg-[#141211]/80 text-xs focus:border-amber-500/50 focus:ring-0 outline-none placeholder:text-gray-600 transition-all duration-300"
              />
            </div>
          </div>

          <div className="mt-8 pt-4">
            <p className="text-[11px] text-gray-500 leading-relaxed mb-4 text-center">
              {isRtl 
                ? 'ملاحظة: سيتم تركيب هذا العطر يدوياً وبدقة كيميائية بالغة في مختبر نُهى للعطور بمراكش وتعبئته فور تأكيد طلبك عبر الواتساب.'
                : 'Note: This customized bottle will be diligently hand-poured with precise molecular accuracy in our Marrakech lab upon WhatsApp confirmation.'}
            </p>

            <button
              onClick={handleOrderCustomPerfume}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 hover:scale-[1.02] text-[#fff] text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-xl cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              {isRtl ? 'اطلب تركيبتك عبر الواتساب' : 'Order This Formulation'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
