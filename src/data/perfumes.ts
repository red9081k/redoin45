import { Perfume } from '../types';

export const PERFUMES: Perfume[] = [
  {
    id: '1',
    nameAr: 'سر الأندلس - عنبر وعود',
    nameEn: 'Andalusian Secret - Amber & Oud',
    descriptionAr: 'تحفة دافئة تنقلك لقصور غرناطة ومراكش. يمزج بين العود الملكي الفاخر والعنبر المشع بلمسات دافئة من القرفة والزعفران.',
    descriptionEn: 'A warm masterpiece transporting you to the palaces of Granada and Marrakech. Blends royal premium oud with radiant amber and warm accent notes of saffron.',
    category: 'traditional',
    image: '/src/assets/images/traditional_amber_perfume_1781147020595.png',
    rating: 4.9,
    bestSeller: true,
    notes: {
      topAr: ['الزعفران المغربي', 'الحبهان البارد', 'الهيل'],
      topEn: ['Moroccan Saffron', 'Cold Cardamom', 'Nutmeg'],
      heartAr: ['بخور العود والورد', 'أخشاب الباتشولي الطبيعية'],
      heartEn: ['Oud Wood Smoke', 'Natural Patchouli Woods', 'Damask Rose'],
      baseAr: ['العنبر الملكي الأسود', 'المسك الصافي', 'جرام عود معتق'],
      baseEn: ['Royal Black Amber', 'Pure Musk', 'Moroccan Cedarwood']
    },
    sizes: [
      { ml: 30, price: 390, arLabel: 'زجاجة برونز مصغرة (30 مل)', enLabel: 'Mini Bronze Bottle (30ml)' },
      { ml: 50, price: 540, arLabel: 'زجاجة ذهبية كلاسيكية (50 مل)', enLabel: 'Classic Golden Bottle (50ml)' },
      { ml: 100, price: 890, arLabel: 'القارورة الملكية الكبيرة (100 مل)', enLabel: 'Royal Grand Flask (100ml)' }
    ]
  },
  {
    id: '2',
    nameAr: 'زهور الأطلس - الياسمين والنرجس',
    nameEn: 'Atlas Blossoms - Jasmine & Narcissus',
    descriptionAr: 'باقة مذهلة من رياحين جبال الأطلس المغربية مع لمسة فرنسية باريسية رقيقة من الياسمين المعطر بالندى وزهر البرتقال الطازج.',
    descriptionEn: 'A breathtaking bouquet of Moroccan Atlas Mountain flora blended with delicate Parisian jasmine, fresh dew-covered roses, and sweet orange blossom.',
    category: 'french',
    image: '/src/assets/images/french_floral_perfume_1781147036949.png',
    rating: 4.8,
    bestSeller: true,
    notes: {
      topAr: ['براعم زهر البرتقال', 'اليوسفي المنعش'],
      topEn: ['Orange Blossom Buds', 'Zesty Mandarin', 'Bergamot'],
      heartAr: ['ياسمين النيل الأبيض', 'الورد الدمشقي الوردي', 'النرجس الجبلي'],
      heartEn: ['Nile White Jasmine', 'Pink Damask Rose', 'Mountain Narcissus'],
      baseAr: ['المسك الأبيض الرقيق', 'الفانيليا المدغشقرية الحلوة'],
      baseEn: ['Delicate White Musk', 'Sweet Madagascan Vanilla', 'Light Sandalwood']
    },
    sizes: [
      { ml: 50, price: 420, arLabel: 'زجاجة بلورية نقية (50 مل)', enLabel: 'Crystal Clear Spray (50ml)' },
      { ml: 100, price: 680, arLabel: 'القارورة الذهبية الفاخرة (100 مل)', enLabel: 'Luxury Gold Mist (100ml)' }
    ]
  },
  {
    id: '3',
    nameAr: 'الذهب الأسود - نيش للجنسين',
    nameEn: 'Black Gold - Elite Niche',
    descriptionAr: 'عطر الفخامة المستقلة للرجال والنساء. يتميز برائحة الجلد الراقية المغلفة بلمسات الصندل والزعفران الداكن والقهوة المحمصة.',
    descriptionEn: 'The scent of independent luxury for modern men and women. Showcases premium rich leather wrapped in dark luxury saffron, sandalwood, and roasted coffee notes.',
    category: 'niche',
    image: '/src/assets/images/niche_unisex_perfume_1781147052504.png',
    rating: 5.0,
    bestSeller: true,
    notes: {
      topAr: ['حبوب البن المحمصة', 'الزعفران البري الداكن'],
      topEn: ['Roasted Coffee Beans', 'Wild Saffron', 'Pink Pepper'],
      heartAr: ['الجلود الإيطالية الناعمة', 'أوراق التبغ الفاخرة', 'أوركيد الليل'],
      heartEn: ['Fine Tuscan Leather', 'Elite Tobacco Leaf', 'Night Orchid'],
      baseAr: ['أخشاب الصندل السريلانكية', 'عشب الخزامى العطري', 'عنبر الحوت المعتق'],
      baseEn: ['Sri Lankan Sandalwood', 'Vetyver Java', 'Aged Pure Ambergris']
    },
    sizes: [
      { ml: 50, price: 720, arLabel: 'زجاجة بازلت سوداء غامضة (50 مل)', enLabel: 'Mystic Black Basalt (50ml)' },
      { ml: 100, price: 1190, arLabel: 'القارورة الإمبراطورية الضخمة (100 مل)', enLabel: 'Imperial Grand Bottle (100ml)' }
    ]
  },
  {
    id: '4',
    nameAr: 'بخور الملوك - بخور وعطور مغربية',
    nameEn: 'Kings Bakhoor - Royal Incense Blend',
    descriptionAr: 'مزيج بخور فاخر مصمم لتعطير المجالس والقاعات الكبرى. يفوح بعبير العود المعتق، العنبر الجاف، والمستكة الطبيعية الفاخرة.',
    descriptionEn: 'A luxury traditional bakhoor blend designed to perfume grand Moroccan salons. Exudes aromas of aged Cambodian oud, dry amber, and natural mastic resins.',
    category: 'home',
    image: '/src/assets/images/incense_bakhoor_set_1781147072103.png',
    rating: 4.9,
    bestSeller: false,
    notes: {
      topAr: ['مستكة يونانية بيضاء', 'زهر البرتقال الفواح'],
      topEn: ['White Greek Mastic', 'Fragrant Orange Flower'],
      heartAr: ['خشب الصندل المغربي', 'رقائق العود الكامبودي الخالصة'],
      heartEn: ['Moroccan Sandalwood', 'Cambodian Oud Wood Chips'],
      baseAr: ['العنبر الجاف الدافئ', 'خلطة توابل مراكش العطرية'],
      baseEn: ['Warm Golden Amber', 'Secret Marrakech Spice Herbs']
    },
    sizes: [
      { ml: 60, price: 280, arLabel: 'وعاء نحاسي تقليدي صغير (60 غرام)', enLabel: 'Small Traditional Copper Pot (60g)' },
      { ml: 150, price: 590, arLabel: 'صندوق الهدايا الملكي الكبير (150 غرام)', enLabel: 'Royal Gift Wooden Box (150g)' }
    ]
  },
  {
    id: '5',
    nameAr: 'مسك مراكش - باودر الورد الدافئ',
    nameEn: 'Marrakech Powder Musk - Scent of Rose',
    descriptionAr: 'إحساس مذهل بالانتعاش الفائق والنعومة كالحرير. مسك البودرة الكلاسيكي ممتزجاً بمستخلص الورد الجوري المغربي المعصور يدوياً.',
    descriptionEn: 'An exceptional sense of ultimate freshness and silkiness. Combining classical powdered musk with hand-pressed Moroccan Damask rose essence.',
    category: 'traditional',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80',
    rating: 4.7,
    bestSeller: false,
    notes: {
      topAr: ['لمسات الباودر الناعمة', 'الياسمين الأبيض البري'],
      topEn: ['Delicate Powder Chords', 'Wild White Jasmine'],
      heartAr: ['الورد الجوري الدمشقي القديم', 'براعم السوسن البنفسجي'],
      heartEn: ['Hand-picked Damask Rose', 'Sweet Iris Petals'],
      baseAr: ['المسك الملكي الأبيض الصافي', 'أخشاب الأرز العطرية'],
      baseEn: ['Royal White Musk Chords', 'Atlas Cedar Wood']
    },
    sizes: [
      { ml: 30, price: 250, arLabel: 'تولة مسك زيت مركّز فاخر (12 مل)', enLabel: 'Luxury Concentrated Scent Tokla (12ml)' },
      { ml: 50, price: 380, arLabel: 'بخاخ المسك الوردي الجذاب (50 مل)', enLabel: 'Powder Musk Spray (50ml)' },
      { ml: 100, price: 590, arLabel: 'عبوة الفخامة الكلاسيكية الكبيرة (100 مل)', enLabel: 'Supreme Deluxe Bottle (100ml)' }
    ]
  },
  {
    id: '6',
    nameAr: 'سحر الصيف الفرنسي - النعناع والحمضيات',
    nameEn: 'Le Parisien - French Citron & Mint',
    descriptionAr: 'رائحة منعشة ومثيرة تنبض بالحياة، مستوحاة من الصيف في جنوب فرنسا وجبال جيرسيه. يطغى عليه النعناع البارد والليمون الحامض وصمغ اللبان.',
    descriptionEn: 'A sparkling, lively fragrance inspired by summer in southern France and Grasse. Dominated by cool mint, crisp Calabrian lemon, and light olibanum resins.',
    category: 'french',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80',
    rating: 4.6,
    bestSeller: false,
    notes: {
      topAr: ['الليمون الإيطالي', 'النعناع البارد البري', 'الجريب فروت'],
      topEn: ['Calabrian Citrons', 'French Cold Mint', 'Zesty Grapefruit'],
      heartAr: ['الزنجبيل المنعش', 'زهرة إبرة الراعي الفواحة'],
      heartEn: ['Spicy Fresh Ginger', 'Pelargonium Petals', 'Green Apple'],
      baseAr: ['نجيل الهند العطري', 'أخشاب الأرز الشامخة', 'البخور الأبيض'],
      baseEn: ['Vetyver Roots', 'Sturdy Cedarwood', 'Pure Frankincense']
    },
    sizes: [
      { ml: 50, price: 380, arLabel: 'زجاجة رذاذ فضية (50 مل)', enLabel: 'Silver Spray Flask (50ml)' },
      { ml: 100, price: 590, arLabel: 'العبوة الدائرية الذهبية (100 مل)', enLabel: 'Grand Golden Sphere (100ml)' }
    ]
  },
  {
    id: '7',
    nameAr: 'إمبراطورية الزعفران - توابل وعود نيش',
    nameEn: 'Saffron Saffron - Imperial Spice Niche',
    descriptionAr: 'عطر برائحة غامضة للباحثين عن التميّز المطلق. يتميز بنفحات الزعفران الأحمر اليوناني الممتزجة بخشب الباتشولي الترابي والفلفل الطازج.',
    descriptionEn: 'A mysterious, dark scent for individuals seeking absolute distinction. Emphasizes notes of vivid Red Saffron blended with dark earth patchouli and pink pepper.',
    category: 'niche',
    image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    bestSeller: false,
    notes: {
      topAr: ['درنات الزعفران الأحمر', 'توت العليق الأسود'],
      topEn: ['Red Saffron Roots', 'Black Raspberry', 'Bergamot Essence'],
      heartAr: ['الجلود الفاخرة المعتّقة', 'ورود البنفسج الخجولة'],
      heartEn: ['Aged Luxury Leather', 'Soft Violet Leaves', 'Geranium Oil'],
      baseAr: ['أخشاب الكشمير الفخمة', 'رذاذ الباتشولي الترابي', 'نجيل الهند'],
      baseEn: ['Lush Cashmere Woods', 'Earthy Patchouli Spirit', 'Haitian Vetiver']
    },
    sizes: [
      { ml: 50, price: 690, arLabel: 'زجاجة زجاجية من السيراميك الأسود (50 مل)', enLabel: 'Delicate Black Ceramic Spray (50ml)' },
      { ml: 100, price: 1050, arLabel: 'زجاجة مذهّبة يدوية ممتازة (100 مل)', enLabel: 'Hand-Gilded Premium Bottle (100ml)' }
    ]
  },
  {
    id: '8',
    nameAr: 'باهية مراكش - زهر البرتقال واللافندر المهدئ',
    nameEn: 'Bahia Palace - Citrus & Soothing Lavender',
    descriptionAr: 'رائحة منعشة تملأ القلوب بالبهجة وتطرد التوتر، برائحة رياض قصر الباهية بمراكش. خُلاصة اللافندر البري وزهرة البرتقال المهدئة.',
    descriptionEn: 'A fresh room mist and cologne that repels stress and fills homes with bliss, recreating Marrakech Bahia Palace gardens. Composed of pure French lavender and calming neroli.',
    category: 'home',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    bestSeller: false,
    notes: {
      topAr: ['مستخلص قشر الليمون المغربي', 'البرغموت العبق'],
      topEn: ['Moroccan Lemon Peel Oil', 'Zesty Bergamot'],
      heartAr: ['زهور اللافندر الخزامى الصافية', 'زيت الميرمية'],
      heartEn: ['Pure Lavender Flowers', 'Clary Sage Herbal Drops'],
      baseAr: ['المسك الأبيض المطهر', 'الأخشاب العطرية الخفيفة'],
      baseEn: ['Pristine Sanitizing Musk', 'Sun-baked Sandalwood']
    },
    sizes: [
      { ml: 100, price: 190, arLabel: 'بخاخ منزلي زجاجي فاخر (100 مل)', enLabel: 'Premium Scented Interior Mist (100ml)' },
      { ml: 250, price: 340, arLabel: 'القارورة العائلية الموفّرة (250 مل)', enLabel: 'Bahia Family Refill Decanter (250ml)' }
    ]
  },
  {
    id: '9',
    nameAr: 'عنبر الصحراء الداكن - ملكي شرقي',
    nameEn: 'Sahara Amber Dust - Royal Oriental Dark',
    descriptionAr: 'تمثيل حقيقي لدفء رمال الصحراء المغربية وسماء الليل المرصعة بالنجوم. عطر عنبري دافئ برائحة دخانية جذابة وثابتة لأيام.',
    descriptionEn: 'A stellar representation of the warmth of Moroccan desert dunes and starry night skies. A dense amber accord fused with dark vanilla wood smoke, lasting for days.',
    category: 'traditional',
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    bestSeller: false,
    notes: {
      topAr: ['البخور المغربي القديم', 'رذاذ الفلفل الوردي'],
      topEn: ['Traditional Old Bukhoor', 'Spiced Pink Pepper'],
      heartAr: ['أشجار اللبان العطرية', 'العنبر الذهبي السيّال'],
      heartEn: ['Holy Frankincense Tears', 'Glowing Golden Amber Oil'],
      baseAr: ['خشب الصندل العتيق', 'الفانيليا المدخنة', 'بلسم البيرو'],
      baseEn: ['Ancient Sandalwood Stumps', 'Charred Bourbon Vanilla', 'Peru Balsam']
    },
    sizes: [
      { ml: 50, price: 490, arLabel: 'زجاجة كريستالية نحاسية (50 مل)', enLabel: 'Copper Chased crystal (50ml)' },
      { ml: 100, price: 790, arLabel: 'قارورة الفارس الكبيرة (100 مل)', enLabel: 'Grand Knight Decanter (100ml)' }
    ]
  },
  {
    id: '10',
    nameAr: 'نسيم الأطلسي - ملح البحر والمسك الأبيض',
    nameEn: 'Atlantic Breeze - Sea Salt & Marine Amber',
    descriptionAr: 'رائحة الحرية والرياح الباردة المنبعثة من شواطئ مدينة الصويرة الأطلسية ممتزجة بالمسك الرقيق والأشنة الخضراء.',
    descriptionEn: 'The scent of coastal freedom and cool Atlantic winds from Essaouira. Features fresh marine mist, pure spray elements, soft sea salt crystals, and fine green moss.',
    category: 'french',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=600&q=80',
    rating: 4.7,
    bestSeller: false,
    notes: {
      topAr: ['نسيم البحر الأيوني', 'البرغموت المعصور'],
      topEn: ['Ionic Sea Spray Accord', 'Cold Pressed Bergamot'],
      heartAr: ['ملح البحر الجاف', 'ألف ميرمية معطرة'],
      heartEn: ['Dry Coast Sea Salt', 'Wild Sage Stems', 'Mint Sprigs'],
      baseAr: ['الطحالب البحرية الرطبة', 'المسك الأبيض الهادئ', 'الأخشاب الانسيابية'],
      baseEn: ['Atlantic Vetiver Roots', 'Pristine White Musk', 'Sunbleached Driftwood']
    },
    sizes: [
      { ml: 50, price: 390, arLabel: 'زجاجة زرقاء متلألئة (50 مل)', enLabel: 'Ocean Blue Atomizer (50ml)' },
      { ml: 100, price: 620, arLabel: 'القارورة البحرية الكبيرة (100 مل)', enLabel: 'Sailor Large Decanter (100ml)' }
    ]
  },
  {
    id: '11',
    nameAr: 'العقود الملكية - خمر وباتشولي فاخر',
    nameEn: 'Royal Decades - Aged Patchouli Elite',
    descriptionAr: 'عطر نيش آسر يفيض بجاذبية كلاسيكية. باقة مترفة من الباتشولي الملكي المعتق لسنوات مع حبوب الكاكاو الداكنة وأوراق البنفسج الفاخرة.',
    descriptionEn: 'A spellbinding niche fragrance radiating vintage appeal. A lush tapestry of patchouli leaves aged for years, bitter black cacao, and royal violet herbs.',
    category: 'niche',
    image: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    bestSeller: false,
    notes: {
      topAr: ['لمسة أوراق الخمر والشعير', 'بذور الكزبرة العطرة'],
      topEn: ['Amber Rum & Davana Mists', 'Fragrant Coriander Seed'],
      heartAr: ['الباتشولي النبيل المعتق', 'الكاكاو المر الداكن', 'الورد التركي'],
      heartEn: ['Noble Earthy Patchouli', 'Bitter Dark Cacao Pods', 'Damask Turkish Rose'],
      baseAr: ['البخور السيامي الدافئ', 'الفانيليا السوداء وسرو الأطلس'],
      baseEn: ['Siam Sweet Benzoin', 'Black Caviar Vanilla', 'Atlas Cedar Resin']
    },
    sizes: [
      { ml: 50, price: 780, arLabel: 'زجاجة جلدية يدوية فاخرة (50 مل)', enLabel: 'Luxury Hand-stitched Leatherette casing (50ml)' },
      { ml: 100, price: 1250, arLabel: ' قارورة الفخامة العليا (100 مل)', enLabel: 'Sovereign Ultimate Crystal (100ml)' }
    ]
  },
  {
    id: '12',
    nameAr: 'نسيم الرياض - ليمون وزهر برتقال غامق',
    nameEn: 'Riad Serenity - Orange Blossom Mist',
    descriptionAr: 'حوّل منزلك العائلي أو غرفتك إلى رياض مراكشي هادئ. رذاذ فاخر تفوح فيه روائح الحمضيات والريحان الطازج وزهر الليمون الجذاب.',
    descriptionEn: 'Transform your salon or office into a tranquil, light filled Marrakech Riad. A lush mist composed of bittersweet petigrain, green basil leaves, and delightful neroli.',
    category: 'home',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    bestSeller: false,
    notes: {
      topAr: ['الريحان الأخضر الملكي', 'ورق الليمون المعصور'],
      topEn: ['Royal Sweet French Basil', 'Crushed Bitter Lemon Leaf'],
      heartAr: ['براعم زهر النيرولي النيّر', 'زهور إبرة الراعي'],
      heartEn: ['Luminescent Italian Neroli', 'Fresh Pelargonium Blossoms'],
      baseAr: ['نجيل الهند الترابي الدافئ', 'المسك الأبيض والبردي'],
      baseEn: ['Warm Haitian Vetiver Root', 'White Musk', 'Egyptian Papyrus Reed']
    },
    sizes: [
      { ml: 100, price: 190, arLabel: 'بخاخ الغرف الزجاجي الفاخر (100 مل)', enLabel: 'Glass Room atomizer (100ml)' },
      { ml: 250, price: 340, arLabel: 'الديوكانتر الملكي للتعبئة مجدداً (250 مل)', enLabel: 'Royal Salon Refill Decanter (250ml)' }
    ]
  }
];
