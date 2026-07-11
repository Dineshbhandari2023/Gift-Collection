export interface ProductReview {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  avatar?: string;
}

export interface Product {
  id: number;
  nameEn: string;
  nameNp: string;
  priceNpr: number;
  priceUsd: number;
  rating: number;
  reviewsCount: number;
  discountPercent: number;
  image: string;
  images: string[];
  categories: string[];
  isBestSeller: boolean;
  isSpecialOffer: boolean;
  offerType?: 'bogo' | 'seasonal' | 'festival' | 'bundle' | 'limited';
  descriptionEn: string;
  descriptionNp: string;
  featuresEn: string[];
  featuresNp: string[];
  specificationsEn: Record<string, string>;
  specificationsNp: Record<string, string>;
  availability: 'in-stock' | 'out-of-stock';
  reviews: ProductReview[];
}

export interface Category {
  id: string;
  nameEn: string;
  nameNp: string;
  descriptionEn: string;
  descriptionNp: string;
  bannerImage: string;
  icon: string;
}

export const CATEGORIES: Category[] = [
  {
    id: 'birthday',
    nameEn: 'Birthday Gifts',
    nameNp: 'जन्मदिनको उपहार',
    descriptionEn: 'Make their special day unforgettable with our handpicked birthday delights, customized hampers, and joyful surprises.',
    descriptionNp: 'हाम्रो विशेष जन्मदिन उपहारहरू, कस्टमाइज्ड ह्याम्पर्स र रमाइलो सरप्राइजहरूका साथ उहाँहरूको दिनलाई अविस्मरणीय बनाउनुहोस्।',
    bannerImage: 'https://picsum.photos/seed/birthday-cat/1200/600',
    icon: 'Cake'
  },
  {
    id: 'anniversary',
    nameEn: 'Anniversary Gifts',
    nameNp: 'वार्षिकोत्सव उपहार',
    descriptionEn: 'Celebrate milestones of love and togetherness with elegant hampers, premium rose gold sets, and timeless keepsake jewelry boxes.',
    descriptionNp: 'प्रेम र सहयात्राको उत्सवलाई आकर्षक ह्याम्पर्स, प्रिमियम रोज गोल्ड सेटहरू र सदाबहार ज्वेलरी बक्सहरूसँग मनाउनुहोस्।',
    bannerImage: 'https://picsum.photos/seed/anniversary-cat/1200/600',
    icon: 'Heart'
  },
  {
    id: 'wedding',
    nameEn: 'Wedding Gifts',
    nameNp: 'विवाहको उपहार',
    descriptionEn: 'Bless the newlyweds with luxury home decor, silver plated dining sets, and premium coordinated couple hampers.',
    descriptionNp: 'नवविवाहित जोडीलाई विलासी होम डेकोर, सिल्भर प्लेटेड डाइनिङ सेट र प्रिमियम कपल ह्याम्पर्सका साथ आशिष दिनुहोस्।',
    bannerImage: 'https://picsum.photos/seed/wedding-cat/1200/600',
    icon: 'Sparkles'
  },
  {
    id: 'valentine',
    nameEn: "Valentine's Gifts",
    nameNp: 'प्रणय दिवस उपहार',
    descriptionEn: 'Express your deepest emotions with fresh premium roses, adorable plush teddy bears, and artisan chocolates.',
    descriptionNp: 'प्रिमियम ताजा गुलाब, प्यारा टेडी बियर र अर्टिसन चकलेटहरूका साथ आफ्नो गहिरो भावना व्यक्त गर्नुहोस्।',
    bannerImage: 'https://picsum.photos/seed/valentine-cat/1200/600',
    icon: 'Gift'
  },
  {
    id: 'mothers-day',
    nameEn: "Mother's Day Gifts",
    nameNp: 'मातातीर्थ औंसी उपहार',
    descriptionEn: 'Honor the queen of your life with customized wellness gift sets, gold-trimmed mugs, and delicate spa hampers.',
    descriptionNp: 'आफ्नो जीवनकी रानीलाई कस्टमाइज्ड वेलनेस गिफ्ट सेट, गोल्डन-ट्रिम मग र प्रिय स्पा ह्याम्पर्सका साथ सम्मान गर्नुहोस्।',
    bannerImage: 'https://picsum.photos/seed/mothersday-cat/1200/600',
    icon: 'Flower'
  },
  {
    id: 'fathers-day',
    nameEn: "Father's Day Gifts",
    nameNp: 'कुशे औंसी उपहार',
    descriptionEn: 'Show gratitude to your hero with premium personalized walnut pen sets, leather wallets, and grooming kits.',
    descriptionNp: 'आफ्नो हिरोलाई प्रिमियम पर्सनलाइज्ड ओखरको कलम सेट, छालाको वालेट र ग्रुमिंग किटका साथ कृतज्ञता देखाउनुहोस्।',
    bannerImage: 'https://picsum.photos/seed/fathersday-cat/1200/600',
    icon: 'Award'
  },
  {
    id: 'baby-shower',
    nameEn: 'Baby Shower Gifts',
    nameNp: 'बेबी शावर उपहार',
    descriptionEn: 'Welcome the little bundle of joy with organic baby care sets, cute hand-knit booties, and nursery night lamps.',
    descriptionNp: 'अर्गानिक बेबी केयर सेट, प्यारा हातले बुनेका बुटीहरू र नर्सरी नाइट ल्याम्पका साथ नयाँ शिशुको स्वागत गर्नुहोस्।',
    bannerImage: 'https://picsum.photos/seed/babyshower-cat/1200/600',
    icon: 'Baby'
  },
  {
    id: 'graduation',
    nameEn: 'Graduation Gifts',
    nameNp: 'दीक्षान्त उपहार',
    descriptionEn: 'Celebrate academic achievements with customized success diaries, desk organizers, and encouraging frame prints.',
    descriptionNp: 'कस्टमाइज्ड सक्सेस डायरी, डेस्क अर्गनाइजर र उत्साहजनक फ्रेम प्रिन्टहरूको साथ शैक्षिक सफलताको उत्सव मनाउनुहोस्।',
    bannerImage: 'https://picsum.photos/seed/graduation-cat/1200/600',
    icon: 'GraduationCap'
  },
  {
    id: 'festival',
    nameEn: 'Festival Gifts',
    nameNp: 'चाडपर्व उपहार',
    descriptionEn: 'Share blessings during Dashain, Tihar, Teej, and Lhosar with traditional sweet platters, dry fruits, and gold plated diyas.',
    descriptionNp: 'दशैं, तिहार, तीज र ल्होसारको अवसरमा परम्परागत मिठाई, ड्राइ फ्रुट्स र सुनको जलप लगाइएको दियोका साथ खुसी साटासाट गर्नुहोस्।',
    bannerImage: 'https://picsum.photos/seed/festival-cat/1200/600',
    icon: 'Moon'
  },
  {
    id: 'personalized',
    nameEn: 'Personalized Gifts',
    nameNp: 'व्यक्तिगत नाम अंकित उपहार',
    descriptionEn: 'Add a personal touch with custom engraved wooden plaques, custom names, and customized LED night lamps.',
    descriptionNp: 'काठको प्लेक, कस्टमाइज्ड नाम र एलईडी नाइट ल्याम्पहरूमा आफ्नो मनपर्ने नाम वा सन्देश कुँदेर विशेष बनाउनुहोस्।',
    bannerImage: 'https://picsum.photos/seed/personalized-cat/1200/600',
    icon: 'UserCheck'
  },
  {
    id: 'corporate',
    nameEn: 'Corporate Gifts',
    nameNp: 'कर्पोरेट उपहार',
    descriptionEn: 'Strengthen professional bonds with executive desk accessories, premium tea samplers, and sophisticated custom diaries.',
    descriptionNp: 'कार्यकारी डेस्क एसेसरिज, प्रिमियम चिया स्याम्पलर र परिष्कृत कस्टम डायरीहरूको साथ व्यावसायिक सम्बन्ध बलियो बनाउनुहोस्।',
    bannerImage: 'https://picsum.photos/seed/corporate-cat/1200/600',
    icon: 'Briefcase'
  },
  {
    id: 'hampers',
    nameEn: 'Gift Hampers',
    nameNp: 'गिफ्ट ह्याम्पर्स',
    descriptionEn: 'Pre-curated luxury hampers blending snacks, drinks, chocolates, and flowers in beautiful woven rose-gold baskets.',
    descriptionNp: 'सुन्दर बुनेको रोज-गोल्ड बास्केटमा स्न्याक्स, ड्रिंक्स, चकलेट र फूलहरू मिसाएर तयार पारिएको विलासी ह्याम्पर्स।',
    bannerImage: 'https://picsum.photos/seed/hampers-cat/1200/600',
    icon: 'ShoppingBag'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    nameEn: 'Royal Crimson Rose Bouquet',
    nameNp: 'शाही रातो गुलाबको गुच्छा',
    priceNpr: 3200,
    priceUsd: 25,
    rating: 4.9,
    reviewsCount: 48,
    discountPercent: 10,
    image: 'https://picsum.photos/seed/roses-bouquet/600/600',
    images: [
      'https://picsum.photos/seed/roses-bouquet/600/600',
      'https://picsum.photos/seed/roses-detail1/600/600',
      'https://picsum.photos/seed/roses-detail2/600/600'
    ],
    categories: ['birthday', 'anniversary', 'valentine', 'mothers-day'],
    isBestSeller: true,
    isSpecialOffer: false,
    descriptionEn: 'A breathtaking arrangement of 24 fresh, premium red roses wrapped elegantly with gold-trimmed cream paper. Perfectly represents eternal passion and love.',
    descriptionNp: 'सुनको किनारा भएको क्रिम पेपरमा सजाइएको २४ वटा ताजा, प्रिमियम रातो गुलाबको उत्कृष्ट गुच्छा। अनन्त प्रेम र स्नेहको प्रतिनिधित्व गर्न उत्तम।',
    featuresEn: ['24 Fresh long-stemmed red roses', 'Premium cream and gold paper wrap', 'Includes personalized handwritten greeting card', 'Kept fresh with hydration gel packing'],
    featuresNp: ['२४ वटा ताजा लामो डाँठ भएका रातो गुलाब', 'प्रिमियम क्रिम र सुनौलो पेपर र्‍याप', 'व्यक्तिगत हस्तलिखित शुभकामना कार्ड समावेश', 'हाइड्रेशन जेल प्याकिङका साथ ताजा राखिने'],
    specificationsEn: {
      'Flower Type': 'Dutch Red Roses',
      'Stem Count': '24',
      'Dimensions': '60cm Height x 40cm Width',
      'Lifespan': 'Up to 7 days with care'
    },
    specificationsNp: {
      'फूलको प्रकार': 'डच रातो गुलाब',
      'डाँठ संख्या': '२४',
      'आयाम': '६० सेमी उचाई x ४० सेमी चौडाई',
      'आयु': 'हेरचाहको साथ ७ दिनसम्म'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r1', userName: 'Aayusha Shrestha', rating: 5, date: '2026-06-20', comment: 'Absolutely beautiful! The roses were fresh and lasted more than a week. The packaging is pure luxury.', avatar: 'https://picsum.photos/seed/avatar1/100/100' },
      { id: 'r2', userName: 'Rohan Neupane', rating: 4.8, date: '2026-06-18', comment: 'Delivered right on time for our anniversary. My wife loved the elegant gold wrap.', avatar: 'https://picsum.photos/seed/avatar2/100/100' }
    ]
  },
  {
    id: 2,
    nameEn: 'Luxury Chocolate & Teddy Hamper',
    nameNp: 'लक्जरी चकलेट र टेडी ह्याम्पर',
    priceNpr: 4500,
    priceUsd: 35,
    rating: 4.8,
    reviewsCount: 36,
    discountPercent: 15,
    image: 'https://picsum.photos/seed/teddy-hamper/600/600',
    images: [
      'https://picsum.photos/seed/teddy-hamper/600/600',
      'https://picsum.photos/seed/teddy-detail/600/600',
      'https://picsum.photos/seed/choco-detail/600/600'
    ],
    categories: ['birthday', 'valentine', 'baby-shower', 'hampers'],
    isBestSeller: true,
    isSpecialOffer: true,
    offerType: 'seasonal',
    descriptionEn: 'A delightful basket holding an ultra-soft premium plush teddy bear, 12 pieces of artisan Ferrero Rocher, and a custom greeting card nestled in a rose-gold woven holder.',
    descriptionNp: 'अति-नरम प्रिमियम प्लस टेडी बियर, १२ थान आर्टिसन फेरेरो रोचर र रोज-गोल्ड बुनेको होल्डरमा सजाइएको कस्टम ग्रीटिंग कार्ड भएको मनमोहक बास्केट।',
    featuresEn: ['12-inch super-soft premium plush teddy', '12 pieces of premium Ferrero Rocher chocolates', 'Elegant handwoven metal rose-gold basket', 'Satin bow ribbon finishing'],
    featuresNp: ['१२ इन्चको सुपर-सफ्ट प्रिमियम प्लस टेडी', '१२ थान प्रिमियम फेरेरो रोचर चकलेटहरू', 'आकर्षक हातले बुनेको धातुको रोज-गोल्ड बास्केट', 'सैटिन बो रिबन फिनिसिङ'],
    specificationsEn: {
      'Teddy Size': '12 Inches',
      'Chocolates': '12 Pcs Ferrero Rocher',
      'Basket Material': 'Woven Metal Alloy (Rose Gold)',
      'Weight': '1.2 kg'
    },
    specificationsNp: {
      'टेडी साइज': '१२ इन्च',
      'चकलेटहरू': '१२ थान फेरेरो रोचर',
      'बास्केट सामाग्री': 'बुनेको धातु मिश्र (रोज गोल्ड)',
      'तौल': '१.२ केजी'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r3', userName: 'Manish Thapa', rating: 5, date: '2026-05-14', comment: 'Highly recommended for birthday gifts. The teddy is so soft and the packaging is very premium.', avatar: 'https://picsum.photos/seed/avatar3/100/100' }
    ]
  },
  {
    id: 3,
    nameEn: 'Neupane Royal Anniversary Box',
    nameNp: 'न्यौपाने रोयल वार्षिकोत्सव बाकस',
    priceNpr: 8500,
    priceUsd: 65,
    rating: 5.0,
    reviewsCount: 22,
    discountPercent: 12,
    image: 'https://picsum.photos/seed/anniversary-box/600/600',
    images: [
      'https://picsum.photos/seed/anniversary-box/600/600',
      'https://picsum.photos/seed/anniversary-inside/600/600'
    ],
    categories: ['anniversary', 'wedding', 'hampers'],
    isBestSeller: true,
    isSpecialOffer: false,
    descriptionEn: 'Our signature anniversary collection box featuring a pair of custom engraved gold-rimmed ceramic mugs, premium dark chocolate truffles, a gold plated rose, and a message bottle.',
    descriptionNp: 'हाम्रो सिग्नेचर वार्षिकोत्सव बाकस जसमा कस्टमाइज्ड सुनको किनारा भएको सेरामिक मगको जोडी, प्रिमियम डार्क चकलेट ट्रफल्स, सुनको जलप लगाइएको गुलाब र एउटा मेसेज बोटल समावेश छ।',
    featuresEn: ['Two premium gold-rimmed ceramic mugs', 'Gold plated decorative eternal rose', 'Glass message bottle with vintage scroll', 'Handcrafted leather-textured gift box'],
    featuresNp: ['दुईवटा प्रिमियम सुनको किनारा भएको सेरामिक मग', 'सुनको जलप लगाइएको सजावटी गुलाब', 'भिन्टेज स्क्रोल सहितको सिसाको मेसेज बोतल', 'हातले बनाएको छालाको टेक्स्चर भएको उपहार बाकस'],
    specificationsEn: {
      'Box Color': 'Burgundy & Gold',
      'Mug Capacity': '350ml each',
      'Rose Plating': '24K Gold Foil Plating',
      'Box Dimensions': '30cm x 22cm x 12cm'
    },
    specificationsNp: {
      'बाकसको रङ': 'बरगन्डी र सुनौलो',
      'मग क्षमता': '३५० एमएल प्रत्येक',
      'गुलाब प्लेटिङ': '२४के गोल्ड फाइल प्लेटिङ',
      'बाकस आयाम': '३० सेमी x २२ सेमी x १२ सेमी'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r4', userName: 'Pooja Bhandari', rating: 5, date: '2026-07-02', comment: 'The ultimate wedding gift. The engraving on the mugs was precise and very classy.', avatar: 'https://picsum.photos/seed/avatar4/100/100' }
    ]
  },
  {
    id: 4,
    nameEn: 'Gold Trimmed Eternal Rose Lamp',
    nameNp: 'सुनको किनारा भएको अमर गुलाब बत्ती',
    priceNpr: 3800,
    priceUsd: 29,
    rating: 4.7,
    reviewsCount: 54,
    discountPercent: 20,
    image: 'https://picsum.photos/seed/rose-lamp/600/600',
    images: [
      'https://picsum.photos/seed/rose-lamp/600/600',
      'https://picsum.photos/seed/rose-lamp-glow/600/600'
    ],
    categories: ['birthday', 'anniversary', 'valentine', 'personalized'],
    isBestSeller: false,
    isSpecialOffer: true,
    offerType: 'limited',
    descriptionEn: 'An enchanting eternal red rose enclosed in a crystal glass dome surrounded by warm white LED micro-fairy lights, resting on a polished wooden base. Creates a magical romantic atmosphere.',
    descriptionNp: 'न्यानो सेतो एलईडी लाइटहरूले घेरिएको क्रिस्टल ग्लास गुम्बज भित्र सुरक्षित राखिएको अमर रातो गुलाब, जुन पालिस गरिएको काठको आधारमा बस्छ। यसले जादुई रोमान्टिक वातावरण सिर्जना गर्दछ।',
    featuresEn: ['Premium non-withered silk eternal rose', 'Warm white ambient micro LED lights', 'Crystal clear scratch-resistant glass dome', 'USB powered with sleek switch'],
    featuresNp: ['प्रिमियम कहिल्यै नओइलाउने रेशमी अमर गुलाब', 'न्यानो सेतो एम्बियन्ट माइक्रो एलईडी बत्तीहरू', 'क्रिस्टल क्लियर स्क्र्याच-प्रतिरोधी ग्लास डोम', 'स्लिक स्विचको साथ यूएसबी पावर'],
    specificationsEn: {
      'Dome Height': '22 cm',
      'Base Diameter': '11.5 cm',
      'Power Source': '3 AAA Batteries or USB',
      'Material': 'Borosilicate Glass + Pine Wood'
    },
    specificationsNp: {
      'डोम उचाई': '२२ सेमी',
      'आधार व्यास': '११.५ सेमी',
      'पावर स्रोत': '३ एएए ब्याट्री वा यूएसबी',
      'सामाग्री': 'बोरोसिलिकेट ग्लास + पाइन काठ'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r5', userName: 'Sushant KC', rating: 4.5, date: '2026-06-25', comment: 'Gives off a lovely ambient glow. Looks beautiful in the bedroom. Excellent anniversary present.', avatar: 'https://picsum.photos/seed/avatar5/100/100' }
    ]
  },
  {
    id: 5,
    nameEn: 'Engraved Premium Walnut Pen Set',
    nameNp: 'कुँदिएको प्रिमियम ओखरको कलम सेट',
    priceNpr: 2800,
    priceUsd: 22,
    rating: 4.9,
    reviewsCount: 19,
    discountPercent: 5,
    image: 'https://picsum.photos/seed/walnut-pen/600/600',
    images: [
      'https://picsum.photos/seed/walnut-pen/600/600',
      'https://picsum.photos/seed/walnut-case/600/600'
    ],
    categories: ['fathers-day', 'graduation', 'personalized', 'corporate'],
    isBestSeller: true,
    isSpecialOffer: false,
    descriptionEn: 'A luxury executive ballpoint pen crafted from dark walnut wood, stored in a matching personalized wooden box. Custom name engraving makes it the ultimate professional token.',
    descriptionNp: 'डार्क ओखरको काठबाट बनेको लक्जरी बलपोइन्ट कलम, सोही मिल्दो कस्टमाइज्ड काठको बाकसमा राखिएको। कस्टम नाम कुँद्ने सुविधाले यसलाई उत्कृष्ट व्यावसायिक उपहार बनाउँछ।',
    featuresEn: ['Precision crafted solid walnut wood body', 'Refillable premium German black ink', 'Custom laser-engraved name on pen & box', 'Magnetic closure mechanism on box'],
    featuresNp: ['सटीक रूपमा निर्मित बलियो ओखरको काठको बडी', 'पुनः भर्न मिल्ने प्रिमियम जर्मन कालो मसी', 'कलम र बक्समा कस्टम लेजर-कुँदिएको नाम', 'बक्समा चुम्बकीय बन्द हुने संयन्त्र'],
    specificationsEn: {
      'Material': 'Natural Walnut Wood & Brass',
      'Ink Color': 'Black (Refillable)',
      'Pen Weight': '28g',
      'Box Size': '17cm x 5cm x 2.5cm'
    },
    specificationsNp: {
      'सामाग्री': 'प्राकृतिक ओखरको काठ र पित्तल',
      'मसीको रङ': 'कालो (पुनः भर्न मिल्ने)',
      'कलम तौल': '२८ ग्राम',
      'बाकस साइज': '१७ सेमी x ५ सेमी x २.५ सेमी'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r6', userName: 'Dr. Binod Neupane', rating: 5, date: '2026-07-01', comment: 'The laser engraving is absolutely spotless. The pen writes smooth like butter. Perfect corporate gift.', avatar: 'https://picsum.photos/seed/avatar6/100/100' }
    ]
  },
  {
    id: 6,
    nameEn: 'Handcrafted Pop-Up Greeting Cards Pack',
    nameNp: 'हस्तनिर्मित पप-अप ग्रीटिंग कार्ड प्याक',
    priceNpr: 1200,
    priceUsd: 9,
    rating: 4.6,
    reviewsCount: 32,
    discountPercent: 10,
    image: 'https://picsum.photos/seed/popup-cards/600/600',
    images: [
      'https://picsum.photos/seed/popup-cards/600/600',
      'https://picsum.photos/seed/popup-detail/600/600'
    ],
    categories: ['birthday', 'anniversary', 'wedding', 'valentine', 'mothers-day', 'fathers-day'],
    isBestSeller: false,
    isSpecialOffer: true,
    offerType: 'bogo',
    descriptionEn: 'A set of 3 beautiful handcrafted 3D pop-up greeting cards featuring a cherry blossom tree, anniversary hearts, and a birthday cake. Made with high-quality imported art paper.',
    descriptionNp: 'चेरी ब्लोसम रूख, वार्षिकोत्सव हृदय र जन्मदिनको केक चित्रण गरिएको ३ वटा हस्तनिर्मित थ्रीडी पप-अप ग्रीटिंग कार्डहरूको सेट। उच्च गुणस्तरको आयातित आर्ट पेपरबाट बनेको।',
    featuresEn: ['3 Distinct 3D pop-up scenes', 'Premium 300gsm textured art paper', 'Includes luxury gold-foil lined envelopes', 'Plenty of blank space for personal notes'],
    featuresNp: ['३ फरक थ्रीडी पप-अप दृश्यहरू', 'प्रिमियम ३००जिएसएम टेक्स्चर आर्ट पेपर', 'लक्जरी सुनको फाइल लाइन भएका खामहरू समावेश', 'व्यक्तिगत सन्देशको लागि प्रशस्त खाली ठाउँ'],
    specificationsEn: {
      'Card Count': '3 Cards + Envelopes',
      'Themes': 'Birthday, Anniversary, Love',
      'Folded Size': '15cm x 20cm',
      'Paper Weight': '300 gsm'
    },
    specificationsNp: {
      'कार्ड संख्या': '३ कार्ड + खाम',
      'थिमहरू': 'जन्मदिन, वार्षिकोत्सव, प्रेम',
      'फोल्ड गरिएको साइज': '१५ सेमी x २० सेमी',
      'कागजको तौल': '३०० जिएसएम'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r7', userName: 'Anjali Adhikari', rating: 4.8, date: '2026-06-12', comment: 'The detail in the cherry blossom card is stunning. Much better than ordinary shop cards.', avatar: 'https://picsum.photos/seed/avatar7/100/100' }
    ]
  },
  {
    id: 7,
    nameEn: 'Rose Gold Midnight Perfume & Watch Set',
    nameNp: 'रोज गोल्ड मिडनाइट अत्तर र घडी सेट',
    priceNpr: 9500,
    priceUsd: 72,
    rating: 4.9,
    reviewsCount: 42,
    discountPercent: 15,
    image: 'https://picsum.photos/seed/perfume-watch/600/600',
    images: [
      'https://picsum.photos/seed/perfume-watch/600/600',
      'https://picsum.photos/seed/watch-detail/600/600'
    ],
    categories: ['anniversary', 'wedding', 'valentine', 'personalized'],
    isBestSeller: true,
    isSpecialOffer: false,
    descriptionEn: 'An ultra-exclusive luxury gift box featuring a rose-gold quartz ladies watch adorned with subtle crystals, paired with our signature Midnight Jasmine 50ml Eau de Parfum.',
    descriptionNp: 'सूक्ष्म क्रिस्टलले सजिएको रोज-गोल्ड क्वार्ट्ज महिला घडी र हाम्रो सिग्नेचर मिडनाइट ज्यास्मिन ५० एमएल पर्फ्युम समावेश भएको एक अति-विशिष्ट लक्जरी उपहार बक्स।',
    featuresEn: ['Elegantly crafted rose-gold analog watch', '50ml Eau de Parfum with French floral notes', 'Adorned with high-quality Swarovski-style crystals', 'Comes in a luxury velvet cushion box'],
    featuresNp: ['सभ्य रूपमा डिजाइन गरिएको रोज-गोल्ड एनालग घडी', 'फ्रान्सेली फ्लोरल नोटहरूको साथ ५० एमएल पर्फ्युम', 'उच्च गुणस्तरको स्वोरोस्की-शैली क्रिस्टलले सजिएको', 'लक्जरी मखमली कुशन बक्समा आउँछ'],
    specificationsEn: {
      'Watch Movement': 'Japanese Quartz',
      'Watch Water Resistance': '3 ATM (Splash Proof)',
      'Perfume Type': 'Eau de Parfum (EDP)',
      'Fragrance Notes': 'Top: Jasmine, Heart: Rose, Base: Warm Vanilla & Sandalwood'
    },
    specificationsNp: {
      'घडी चाल': 'जापानी क्वार्ट्ज',
      'घडी पानी प्रतिरोध': '३ एटिएम (स्प्लास प्रुफ)',
      'अत्तर प्रकार': 'ओ डे पर्फ्युम (इडीपी)',
      'सुगन्ध नोट': 'शीर्ष: चमेली, हृदय: गुलाब, आधार: न्यानो भेनिला र चन्दन'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r8', userName: 'Kiran KC', rating: 5, date: '2026-07-09', comment: 'Bought this for my fiance. The watch is gorgeous and the perfume has a divine, long-lasting scent.', avatar: 'https://picsum.photos/seed/avatar8/100/100' }
    ]
  },
  {
    id: 8,
    nameEn: 'Warm Glow 3D Moon LED Lamp',
    nameNp: 'वार्म ग्लो थ्रीडी चन्द्रमा एलईडी बत्ती',
    priceNpr: 2400,
    priceUsd: 18,
    rating: 4.5,
    reviewsCount: 75,
    discountPercent: 25,
    image: 'https://picsum.photos/seed/moon-lamp/600/600',
    images: [
      'https://picsum.photos/seed/moon-lamp/600/600',
      'https://picsum.photos/seed/moon-lamp-colors/600/600'
    ],
    categories: ['birthday', 'baby-shower', 'personalized'],
    isBestSeller: false,
    isSpecialOffer: true,
    offerType: 'festival',
    descriptionEn: 'A state-of-the-art 3D printed Moon Lamp constructed using detailed NASA satellite imagery. Emits a warm, adjustable glow across 16 different color profiles via a compact remote.',
    descriptionNp: 'नासाको विस्तृत उपग्रह इमेजरी प्रयोग गरेर बनाइएको आधुनिक थ्रीडी प्रिन्टेड चन्द्रमा बत्ती। कम्प्याक्ट रिमोट मार्फत १६ विभिन्न रंगहरूमा न्यानो, समायोज्य प्रकाश उत्सर्जन गर्दछ।',
    featuresEn: ['Detailed 3D printed realistic moon surface', '16 RGB Colors with adjustable brightness', 'Includes natural wooden geometric stand', 'Rechargeable battery lasts up to 10 hours'],
    featuresNp: ['विस्तृत थ्रीडी प्रिन्टेड वास्तविक चन्द्रमाको सतह', 'समायोज्य चमकको साथ १६ आरजीबी रंगहरू', 'प्राकृतिक काठको ज्यामितीय स्ट्यान्ड समावेश', 'रिचार्जेबल ब्याट्री १० घण्टासम्म चल्ने'],
    specificationsEn: {
      'Diameter': '15 cm',
      'Light Source': 'LED RGB',
      'Battery Capacity': '500 mAh',
      'Material': 'PLA (Eco-Friendly)'
    },
    specificationsNp: {
      'व्यास': '१५ सेमी',
      'प्रकाश स्रोत': 'एलईडी आरजीबी',
      'ब्याट्री क्षमता': '५०० एमएएच',
      'सामाग्री': 'पीएलए (पर्यावरण-मैत्री)'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r9', userName: 'Prashant Dahal', rating: 4.6, date: '2026-06-30', comment: 'Fascinating light! My kids love it as a night lamp. The remote makes it very easy to change colors.', avatar: 'https://picsum.photos/seed/avatar9/100/100' }
    ]
  },
  {
    id: 9,
    nameEn: 'Custom Carved Oak Photo Frame',
    nameNp: 'काठको कस्टम फोटो फ्रेम',
    priceNpr: 1850,
    priceUsd: 14,
    rating: 4.8,
    reviewsCount: 26,
    discountPercent: 10,
    image: 'https://picsum.photos/seed/oak-frame/600/600',
    images: [
      'https://picsum.photos/seed/oak-frame/600/600',
      'https://picsum.photos/seed/oak-frame-back/600/600'
    ],
    categories: ['birthday', 'anniversary', 'wedding', 'mothers-day', 'personalized'],
    isBestSeller: false,
    isSpecialOffer: false,
    descriptionEn: 'Frame your precious memories in our premium handcrafted solid oak photo frame. Customizable with beautiful hand-carved edge names or custom dates.',
    descriptionNp: 'हाम्रो प्रिमियम हस्तनिर्मित बलियो ओक फोटो फ्रेममा आफ्ना बहुमूल्य सम्झनाहरू सजाउनुहोस्। किनाराहरूमा सुन्दर नाम वा मितिहरू कुँद्न मिल्ने।',
    featuresEn: ['Solid seasoned oak wood framing', 'High-definition clarity anti-glare glass front', 'Laser engraving of names or quotes included', 'Wall mounting hooks and table stand pre-installed'],
    featuresNp: ['बलियो ओक काठको फ्रेमिङ', 'हाई-डेफिनिसन एन्टी-ग्लेर ग्लास फ्रन्ट', 'नाम वा उद्धरणहरूको लेजर कुँदाइ समावेश', 'भित्तामा झुण्ड्याउने हुक र टेबल स्ट्यान्ड जडान गरिएको'],
    specificationsEn: {
      'Photo Size Supported': '5 x 7 Inches',
      'Frame Thickness': '2 cm',
      'Material': 'Natural Oak Wood',
      'Orientation': 'Landscape or Portrait'
    },
    specificationsNp: {
      'सपोर्टेड फोटो साइज': '५ x ७ इन्च',
      'फ्रेम मोटाई': '२ सेमी',
      'सामाग्री': 'प्राकृतिक ओक काठ',
      'अभिमुखीकरण': 'तेर्सो वा ठाडो'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r10', userName: 'Samikshya Neupane', rating: 5, date: '2026-06-22', comment: 'Beautiful finish. The engraving of our wedding date was elegant. Highly recommended!', avatar: 'https://picsum.photos/seed/avatar10/100/100' }
    ]
  },
  {
    id: 10,
    nameEn: 'Deluxe Celebration Snack & Dry Fruit Box',
    nameNp: 'डेलक्स ड्राइ फ्रुट्स र स्न्याक बक्स',
    priceNpr: 5200,
    priceUsd: 40,
    rating: 4.9,
    reviewsCount: 61,
    discountPercent: 12,
    image: 'https://picsum.photos/seed/dryfruit-box/600/600',
    images: [
      'https://picsum.photos/seed/dryfruit-box/600/600',
      'https://picsum.photos/seed/dryfruit-inside/600/600'
    ],
    categories: ['wedding', 'festival', 'corporate', 'hampers'],
    isBestSeller: true,
    isSpecialOffer: true,
    offerType: 'festival',
    descriptionEn: 'Celebrate auspicious festivals with our luxurious segmented golden platter box filled with premium cashews, almonds, pistachios, dried figs, and organic Nepalese honey.',
    descriptionNp: 'हाम्रो विलासी सुनौलो प्लेटर बक्सका साथ शुभ चाडपर्वहरू मनाउनुहोस्, जसमा प्रिमियम काजु, बदाम, पिस्ता, सुकेको अन्जिर र अर्गानिक नेपाली मह समावेश छ।',
    featuresEn: ['Premium jumbo-sized imported dry fruits', 'Includes 100% pure organic multi-floral Nepalese honey', 'Re-usable segmented luxury golden laser-cut wooden box', 'Sealed vacuum pack for long freshness'],
    featuresNp: ['प्रिमियम जम्बो साइजको आयातित ड्राइ फ्रुट्स', '१००% शुद्ध अर्गानिक बहु-फ्लोरल नेपाली मह समावेश', 'पुनः प्रयोग गर्न योग्य सुनौलो लेजर-कट काठको बक्स', 'लामो ताजगीको लागि भ्याकुम प्याक सिल गरिएको'],
    specificationsEn: {
      'Total Net Weight': '1.5 kg',
      'Contents': 'Almonds (300g), Cashews (300g), Pistachios (250g), Walnuts (200g), Organic Honey (250g)',
      'Box material': 'MDF Wooden Platter with Gold Foil Coating',
      'Shelf Life': '6 Months'
    },
    specificationsNp: {
      'कुल खुद तौल': '१.५ केजी',
      'सामग्री': 'बदाम (३०० ग्राम), काजु (३०० ग्राम), पिस्ता (२५० ग्राम), ओखर (२०० ग्राम), अर्गानिक मह (२५० ग्राम)',
      'बाकस सामाग्री': 'गोल्ड फाइल कोटिंगको साथ एमडीएफ काठको प्लेटर',
      'भण्डारण अवधि': '६ महिना'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r11', userName: 'Hari Prasad', rating: 4.9, date: '2026-07-05', comment: 'Best Tihar/Dashain hamper. The box looks incredibly regal and expensive. Quality of dry fruits is solid.', avatar: 'https://picsum.photos/seed/avatar11/100/100' }
    ]
  },
  {
    id: 11,
    nameEn: 'Gilded Golden Brass Diya Set',
    nameNp: 'सुनको जलप लगाइएको पित्तलको दियो सेट',
    priceNpr: 1999,
    priceUsd: 15,
    rating: 4.7,
    reviewsCount: 38,
    discountPercent: 15,
    image: 'https://picsum.photos/seed/brass-diya/600/600',
    images: [
      'https://picsum.photos/seed/brass-diya/600/600',
      'https://picsum.photos/seed/brass-diya-glow/600/600'
    ],
    categories: ['wedding', 'festival', 'corporate'],
    isBestSeller: false,
    isSpecialOffer: true,
    offerType: 'festival',
    descriptionEn: 'A magnificent pair of hand-carved pure brass diyas with a highly polished gold protective finish. Elevates any prayer room or festive entrance with royal traditional aesthetics.',
    descriptionNp: 'अत्यधिक पालिस गरिएको सुनौलो फिनिस भएका हातले कोरिएका शुद्ध पित्तलका दियोहरूको एक उत्कृष्ट जोडी। शाही परम्परागत सौन्दर्यताका साथ पूजा कोठा वा चाडपर्वको प्रवेशद्वार सजाउनुहोस्।',
    featuresEn: ['100% Pure heavy-grade solid brass', 'Exquisite traditional floral carvings', 'Spill-resistant oil well design', 'Comes with organic cotton wicks packet'],
    featuresNp: ['१००% शुद्ध भारी-ग्रेड ठोस पित्तल', 'उत्कृष्ट परम्परागत पुष्प नक्काशी', 'तेल नचुहिने विशेष डिजाइन', 'अर्गानिक कपासको बत्तीको प्याकेट समावेश'],
    specificationsEn: {
      'Height': '12 cm each',
      'Weight': '450g per pair',
      'Material': 'High-Grade Brass',
      'Pack Contents': '2 Diyas + 50 Wicks'
    },
    specificationsNp: {
      'उचाई': '१२ सेमी प्रत्येक',
      'तौल': '४५० ग्राम प्रति जोडी',
      'सामाग्री': 'उच्च-ग्रेड पित्तल',
      'प्याक सामग्री': '२ दियो + ५० बत्ती'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r12', userName: 'Sabina Chhetri', rating: 4.8, date: '2026-06-29', comment: 'Excellent weight and quality. They shine beautifully and are very stable. Gifted this during Tihar.', avatar: 'https://picsum.photos/seed/avatar12/100/100' }
    ]
  },
  {
    id: 12,
    nameEn: 'Velvet Ribbon Leather Keepsake Box',
    nameNp: 'मखमली रिबन छालाको ज्वेलरी बक्स',
    priceNpr: 3200,
    priceUsd: 25,
    rating: 4.8,
    reviewsCount: 29,
    discountPercent: 10,
    image: 'https://picsum.photos/seed/keepsake-box/600/600',
    images: [
      'https://picsum.photos/seed/keepsake-box/600/600',
      'https://picsum.photos/seed/keepsake-inside/600/600'
    ],
    categories: ['anniversary', 'wedding', 'mothers-day', 'personalized'],
    isBestSeller: false,
    isSpecialOffer: false,
    descriptionEn: 'Protect and organize valuable jewelry in this beautifully crafted velvet-lined synthetic leather box. Complete with custom gold lock and internal vanity mirror.',
    descriptionNp: 'यो सुन्दर ढङ्गले बनाइएको मखमली भित्री भाग भएको सिन्थेटिक लेदर बक्समा बहुमूल्य गहनाहरू सुरक्षित राख्नुहोस्। कस्टम सुनौलो लक र ऐना सहित।',
    featuresEn: ['Premium saffiano synthetic leather exterior', 'Plush lint-free beige velvet lining interior', 'Secure lock-and-key gold plated clasp', 'Multiple grids, ring rolls, and necklace hooks'],
    featuresNp: ['प्रिमियम सफियानो सिन्थेटिक छाला बाहिरी भाग', 'नरम लिन्ट-फ्री बेज मखमली भित्री भाग', 'सुरक्षित लक-र-कुञ्जी सुनौलो क्ल्यास्प', 'धेरै ग्रिडहरू, औंठी रोलहरू र हार हुकहरू'],
    specificationsEn: {
      'Dimensions': '20cm x 15cm x 10cm',
      'Weight': '600g',
      'Color': 'Blush Pink / Emerald Green',
      'Lock type': 'Key Clasp Lock'
    },
    specificationsNp: {
      'आयाम': '२० सेमी x १५ सेमी x १० सेमी',
      'तौल': '६०० ग्राम',
      'रङ': 'ब्लस पिंक / इमरल्ड ग्रीन',
      'लक प्रकार': 'कि क्ल्यास्प लक'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r13', userName: 'Sunita Neupane', rating: 5, date: '2026-07-03', comment: 'Absolutely brilliant structure. It organizes all my rings and necklaces. The blush pink color is delightful.', avatar: 'https://picsum.photos/seed/avatar13/100/100' }
    ]
  },
  {
    id: 13,
    nameEn: 'Deluxe Lavender Relaxation Spa Hamper',
    nameNp: 'डेलक्स ल्याभेन्डर रिल्याक्सेसन स्पा ह्याम्पर',
    priceNpr: 5600,
    priceUsd: 43,
    rating: 4.9,
    reviewsCount: 24,
    discountPercent: 15,
    image: 'https://picsum.photos/seed/spa-hamper/600/600',
    images: [
      'https://picsum.photos/seed/spa-hamper/600/600',
      'https://picsum.photos/seed/spa-details/600/600'
    ],
    categories: ['birthday', 'mothers-day', 'baby-shower', 'hampers'],
    isBestSeller: true,
    isSpecialOffer: true,
    offerType: 'bundle',
    descriptionEn: 'The ultimate self-care hamper packed with lavender essential bath salts, hand-poured soy scented candle, premium body scrub, luxury loofah, and a fluffy hand towel.',
    descriptionNp: 'ल्याभेन्डर बाथ साल्ट, सोया सुगन्धित मैनबत्ती, प्रिमियम बडी स्क्रब, लक्जरी लुफाह र नरम रुमाल समावेश भएको आत्म-हेरचाहको लागि उत्कृष्ट ह्याम्पर।',
    featuresEn: ['100% Organic French Lavender Bath Salts (250g)', 'Hand-poured 40-hr burn soy wax candle', 'Exfoliating Himalayan pink salt scrub', 'Wrapped with satin ribbon in a cedar wood box'],
    featuresNp: ['१००% अर्गानिक फ्रान्सेली ल्याभेन्डर बाथ साल्ट (२५० ग्राम)', 'हातले खन्याएको ४० घण्टा बल्ने सोया मैनबत्ती', 'हिमालयन पिंक साल्ट स्क्रब', 'देवदार काठको बक्समा सैटिन रिबनले बेरिएको'],
    specificationsEn: {
      'Box Material': 'Aromatic Cedar Wood',
      'Fragrance Profile': 'Lavender, Chamomile & Sweet Vanilla',
      'Total Items': '6 Essential Spa Items',
      'Organic Certified': 'Yes'
    },
    specificationsNp: {
      'बाकस सामाग्री': 'सुगन्धित देवदार काठ',
      'सुगन्ध प्रोफाइल': 'ल्याभेन्डर, क्यामोमाइल र मीठो भेनिला',
      'कुल सामग्रीहरू': '६ आवश्यक स्पा सामग्रीहरू',
      'अर्गानिक प्रमाणित': 'हो'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r14', userName: 'Kriti Sanon', rating: 5, date: '2026-06-15', comment: 'This spa kit is heavenly. The candle smells amazing and the scrub is so refreshing. Best Mother\'s day gift.', avatar: 'https://picsum.photos/seed/avatar14/100/100' }
    ]
  },
  {
    id: 14,
    nameEn: 'Custom Gold Acrylic Name LED Light',
    nameNp: 'नाम अंकित एक्रिलिक एलईडी लाइट',
    priceNpr: 3400,
    priceUsd: 26,
    rating: 4.8,
    reviewsCount: 39,
    discountPercent: 10,
    image: 'https://picsum.photos/seed/acrylic-led/600/600',
    images: [
      'https://picsum.photos/seed/acrylic-led/600/600',
      'https://picsum.photos/seed/acrylic-led-dark/600/600'
    ],
    categories: ['birthday', 'wedding', 'graduation', 'personalized'],
    isBestSeller: true,
    isSpecialOffer: false,
    descriptionEn: 'A sleek custom laser-cut acrylic plate depicting any name or message in stylized gold calligraphy, placed on an LED lighted wood channel base. Emits a cozy warm golden glow.',
    descriptionNp: 'एलईडी लाइटेड काठको स्ट्यान्डमा राखिएको, स्टाइलिस सुनौलो क्यालिग्राफीमा कुनै पनि नाम वा सन्देश कुँदिएको आकर्षक लेजर-कट एक्रिलिक प्लेट।',
    featuresEn: ['Precision laser cutting on heavy-duty acrylic', 'Stylized gold mirror finish lettering', 'Solid beechwood base with warm yellow LEDs', 'Personalized name layout designed by master artists'],
    featuresNp: ['मजबुत एक्रिलिकमा सटीक लेजर काट्ने काम', 'स्टाइलिस सुनौलो ऐना फिनिस अक्षरहरू', 'न्यानो पहेंलो एलइडी सहितको बिचवुड आधार', 'विज्ञ कलाकारहरूद्वारा डिजाइन गरिएको नाम लेआउट'],
    specificationsEn: {
      'Acrylic Thickness': '5 mm',
      'Base Material': 'Natural Beechwood',
      'Light Color': 'Warm Warm-White',
      'Power Source': 'USB (1.5m braided cable with switch)'
    },
    specificationsNp: {
      'एक्रिलिक मोटाई': '५ मिमी',
      'आधार सामाग्री': 'प्राकृतिक बिचवुड',
      'लाइट रङ': 'न्यानो सेतो',
      'पावर स्रोत': 'यूएसबी (१.५ मिटर स्विच सहितको केबल)'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r15', userName: 'Bibek Neupane', rating: 4.8, date: '2026-07-06', comment: 'Exceeded my expectations. The acrylic looks highly premium and the light is soothing.', avatar: 'https://picsum.photos/seed/avatar15/100/100' }
    ]
  },
  {
    id: 15,
    nameEn: 'Organic Baby Welcome Care Basket',
    nameNp: 'अर्गानिक नवशिशु स्वागत केयर बास्केट',
    priceNpr: 4800,
    priceUsd: 36,
    rating: 4.7,
    reviewsCount: 15,
    discountPercent: 15,
    image: 'https://picsum.photos/seed/baby-basket/600/600',
    images: [
      'https://picsum.photos/seed/baby-basket/600/600',
      'https://picsum.photos/seed/baby-shoes/600/600'
    ],
    categories: ['baby-shower', 'hampers'],
    isBestSeller: false,
    isSpecialOffer: true,
    offerType: 'seasonal',
    descriptionEn: 'Celebrate the arrival of the new baby with this thoughtful hamper. Includes organic cotton bodysuit, hand-knit soft woolen booties, wooden baby rattle, and gentle baby lotion.',
    descriptionNp: 'नयाँ शिशुको आगमनको उत्सव मनाउनुहोस्। यसमा अर्गानिक कपासको बडीसूट, हातले बुनेको नरम ऊनी जुत्ता, काठको खेलौना र बेबी लोशन समावेश छ।',
    featuresEn: ['100% GOTS Certified organic cotton bodysuit', 'Hand-knitted ultra-soft hypoallergenic wool booties', 'Eco-friendly polished beechwood rattle', 'Packed in a breathable wicker fabric-lined basket'],
    featuresNp: ['१००% प्रमाणित अर्गानिक कपासको बडीसूट', 'हातले बुनेको नरम ऊनी जुत्ता', 'पर्यावरण-मैत्री काठको खेलौना', 'कपडाको लाइनिङ भएको बुनेको बास्केटमा प्याक गरिएको'],
    specificationsEn: {
      'Age Fit': 'Newborn to 6 Months',
      'Material': 'Organic Cotton, Beechwood, Wool',
      'Basket Dimensions': '28cm x 20cm x 15cm',
      'Hypoallergenic': 'Yes'
    },
    specificationsNp: {
      'उमेर समूह': 'नवशिशु देखि ६ महिना सम्म',
      'सामाग्री': 'अर्गानिक कपास, बिचवुड, ऊन',
      'बाकस आयाम': '२८ सेमी x २० सेमी x १५ सेमी',
      'हाइपोएलर्जेनिक': 'हो'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r16', userName: 'Smriti Sen', rating: 5, date: '2026-06-02', comment: 'Extremely sweet gift. The wooden rattle is so well-sanded and safe. Booties are super cute!', avatar: 'https://picsum.photos/seed/avatar16/100/100' }
    ]
  },
  {
    id: 16,
    nameEn: 'Custom engraved Executive Desk Diary',
    nameNp: 'नाम अंकित कार्यकारी डेस्क डायरी',
    priceNpr: 1500,
    priceUsd: 11,
    rating: 4.6,
    reviewsCount: 28,
    discountPercent: 10,
    image: 'https://picsum.photos/seed/desk-diary/600/600',
    images: [
      'https://picsum.photos/seed/desk-diary/600/600',
      'https://picsum.photos/seed/diary-inside/600/600'
    ],
    categories: ['graduation', 'personalized', 'corporate'],
    isBestSeller: false,
    isSpecialOffer: false,
    descriptionEn: 'A high-end professional diary bound in rich dark brown faux leather. Can be personalized with an engraved golden name plate. Includes internal card slots and ribbon marker.',
    descriptionNp: 'डार्क ब्राउन फक्स छालामा बाँधिएको उत्कृष्ट व्यावसायिक डायरी। सुनौलो नेम प्लेटमा कस्टम नाम कुँद्न मिल्ने। यसमा आन्तरिक कार्ड स्लटहरू समावेश छन्।',
    featuresEn: ['Premium water-resistant faux leather cover', '120gsm fountain-pen friendly ruled ivory pages', 'Engraved brushed-metal gold nameplate included', 'Inbuilt pen loop and elastic band closure'],
    featuresNp: ['प्रिमियम वाटर-प्रतिरोधी फक्स छाला कभर', '१२०जिएसएम मसी नचुहिने आइभोरी पानाहरू', 'कुँदिएको सुनौलो नेमप्लेट समावेश', 'पेन राख्ने ठाउँ र इलास्टिक ब्यान्ड'],
    specificationsEn: {
      'Size': 'A5 (14.8cm x 21cm)',
      'Page Count': '200 Ruled Pages',
      'Cover Material': 'Premium Polyurethane Leather',
      'Binding': 'Thread Sewn Lay-Flat'
    },
    specificationsNp: {
      'साइज': 'ए५ (१४.८ सेमी x २१ सेमी)',
      'पाना संख्या': '२०० धर्के पानाहरू',
      'कभर सामाग्री': 'प्रिमियम पोलियुरेथेन छाला',
      'बाइन्डिङ': 'थ्रेड सियोन ले-फ्ल्याट'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r17', userName: 'Shiva Hari', rating: 4.5, date: '2026-06-14', comment: 'Excellent paper quality. No ink bleed-through even with my heavy fountain pen. Fast delivery.', avatar: 'https://picsum.photos/seed/avatar17/100/100' }
    ]
  },
  {
    id: 17,
    nameEn: 'Deluxe Sweet Dashain Celebration Platter',
    nameNp: 'दसैं विशेष मिठाई र ड्राइ फ्रुट प्लेटर',
    priceNpr: 5800,
    priceUsd: 44,
    rating: 4.9,
    reviewsCount: 78,
    discountPercent: 20,
    image: 'https://picsum.photos/seed/dashain-platter/600/600',
    images: [
      'https://picsum.photos/seed/dashain-platter/600/600',
      'https://picsum.photos/seed/dashain-sweets/600/600'
    ],
    categories: ['festival', 'hampers'],
    isBestSeller: true,
    isSpecialOffer: true,
    offerType: 'festival',
    descriptionEn: 'The perfect festive gift platter combining hand-crafted premium Kaju Katli, Motichoor Laddoos, premium dry fruits, and silver plated pooja accessories.',
    descriptionNp: 'हातले बनाइएको प्रिमियम काजु कतली, मोतिचुर लड्डु, प्रिमियम ड्राइ फ्रुट्स र चाँदीको जलप लगाइएको पूजा सामग्रीहरू समावेश भएको दसैं विशेष प्लेटर।',
    featuresEn: ['Pure ghee handmade premium sweets', 'Includes silver plated copper Kalash & Diya', 'Presented in a solid red velvet hexagonal tray', 'Strictly fresh preparation guaranteed'],
    featuresNp: ['शुद्ध घ्यूबाट बनेका स्वादिष्ट मिठाईहरू', 'चाँदीको जलप लगाइएको तामाको कलश र दियो समावेश', 'रातो मखमली षट्कोणीय ट्रेमा सजाइएको', 'पूर्ण रूपमा ताजा मिठाईको ग्यारेन्टी'],
    specificationsEn: {
      'Sweets Weight': '800g Fresh Assorted Sweets',
      'Dry Fruits': 'Cashews & Almonds (400g total)',
      'Tray Material': 'Velvet Covered Pinewood',
      'Storage': 'Refrigerate immediately, consume within 5 days'
    },
    specificationsNp: {
      'मिठाई तौल': '८०० ग्राम ताजा मिठाई',
      'ड्राइ फ्रुट्स': 'काजु र बदाम (जम्मा ४०० ग्राम)',
      'ट्रे सामाग्री': 'मखमली कभर गरिएको पाइन काठ',
      'भण्डारण': 'तुरुन्तै फ्रिजमा राख्नुहोस्, ५ दिनभित्र उपभोग गर्नुहोस्'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r18', userName: 'Devendra Neupane', rating: 5, date: '2026-07-08', comment: 'Sent this to my parents in Kathmandu. They absolutely loved the fresh taste and premium box layout.', avatar: 'https://picsum.photos/seed/avatar18/100/100' }
    ]
  },
  {
    id: 18,
    nameEn: 'Silver Plated Dining Dessert Set',
    nameNp: 'चाँदीको जलप लगाइएको मिठाई सेट',
    priceNpr: 6500,
    priceUsd: 50,
    rating: 4.8,
    reviewsCount: 20,
    discountPercent: 10,
    image: 'https://picsum.photos/seed/silver-dining/600/600',
    images: [
      'https://picsum.photos/seed/silver-dining/600/600',
      'https://picsum.photos/seed/silver-spoons/600/600'
    ],
    categories: ['wedding', 'festival', 'corporate'],
    isBestSeller: false,
    isSpecialOffer: false,
    descriptionEn: 'Gift a touch of royalty with this premium silver-plated dessert bowl set. Features two meticulously detailed serving bowls with matched royal spoons inside a velvet gift case.',
    descriptionNp: 'यो प्रिमियम चाँदीको जलप लगाइएको मिठाई कचौरा सेटको साथ शाही स्पर्श उपहार दिनुहोस्। मखमली बक्स भित्र दुईवटा विस्तृत कचौरा र चम्चा समावेश।',
    featuresEn: ['Pure silver electroplating over durable copper base', 'Anti-tarnish coating to retain timeless shine', 'Traditional intricate floral carvings on bowls', 'Elegant blue velvet gift carry case'],
    featuresNp: ['मजबुत तामाको आधारमा शुद्ध चाँदीको इलेक्ट्रोप्लेटिङ', 'चमक जोगाइराख्न एन्टी-टार्निस कोटिंग', 'कचौराहरूमा परम्परागत जटिल पुष्प बुट्टाहरू', 'आकर्षक निलो मखमली उपहार बक्स'],
    specificationsEn: {
      'Bowl Diameter': '10 cm each',
      'Spoon Length': '12.5 cm',
      'Material': 'Silver-Plated Premium Copper',
      'Total Weight': '850g'
    },
    specificationsNp: {
      'कचौरा व्यास': '१० सेमी प्रत्येक',
      'चम्चा लम्बाई': '१२.५ सेमी',
      'सामाग्री': 'चाँदीको जलप लगाइएको प्रिमियम तामा',
      'कुल तौल': '८५० ग्राम'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r19', userName: 'Ramesh Rimal', rating: 4.8, date: '2026-05-19', comment: 'An exceptional wedding gift. The design is highly detailed and looks extremely grand.', avatar: 'https://picsum.photos/seed/avatar19/100/100' }
    ]
  },
  {
    id: 19,
    nameEn: 'White Grace Lily & Carnation Vase',
    nameNp: 'सेतो लिली र कार्नेसन फूलको फूलदान',
    priceNpr: 2900,
    priceUsd: 22,
    rating: 4.7,
    reviewsCount: 14,
    discountPercent: 10,
    image: 'https://picsum.photos/seed/lily-vase/600/600',
    images: [
      'https://picsum.photos/seed/lily-vase/600/600',
      'https://picsum.photos/seed/lily-detail/600/600'
    ],
    categories: ['birthday', 'wedding', 'mothers-day'],
    isBestSeller: false,
    isSpecialOffer: false,
    descriptionEn: 'A pristine arrangement of fragrant white Asiatic lilies and pastel pink carnations placed inside a premium crystal-cut glass vase. Represents purity, beauty, and peace.',
    descriptionNp: 'प्रिमियम क्रिस्टल ग्लास फूलदान भित्र सजाइएको सुगन्धित सेतो लिली र गुलाबी कार्नेसन फूलहरूको भव्य गुच्छा। यसले पवित्रता, सौन्दर्य र शान्तिको प्रतिनिधित्व गर्छ।',
    featuresEn: ['6 Fresh large white Asiatic Lilies', '12 Pastel pink carnation stems', 'Heavy crystal-cut glass flower vase included', 'Delivered with organic plant-food sachet'],
    featuresNp: ['६ वटा ताजा ठूला सेतो लिलीहरू', '१२ वटा गुलाबी कार्नेसन फूलहरू', 'क्रिस्टल ग्लास फूलदान समावेश', 'अर्गानिक प्लान्ट-फूड प्याकेट सहित डेलिभरी'],
    specificationsEn: {
      'Vase Material': 'Lead-Free Crystal Glass',
      'Total Height': '50 cm',
      'Flower Life': '5 to 8 days with care',
      'Water requirement': 'Change water daily'
    },
    specificationsNp: {
      'फूलदान सामाग्री': 'सिसा रहित क्रिस्टल ग्लास',
      'कुल उचाई': '५० सेमी',
      'फूलको आयु': 'हेरचाहको साथ ५ देखि ८ दिन',
      'पानीको आवश्यकता': 'हरेक दिन पानी परिवर्तन गर्नुहोस्'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r20', userName: 'Nisha Pyakurel', rating: 4.9, date: '2026-06-11', comment: 'The lilies opened up beautifully after 2 days. The vase itself is heavy and stunning.', avatar: 'https://picsum.photos/seed/avatar20/100/100' }
    ]
  },
  {
    id: 20,
    nameEn: 'Classic Dark Chocolate Truffles Box',
    nameNp: 'क्लासिक डार्क चकलेट ट्रफल्स बक्स',
    priceNpr: 1800,
    priceUsd: 14,
    rating: 4.8,
    reviewsCount: 33,
    discountPercent: 10,
    image: 'https://picsum.photos/seed/truffles/600/600',
    images: [
      'https://picsum.photos/seed/truffles/600/600',
      'https://picsum.photos/seed/truffles-inside/600/600'
    ],
    categories: ['birthday', 'anniversary', 'valentine', 'corporate'],
    isBestSeller: false,
    isSpecialOffer: true,
    offerType: 'bogo',
    descriptionEn: 'Indulge in pure bliss with 16 hand-rolled dark chocolate truffles dusted with Belgian cocoa powder. Perfectly balances sweet and bitter notes for true chocolate connoisseurs.',
    descriptionNp: 'बेल्जियन कोको पाउडरले सजिएको १६ थान हस्तनिर्मित डार्क चकलेट ट्रफल्सको उत्कृष्ट स्वाद। चकलेट प्रेमीहरूका लागि उत्तम।',
    featuresEn: ['16 Hand-rolled premium truffles', '72% Rich Belgian dark cocoa composition', 'Comes in a gold-embossed ribbon gift box', '100% Vegetarian and eggless recipe'],
    featuresNp: ['१६ थान हस्तनिर्मित प्रिमियम ट्रफल्स', '७२% रिच बेल्जियन डार्क कोको', 'सुनौलो रिबन उपहार बाकसमा उपलब्ध', '१००% शाकाहारी रेसिपी'],
    specificationsEn: {
      'Box Capacity': '16 Truffles (240g net)',
      'Cocoa Origin': 'West Africa / Belgium',
      'Eggless': 'Yes',
      'Storage': 'Store in a cool dry place (15-18°C)'
    },
    specificationsNp: {
      'बाकस क्षमता': '१६ ट्रफल्स (२४० ग्राम खुद)',
      'कोको उत्पत्ति': 'पश्चिम अफ्रिका / बेल्जियम',
      'अण्डारहित': 'हो',
      'भण्डारण': 'चिसो र सुख्खा ठाउँमा भण्डारण गर्नुहोस्'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r21', userName: 'Anup Sapkota', rating: 5, date: '2026-07-04', comment: 'Superb quality. It melts in the mouth beautifully. The cocoa dust adds a premium touch.', avatar: 'https://picsum.photos/seed/avatar21/100/100' }
    ]
  },
  {
    id: 21,
    nameEn: 'Gold Plated Couple Ring Set',
    nameNp: 'सुनको जलप लगाइएको कपल औंठी सेट',
    priceNpr: 4500,
    priceUsd: 35,
    rating: 4.9,
    reviewsCount: 27,
    discountPercent: 15,
    image: 'https://picsum.photos/seed/couple-rings/600/600',
    images: [
      'https://picsum.photos/seed/couple-rings/600/600',
      'https://picsum.photos/seed/rings-detail/600/600'
    ],
    categories: ['anniversary', 'wedding', 'valentine', 'personalized'],
    isBestSeller: true,
    isSpecialOffer: false,
    descriptionEn: 'A magnificent set of adjustable couple rings electroplated in 18K yellow gold, featuring matching heart details. Represents two hearts connected as one.',
    descriptionNp: '१८के पहेँलो सुनको जलप लगाइएको समायोज्य कपल औंठीको एक उत्कृष्ट सेट। दुई मुटुलाई एक ठाउँमा जोड्ने प्रतीक।',
    featuresEn: ['Adjustable band size fits all fingers', 'Electroplated with premium 18K Yellow Gold', 'Sturdy sterling silver base alloy', 'Comes in a high-quality red velvet heart box'],
    featuresNp: ['समायोज्य साइज सबै औंलाहरूमा फिट हुने', '१८के पहेँलो सुनको प्रिमियम प्लेटिङ', 'मजबुत स्टर्लिंग सिल्भर बेस मिश्र', 'मखमली रातो मुटु आकारको बक्समा आउँछ'],
    specificationsEn: {
      'Base Metal': '925 Sterling Silver Alloy',
      'Plating Thickness': '2.5 Microns 18K Gold',
      'Stone Type': 'AAA Grade Cubic Zirconia',
      'Adjustable': 'Yes'
    },
    specificationsNp: {
      'मूल धातु': '९२५ स्टर्लिंग सिल्भर मिश्र',
      'प्लेटिङ मोटाई': '२.५ माइक्रोन १८के सुन',
      'ढुङ्गा प्रकार': 'एएए ग्रेड क्युबिक जिरकोनिया',
      'समायोज्य': 'हो'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r22', userName: 'Prabin Bhattarai', rating: 5, date: '2026-06-28', comment: 'Perfect gift for valentine. The fact that they are adjustable saved me the worry about size!', avatar: 'https://picsum.photos/seed/avatar22/100/100' }
    ]
  },
  {
    id: 22,
    nameEn: 'Executive Leather Grooming & Wallet Kit',
    nameNp: 'छालाको वालेट र कोठा सजावट किट',
    priceNpr: 5800,
    priceUsd: 44,
    rating: 4.8,
    reviewsCount: 18,
    discountPercent: 12,
    image: 'https://picsum.photos/seed/grooming-wallet/600/600',
    images: [
      'https://picsum.photos/seed/grooming-wallet/600/600',
      'https://picsum.photos/seed/wallet-detail/600/600'
    ],
    categories: ['fathers-day', 'personalized', 'corporate'],
    isBestSeller: false,
    isSpecialOffer: true,
    offerType: 'bundle',
    descriptionEn: 'A classic luxury gift box for men containing a custom engraved bi-fold dark brown leather wallet, matching leather keychain, and premium grooming perfume spray.',
    descriptionNp: 'पुरुषहरूका लागि एक उत्कृष्ट उपहार बक्स जसमा कस्टमाइज्ड डार्क ब्राउन छालाको वालेट, छालाको कि-चेन र प्रिमियम पर्फ्युम स्प्रे समावेश छ।',
    featuresEn: ['100% Genuine grain cow leather wallet', 'Laser engraved name engraving on wallet inside', 'Includes a matching handwoven leather keychain', 'Sophisticated charcoal-black gift box packing'],
    featuresNp: ['१००% वास्तविक गाईको छालाको वालेट', 'वालेट भित्र लेजर कुँदिएको नाम', 'मिल्दो हातले बुनेको छालाको कि-चेन समावेश', 'परिष्कृत चारकोल-कालो उपहार बक्स प्याकिङ'],
    specificationsEn: {
      'Wallet Material': 'Genuine Leather',
      'Keychain material': 'Leather & Alloy Steel',
      'Wallet Card Slots': '6 Card Slots, 2 cash compartments',
      'Box Size': '22cm x 18cm x 5cm'
    },
    specificationsNp: {
      'वालेट सामाग्री': 'वास्तविक छाला',
      'कि-चेन सामाग्री': 'छाला र स्टील',
      'वालेट कार्ड स्लट': '६ कार्ड स्लट, २ नगद खण्डहरू',
      'बाकस साइज': '२२ सेमी x १८ सेमी x ५ सेमी'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r23', userName: 'Saroj Neupane', rating: 5, date: '2026-06-19', comment: 'Father loved it! Excellent quality leather, very premium smell in the cologne. Worth every rupee.', avatar: 'https://picsum.photos/seed/avatar23/100/100' }
    ]
  },
  {
    id: 23,
    nameEn: 'Cuddly Fluffy Jumbo Teddy Bear (3 Feet)',
    nameNp: 'प्यारो जम्बो टेडी बियर (३ फिट)',
    priceNpr: 3999,
    priceUsd: 30,
    rating: 4.7,
    reviewsCount: 89,
    discountPercent: 15,
    image: 'https://picsum.photos/seed/teddy-large/600/600',
    images: [
      'https://picsum.photos/seed/teddy-large/600/600',
      'https://picsum.photos/seed/teddy-hug/600/600'
    ],
    categories: ['birthday', 'valentine', 'baby-shower'],
    isBestSeller: true,
    isSpecialOffer: false,
    descriptionEn: 'Give the hug of a lifetime with this giant 3-foot super-fluffy cream colored teddy bear holding a velvet heart. Made with child-safe non-toxic materials.',
    descriptionNp: 'यो विशाल ३ फिटको सुपर-फ्लफी क्रिम रङको टेडी बियरको साथ आफ्नो प्रियजनलाई खुसी दिनुहोस्। बाल-सुरक्षित गैर-विषाक्त सामग्रीबाट बनेको।',
    featuresEn: ['Giant 3-foot cuddly construction', 'Anti-allergy high-elasticity PP cotton filling', 'Embroidery eye details for extreme safety', 'Holds a soft red plush heart'],
    featuresNp: ['विशाल ३ फिटको प्यारो टेडी', 'एन्टी-एलर्जी उच्च-इलास्टिसिटी पीपी कटन फिलिंग', 'चरम सुरक्षाको लागि कढाई गरिएको आँखा', 'नरम रातो प्लस मुटु समातेको'],
    specificationsEn: {
      'Height': '90 cm (3 Feet)',
      'Color': 'Creamy White',
      'Filling Material': 'Premium PP Cotton',
      'Washable': 'Hand wash safe'
    },
    specificationsNp: {
      'उचाई': '९० सेमी (३ फिट)',
      'रङ': 'क्रिम सेतो',
      'भर्ने सामाग्री': 'प्रिमियम पीपी कटन',
      'धुने योग्य': 'हातले धुने योग्य'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r24', userName: 'Barsha Lekhi', rating: 4.7, date: '2026-07-02', comment: 'So huge and fluffy! Absolutely loved it. Perfect surprise birthday present for my little sister.', avatar: 'https://picsum.photos/seed/avatar24/100/100' }
    ]
  },
  {
    id: 24,
    nameEn: 'Personalized Golden Edge Magic Mug',
    nameNp: 'जादुई रङ परिवर्तन हुने तातो मग',
    priceNpr: 1450,
    priceUsd: 11,
    rating: 4.5,
    reviewsCount: 46,
    discountPercent: 10,
    image: 'https://picsum.photos/seed/magic-mug/600/600',
    images: [
      'https://picsum.photos/seed/magic-mug/600/600',
      'https://picsum.photos/seed/magic-mug-hot/600/600'
    ],
    categories: ['birthday', 'personalized', 'corporate'],
    isBestSeller: false,
    isSpecialOffer: true,
    offerType: 'seasonal',
    descriptionEn: 'A magical heat-sensitive ceramic mug that reveals your custom printed high-definition photo when filled with hot coffee or tea. Features a luxury gold plated handle.',
    descriptionNp: 'तातो कफी वा चिया हाल्दा आफ्नो फोटो देखाउने जादुई तातो-संवेदनशील सेरामिक मग। यसमा विलासी सुनौलो ह्यान्डल जडान गरिएको छ।',
    featuresEn: ['Heat-sensitive ceramic color-changing tech', 'Luxury electroplated gold leaf C-handle', 'High-definition long lasting photo sublimation', 'Comes in a premium thermocol safe gift box'],
    featuresNp: ['तातो-संवेदनशील सेरामिक रंग परिवर्तन प्रविधि', 'सुनौलो रंगको सी-ह्यान्डल', 'हाई-डेफिनिसन लामो समय चल्ने फोटो प्रिन्ट', 'प्रिमियम थर्मल सुरक्षित उपहार बक्समा आउँछ'],
    specificationsEn: {
      'Volume': '325 ml',
      'Material': 'High-Grade Color-Changing Ceramic',
      'Microwave Safe': 'No (Recommended for hand wash only)',
      'Photo Resolution Required': '1000px or higher for best print'
    },
    specificationsNp: {
      'आयतन': '३२५ एमएल',
      'सामाग्री': 'उच्च-ग्रेड रंग परिवर्तन हुने सेरामिक',
      'माइक्रोवेभ सुरक्षित': 'होइन (हातले धुन सिफारिस गरिएको)',
      'फोटो रिजोल्युसन': 'उत्कृष्ट प्रिन्टको लागि १००० पिक्सेल वा सोभन्दा बढी'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r25', userName: 'Yubraj Thapa', rating: 4.6, date: '2026-06-27', comment: 'The magic photo transition is so smooth. The gold handle looks very rich. Loved it.', avatar: 'https://picsum.photos/seed/avatar25/100/100' }
    ]
  },
  {
    id: 25,
    nameEn: 'Gilded Marble Flower Vase',
    nameNp: 'गिल्डेड मार्बल फूलदान',
    priceNpr: 3500,
    priceUsd: 27,
    rating: 4.8,
    reviewsCount: 17,
    discountPercent: 15,
    image: 'https://picsum.photos/seed/marble-vase/600/600',
    images: [
      'https://picsum.photos/seed/marble-vase/600/600',
      'https://picsum.photos/seed/marble-vase-table/600/600'
    ],
    categories: ['wedding', 'mothers-day', 'festival', 'corporate'],
    isBestSeller: false,
    isSpecialOffer: false,
    descriptionEn: 'Add classic elegance to any space with our pure white Carrara-texture ceramic vase adorned with hand-painted gold veins. Truly a premium modern accent piece.',
    descriptionNp: 'हातले कोरिएका सुनौलो रेखाहरूले सजिएको शुद्ध सेतो सेरामिक फूलदानका साथ कुनै पनि ठाउँमा शास्त्रीय भव्यता थप्नुहोस्। एक आधुनिक सजावटी टुक्रा।',
    featuresEn: ['Carrara marble textured heavy ceramic', 'Hand-painted 12K liquid gold detailing', 'Water-proof glazed interior holds water safely', 'Anti-scratch foam protectors on bottom base'],
    featuresNp: ['मार्बल टेक्स्चर भएको सेरामिक', 'हातले रंगाएको १२के सुनौलो विवरणहरू', 'वाटर-प्रुफ भित्री भागले पानी सुरक्षित राख्छ', 'तलको भागमा स्क्र्याच-प्रतिरोधी फोम'],
    specificationsEn: {
      'Height': '25 cm',
      'Width': '12 cm',
      'Material': 'High-Fired Premium Ceramic',
      'Weight': '1.1 kg'
    },
    specificationsNp: {
      'उचाई': '२५ सेमी',
      'चौडाई': '१२ सेमी',
      'सामाग्री': 'उच्च-फायर्ड प्रिमियम सेरामिक',
      'तौल': '१.१ केजी'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r26', userName: 'Sita Sapkota', rating: 5, date: '2026-06-05', comment: 'Looks beautiful with some white lilies on my dining table. Very sturdy and looks like actual marble!', avatar: 'https://picsum.photos/seed/avatar26/100/100' }
    ]
  },
  {
    id: 26,
    nameEn: 'Luxury Orchid & Sweet Wine Hamper',
    nameNp: 'लक्जरी अर्किड र वाइन ह्याम्पर',
    priceNpr: 12500,
    priceUsd: 95,
    rating: 4.9,
    reviewsCount: 30,
    discountPercent: 10,
    image: 'https://picsum.photos/seed/wine-hamper/600/600',
    images: [
      'https://picsum.photos/seed/wine-hamper/600/600',
      'https://picsum.photos/seed/wine-detail/600/600',
      'https://picsum.photos/seed/orchid-detail/600/600'
    ],
    categories: ['anniversary', 'wedding', 'hampers'],
    isBestSeller: true,
    isSpecialOffer: true,
    offerType: 'seasonal',
    descriptionEn: 'The pinnacle of luxury gifting. Features a pot of rare premium white orchids, a bottle of imported Cabernet Sauvignon sweet wine, a crystal wine glass set, and organic cheese logs.',
    descriptionNp: 'लक्जरी उपहारको शिखर। यसमा दुर्लभ सेतो अर्किडको गमला, आयातित क्याबरनेट सोभिनन वाइन, क्रिस्टल वाइन ग्लास सेट र अर्गानिक चीजहरू समावेश छन्।',
    featuresEn: ['Rare live white Orchid flower plant', '750ml Imported premium Cabernet Sauvignon Wine', 'Two hand-crafted luxury crystal wine glasses', 'Nestled in a gorgeous leather trunk box'],
    featuresNp: ['दुर्लभ लाइभ सेतो अर्किड फूलको बोट', '७५० एमएल आयातित प्रिमियम वाइन', 'हातले बनाएको दुईवटा लक्जरी क्रिस्टल वाइन ग्लास', 'उत्कृष्ट छालाको ट्रंक बक्स भित्र सजाइएको'],
    specificationsEn: {
      'Wine Volume': '750 ml (12.5% Alcohol)',
      'Orchid Care': 'Indirect light, water twice weekly',
      'Box Style': 'Luxury Faux-Leather Trunk Box with metal gold buckles',
      'Total Weight': '4.5 kg'
    },
    specificationsNp: {
      'वाइन आयतन': '७५० एमएल (१२.५% अल्कोहल)',
      'अर्किड हेरचाह': 'अप्रत्यक्ष प्रकाश, हप्तामा दुई पटक पानी',
      'बाकस शैली': 'सुनौलो धातुको बकल भएको लक्जरी फक्स-छालाको ट्रंक बक्स',
      'कुल तौल': '४.५ केजी'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r27', userName: 'Bijay Adhikari', rating: 5, date: '2026-07-01', comment: 'An absolute showstopper. Gifted this to my boss for his 25th wedding anniversary. He was blown away!', avatar: 'https://picsum.photos/seed/avatar27/100/100' }
    ]
  },
  {
    id: 27,
    nameEn: 'Silver Filigree Peacock Brooch',
    nameNp: 'सिल्भर फिलिग्री मयूर ब्रोच',
    priceNpr: 3200,
    priceUsd: 25,
    rating: 4.8,
    reviewsCount: 13,
    discountPercent: 12,
    image: 'https://picsum.photos/seed/brooch/600/600',
    images: [
      'https://picsum.photos/seed/brooch/600/600',
      'https://picsum.photos/seed/brooch-detail/600/600'
    ],
    categories: ['mothers-day', 'fathers-day', 'personalized'],
    isBestSeller: false,
    isSpecialOffer: false,
    descriptionEn: 'A masterpiece of traditional Nepalese silver artistry. This solid 925 sterling silver brooch depicts a proud peacock hand-drawn with intricate silver filigree wires.',
    descriptionNp: 'परम्परागत नेपाली चाँदी कलाको उत्कृष्ट नमूना। ९२५ स्टर्लिंग चाँदीको यो ब्रोचले जटिल सिल्भर फिलिग्री तारहरूका साथ मयूरको रूप चित्रण गर्दछ।',
    featuresEn: ['100% Solid 925 Sterling Silver guarantee', 'Authentic handcrafted filigree work from Lalitpur artisans', 'Anti-tarnish silver preservation coat', 'Comes with a certificate of precious metal purity'],
    featuresNp: ['१००% ठोस ९२५ स्टर्लिंग चाँदीको ग्यारेन्टी', 'ललितपुरका कालिगढहरूद्वारा हस्तनिर्मित वास्तविक फिलिग्री काम', 'चाँदीको चमक जोगाउने विशेष कोटिंग', 'बहुमूल्य धातु शुद्धताको प्रमाणपत्र समावेश'],
    specificationsEn: {
      'Metal Weight': '14.5 grams',
      'Dimensions': '5.5cm x 4cm',
      'Purity': '92.5% Sterling Silver',
      'Clasp Type': 'Secure rotary pin lock'
    },
    specificationsNp: {
      'धातु तौल': '१४.५ ग्राम',
      'आयाम': '५.५ सेमी x ४ सेमी',
      'शुद्धता': '९२.५% स्टर्लिंग चाँदी',
      'क्ल्यास्प प्रकार': 'सुरक्षित रोटरी पिन लक'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r28', userName: 'Geeta Neupane', rating: 5, date: '2026-05-10', comment: 'Extremely detailed work. It looks so elegant on both sarees and suits. Splendid local craftsmanship.', avatar: 'https://picsum.photos/seed/avatar28/100/100' }
    ]
  },
  {
    id: 28,
    nameEn: 'Warm Comfort Winter Hamper',
    nameNp: 'न्यानो जाडो विशेष उपहार ह्याम्पर',
    priceNpr: 6800,
    priceUsd: 52,
    rating: 4.7,
    reviewsCount: 22,
    discountPercent: 15,
    image: 'https://picsum.photos/seed/winter-hamper/600/600',
    images: [
      'https://picsum.photos/seed/winter-hamper/600/600',
      'https://picsum.photos/seed/scarf-detail/600/600'
    ],
    categories: ['mothers-day', 'fathers-day', 'festival', 'hampers'],
    isBestSeller: false,
    isSpecialOffer: true,
    offerType: 'seasonal',
    descriptionEn: 'Keep your loved ones warm during cold winters with this cozy bundle. Features a pure Himalayan pashmina shawl, a vacuum thermal bottle, organic ginger-honey tea, and premium walnuts.',
    descriptionNp: 'हाम्रो न्यानो उपहार ह्याम्परका साथ आफ्नो प्रियजनलाई न्यानो माया दिनुहोस्। यसमा हिमालयन पस्मिना सल, भ्याकुम थर्मल बोतल, अदुवा-मह चिया र ओखर समावेश छ।',
    featuresEn: ['100% Pure luxury wool Himalayan Pashmina shawl', '500ml Smart LED temperature thermal flask', 'Organic Nepalese Ginger & Honey black tea tins', 'Presented in a beautiful handwoven bamboo basket'],
    featuresNp: ['१००% शुद्ध ऊनी हिमालयन पस्मिना सल', '५०० एमएल स्मार्ट एलईडी तापक्रम सूचक थर्मल फ्लास्क', 'अर्गानिक नेपाली अदुवा र मह भएको कालो चिया', 'हातले बुनेको बाँसको बास्केटमा सजाइएको'],
    specificationsEn: {
      'Shawl Dimensions': '200cm x 70cm (Unisex)',
      'Flask Material': '316 Surgical Grade Stainless Steel',
      'Tea Quantity': '50g loose leaves',
      'Bamboo Basket': 'Eco-Friendly, bio-degradable'
    },
    specificationsNp: {
      'सल आयाम': '२०० सेमी x ७० सेमी (युनिसेक्स)',
      'फ्लास्क सामाग्री': '३१६ सर्जिकल ग्रेड स्टेनलेस स्टील',
      'चिया मात्रा': '५० ग्राम पातहरू',
      'बाँसको बास्केट': 'पर्यावरण-मैत्री, जैविक रूपमा नष्ट हुने'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r29', userName: 'Niranjan Dev', rating: 4.8, date: '2026-07-03', comment: 'Perfect winter gift for grandpa. Shawl is exceptionally warm and the temperature indicator bottle is very handy.', avatar: 'https://picsum.photos/seed/avatar29/100/100' }
    ]
  },
  {
    id: 29,
    nameEn: 'Creative Personalized Photo LED Cushion',
    nameNp: 'एलईडी कस्टम फोटो कुशन',
    priceNpr: 1750,
    priceUsd: 13,
    rating: 4.6,
    reviewsCount: 52,
    discountPercent: 10,
    image: 'https://picsum.photos/seed/photo-cushion/600/600',
    images: [
      'https://picsum.photos/seed/photo-cushion/600/600',
      'https://picsum.photos/seed/cushion-glow/600/600'
    ],
    categories: ['birthday', 'valentine', 'personalized'],
    isBestSeller: false,
    isSpecialOffer: true,
    offerType: 'limited',
    descriptionEn: 'A fluffy custom-printed square cushion with soft magic fur that illuminates with internal yellow fairy LED lights upon a simple push. Remind them of your cozy moments.',
    descriptionNp: 'थिच्दा भित्रको जादुई पहेंलो एलइडी बत्ती बल्ने र आफ्नो रोजाईको फोटो प्रिन्ट गर्न मिल्ने आकर्षक र नरम कुशन।',
    featuresEn: ['Ultra-soft high quality faux fur material', 'Inbuilt high-efficiency warm micro-LED lights', 'Concealed security zipper prevents child contact with battery', 'High fidelity fade-proof ink sublimation'],
    featuresNp: ['अति-नरम उच्च गुणस्तरको फक्स फर सामाग्री', 'भित्र जडान गरिएको न्यानो माइक्रो-एलईडी लाइटहरू', 'सुरक्षित लुकेको चेन जसले ब्याट्री सुरक्षित राख्छ', 'लामो समय चल्ने रङ नउड्ने फोटो प्रिन्ट'],
    specificationsEn: {
      'Size': '40cm x 40cm',
      'Power Source': '2 AA Batteries (included)',
      'Fur Color': 'Bright Pink / Snow White',
      'Removable Cover': 'Yes'
    },
    specificationsNp: {
      'साइज': '४० सेमी x ४० सेमी',
      'पावर स्रोत': '२ एए ब्याट्री (समावेश)',
      'फर रङ': 'चम्किलो गुलाबी / हिउँ जस्तो सेतो',
      'कभर निकाल्न मिल्ने': 'हो'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r30', userName: 'Asmita Karki', rating: 4.5, date: '2026-06-18', comment: 'My best friend loved her birthday photo cushion. The lights look magical in a dark room.', avatar: 'https://picsum.photos/seed/avatar30/100/100' }
    ]
  },
  {
    id: 30,
    nameEn: 'Pure Silver Plated Ganesh Diya',
    nameNp: 'चाँदीको गणेश दियो',
    priceNpr: 2800,
    priceUsd: 21,
    rating: 4.8,
    reviewsCount: 41,
    discountPercent: 10,
    image: 'https://picsum.photos/seed/ganesh-diya/600/600',
    images: [
      'https://picsum.photos/seed/ganesh-diya/600/600',
      'https://picsum.photos/seed/ganesh-diya-glow/600/600'
    ],
    categories: ['wedding', 'festival', 'corporate'],
    isBestSeller: true,
    isSpecialOffer: false,
    descriptionEn: 'A magnificent handcrafted deep-draw pure brass diya coated in brilliant silver plating, featuring Lord Ganesh sitting gracefully inside the flame protective leaf. Inspires success and wisdom.',
    descriptionNp: 'हातले कोरिएको पित्तलको दियो जसमा चाँदीको जलप लगाइएको छ, दियोको पृष्ठभूमिमा भगवान गणेशको आकर्षक मूर्ति कोरिएको छ। यसले सफलता र बुद्धिको प्रेरणा दिन्छ।',
    featuresEn: ['Lustrous pure silver protective plating', 'Heavy weight robust stable base', 'Beautiful gift presentation box packaging', 'Highly detailed metal engraving lines'],
    featuresNp: ['चम्किलो शुद्ध चाँदीको रक्षात्मक प्लेटिङ', 'मजबुत र स्थिर वजनदार आधार', 'सुन्दर उपहार बक्स प्याकिङ', 'अत्यधिक विस्तृत धातु नक्काशी रेखाहरू'],
    specificationsEn: {
      'Height': '14 cm',
      'Weight': '350g',
      'Material': 'Silver-Plated Solid Brass',
      'Finish': 'Mirror Polished Silver'
    },
    specificationsNp: {
      'उचाई': '१४ सेमी',
      'तौल': '३५० ग्राम',
      'सामाग्री': 'चाँदीको जलप लगाइएको ठोस पित्तल',
      'फिनिस': 'मिरर पोलिस सिल्भर'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r31', userName: 'Keshav Bhatta', rating: 4.9, date: '2026-07-06', comment: 'An absolute masterpiece of craft. It looks very pure and auspicious. Ideal for griha pravesh gifts.', avatar: 'https://picsum.photos/seed/avatar31/100/100' }
    ]
  },
  {
    id: 31,
    nameEn: 'Premium Matcha Tea Ceremony Set',
    nameNp: 'प्रिमियम माचा चिया समारोह सेट',
    priceNpr: 4500,
    priceUsd: 35,
    rating: 4.7,
    reviewsCount: 16,
    discountPercent: 15,
    image: 'https://picsum.photos/seed/matcha-set/600/600',
    images: [
      'https://picsum.photos/seed/matcha-set/600/600',
      'https://picsum.photos/seed/matcha-whisk/600/600'
    ],
    categories: ['birthday', 'personalized', 'corporate'],
    isBestSeller: false,
    isSpecialOffer: true,
    offerType: 'bundle',
    descriptionEn: 'The perfect corporate gift of premium health. Contains an authentic ceramic matcha bowl, hand-cut bamboo whisk, bamboo scoop, ceramic whisk holder, and 30g of Japanese ceremonial matcha tea.',
    descriptionNp: 'स्वास्थ्य र सौन्दर्यको लागि उत्कृष्ट उपहार। यसमा सेरामिक माचा कचौरा, बाँसको व्हिस्क, बाँसको चम्चा, सेरामिक होल्डर र जापानी अर्गानिक माचा चिया समावेश छ।',
    featuresEn: ['100% Hand-cut 100-tine golden bamboo whisk', 'Uji Kyoto imported organic Ceremonial Matcha (30g)', 'Glazed heavy black ceramic matcha chawan', 'Keeps body energetic and mind calm'],
    featuresNp: ['१००% हातले काटेको बाँसको व्हिस्क', 'जापानबाट आयातित अर्गानिक माचा चिया (३० ग्राम)', 'कालो टल्किने सेरामिक माचा कचौरा', 'शरीरलाई उर्जावान र दिमागलाई शान्त राख्ने चिया'],
    specificationsEn: {
      'Matcha Origin': 'Uji, Kyoto, Japan',
      'Whisk tines': '100 tines (Golden Bamboo)',
      'Bowl Capacity': '450 ml',
      'Packaging': 'Elegant custom green cylinder gift wrap'
    },
    specificationsNp: {
      'चिया उत्पत्ति': 'उजी, क्योटो, जापान',
      'बाँसको व्हिस्क': '१०० काँडा (सुनौलो बाँस)',
      'कचौरा क्षमता': '४५० एमएल',
      'प्याकिङ': 'आकर्षक हरियो बेलनाकार उपहार र्‍याप'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r32', userName: 'Rita Thapa', rating: 4.7, date: '2026-06-25', comment: 'The quality of the whisk is superb. The ceremonial matcha is authentic vibrant green and delicious. Excellent executive bundle.', avatar: 'https://picsum.photos/seed/avatar32/100/100' }
    ]
  },
  {
    id: 32,
    nameEn: 'Handmade Golden Filigree Wall Mandala',
    nameNp: 'हस्तनिर्मित सुनौलो मण्डला फ्रेम',
    priceNpr: 7500,
    priceUsd: 57,
    rating: 5.0,
    reviewsCount: 11,
    discountPercent: 10,
    image: 'https://picsum.photos/seed/wall-mandala/600/600',
    images: [
      'https://picsum.photos/seed/wall-mandala/600/600',
      'https://picsum.photos/seed/mandala-detail/600/600'
    ],
    categories: ['wedding', 'festival', 'corporate'],
    isBestSeller: true,
    isSpecialOffer: false,
    descriptionEn: 'A magnificent geometric wall art framing a detailed sacred Mandala crafted in heavy-gauge metal wire plated with genuine gold foil, protected under double thick clear float glass.',
    descriptionNp: 'डबल ग्लास भित्र सुरक्षित राखिएको, वास्तविक सुनौलो फाइल र धातुको तारले बनाएको परम्परागत र पवित्र ज्यामितीय मण्डला वाल आर्ट।',
    featuresEn: ['Hand-welded detailed geometry wireframe structure', 'Brilliant authentic 24K gold foil plating overlay', 'Double pane dust-proof clear floating glass', 'Comes in a shock-proof wooden crate packing'],
    featuresNp: ['हातले वेल्ड गरिएको विस्तृत ज्यामितीय धातु संरचना', 'उत्कृष्ट २४के सुनको जलप कोटिंग', 'धुलो नछिर्ने डबल क्लियर फ्लोटिंग ग्लास', 'काठको विशेष बलियो बाकसमा डेलिभरी'],
    specificationsEn: {
      'Diameter': '45 cm Diameter',
      'Frame Depth': '4.5 cm depth',
      'Plating': '24K Gold Foil Plating',
      'Frame Material': 'Anti-termite black synthetic frame'
    },
    specificationsNp: {
      'व्यास': '४५ सेमी व्यास',
      'फ्रेम गहिराई': '४.५ सेमी गहिराई',
      'प्लेटिङ': '२४के गोल्ड फाइल प्लेटिङ',
      'फ्रेम सामाग्री': 'कीरा नलाग्ने कालो सिन्थेटिक फ्रेम'
    },
    availability: 'in-stock',
    reviews: [
      { id: 'r33', userName: 'Bipin Lamsal', rating: 5, date: '2026-07-07', comment: 'Speechless! It hangs right above my couch and glistens beautifully when the light hits. Unmatched royal aesthetic.', avatar: 'https://picsum.photos/seed/avatar33/100/100' }
    ]
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Sushma Neupane',
    roleEn: 'Verified Buyer, Lalitpur',
    roleNp: 'प्रमाणित ग्राहक, ललितपुर',
    commentEn: 'Neupane Gift Collection has completely solved my gifting worries. The customer service, packaging, and attention to detail in their personalized lamps are outstanding!',
    commentNp: 'न्यौपाने गिफ्ट कलेक्सनले मेरो उपहार दिने सबै चिन्ताहरू समाधान गरेको छ। उहाँहरूको ग्राहक सेवा, आकर्षक प्याकेजिङ र कस्टमाइज्ड बत्तीहरूमा ध्यान दिने तरिका उत्कृष्ट छ!',
    avatar: 'https://picsum.photos/seed/test1/100/100',
    rating: 5
  },
  {
    id: 2,
    name: 'Anish Bhattarai',
    roleEn: 'Software Engineer, Kathmandu',
    roleNp: 'सफ्टवेयर इन्जिनियर, काठमाडौँ',
    commentEn: 'I ordered the Cabernet Sauvignon Wine & Orchid Hamper for my parents anniversary. The delivery was extremely prompt and the packaging looked like a million dollars. Absolutely recommended!',
    commentNp: 'मैले बुबा-आमाको वार्षिकोत्सवको लागि अर्किड र वाइन ह्याम्पर अर्डर गरेको थिएँ। डेलिभरी अत्यन्तै छिटो भयो र प्याकेजिङ असाध्यै प्रिमियम थियो। धेरै धेरै धन्यवाद!',
    avatar: 'https://picsum.photos/seed/test2/100/100',
    rating: 5
  },
  {
    id: 3,
    name: 'Pratima Rimal',
    roleEn: 'HR Director, Corporate Gifts Partner',
    roleNp: 'एचआर निर्देशक, कर्पोरेट उपहार साझेदार',
    commentEn: 'We ordered 200 customized engraved walnut pen sets for our company anniversary. Neupane Gift Collection executed it beautifully. Every single piece was perfectly crafted, delivered ahead of schedule.',
    commentNp: 'हामीले हाम्रो कम्पनीको वार्षिकोत्सवको लागि २०० वटा कस्टमाइज्ड ओखरको कलम सेटहरू अर्डर गरेका थियौं। हरेक कलमको फिनिसिङ उत्कृष्ट थियो र समय अगावै डेलिभर गरियो।',
    avatar: 'https://picsum.photos/seed/test3/100/100',
    rating: 5
  }
];

export const FAQS = [
  {
    id: 'faq1',
    questionEn: 'Do you deliver gifts all over Nepal?',
    questionNp: 'के तपाईं नेपालभरि उपहार डेलिभरी गर्नुहुन्छ?',
    answerEn: 'Yes, we offer premium door-to-door delivery inside Kathmandu valley within 24 hours. For deliveries outside Kathmandu, we ship to major cities (Pokhara, Biratnagar, Chitwan, Butwal, etc.) via express courier within 2-3 business days.',
    answerNp: 'हो, हामी काठमाडौं उपत्यकाभित्र २४ घण्टाभित्र ढोकामै प्रिमियम डेलिभरी सेवा प्रदान गर्दछौं। उपत्यका बाहिरका लागि हामी २-३ कार्यदिन भित्र नेपालका प्रमुख सहरहरू (पोखरा, विराटनगर, चितवन, बुटवल आदि) मा एक्सप्रेस कुरियर मार्फत डेलिभरी गर्छौं।'
  },
  {
    id: 'faq2',
    questionEn: 'How can I customize a gift with a custom name or message?',
    questionNp: 'म कसरी उपहारमा आफ्नो नाम वा सन्देश कुँदाउन सक्छु?',
    answerEn: 'Simply browse our "Personalized Gifts" section, select a product (e.g., wallet, lamp, pen, frame), and you can enter the custom name or upload a high-resolution photo on the product detail page, or message us directly via the floating WhatsApp button with your order number!',
    answerNp: 'तपाईं हाम्रो "व्यक्तिगत नाम अंकित उपहार" खण्डमा जान सक्नुहुन्छ, मनपर्ने सामान छनौट गरेपछि कस्टमाइजेसन फिल्डमा नाम र सन्देश लेख्न सक्नुहुन्छ, वा हाम्रो ह्वाट्सएप बटन थिचेर सिधै हामीलाई आफ्नो विवरण पठाउन सक्नुहुन्छ।'
  },
  {
    id: 'faq3',
    questionEn: 'Are the sweets fresh and safe to eat?',
    questionNp: 'के तपाईंको मिठाईहरू ताजा र खानका लागि सुरक्षित छन्?',
    answerEn: 'Absolutely! All our festive sweets and gourmet platters are handcrafted under highly hygienic conditions using 100% pure organic ghee and natural ingredients. They are prepared on the day of delivery and vacuum-sealed to preserve premium freshness.',
    answerNp: 'पूर्ण रूपमा! हाम्रा सबै उत्सव विशेष मिठाईहरू शतप्रतिशत शुद्ध अर्गानिक घ्यू र प्राकृतिक सामग्रीहरू प्रयोग गरेर अत्यन्तै सफा वातावरणमा बनाइन्छन्। मिठाईहरू डेलिभरी हुने दिनमै ताजा तयार गरिन्छ र भ्याकुम-सिल गरिन्छ।'
  },
  {
    id: 'faq4',
    questionEn: 'What is your return or exchange policy?',
    questionNp: 'सामान फिर्ता वा साटफेर गर्ने व्यवस्था के छ?',
    answerEn: 'Since personalized gifts and fresh flower bouquets are custom-crafted, they are not eligible for returns unless they arrive damaged or defective. For other non-personalized items, we accept exchange requests in original packaging within 3 days of delivery.',
    answerNp: 'व्यक्तिगत नाम अंकित उपहार र ताजा फूलहरू कस्टमाइज्ड हुने भएकाले फिर्ता हुँदैनन् (सामान बिग्रिएर आएको अवस्था बाहेक)। अन्य सामान्य सामानहरूको हकमा डेलिभरी भएको ३ दिनभित्र सक्कली प्याकिङमा साटफेर गर्न सकिन्छ।'
  }
];
