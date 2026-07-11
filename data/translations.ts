export interface TranslationDict {
  appName: string;
  tagline: string;
  searchPlaceholder: string;
  searchBtn: string;
  cart: string;
  wishlist: string;
  emptyCart: string;
  emptyWishlist: string;
  checkoutBtn: string;
  subtotal: string;
  addedToCart: string;
  addedToWishlist: string;
  removedFromWishlist: string;
  currencySymbol: string;
  currencyName: string;
  
  // Navigation
  navHome: string;
  navShop: string;
  navCategories: string;
  navBestSellers: string;
  navOffers: string;
  navAbout: string;
  navContact: string;
  
  // Home Page
  heroTitle: string;
  heroSubtitle: string;
  heroCta: string;
  categoriesTitle: string;
  categoriesSubtitle: string;
  bestSellersTitle: string;
  bestSellersSubtitle: string;
  viewAll: string;
  specialOffersTitle: string;
  specialOffersSubtitle: string;
  whyChooseUsTitle: string;
  whyChooseUsSubtitle: string;
  testimonialsTitle: string;
  testimonialsSubtitle: string;
  faqTitle: string;
  faqSubtitle: string;
  newsletterTitle: string;
  newsletterSubtitle: string;
  newsletterPlaceholder: string;
  subscribeBtn: string;
  galleryTitle: string;
  gallerySubtitle: string;

  // Shop Page
  filterCategory: string;
  filterPrice: string;
  filterOccasion: string;
  filterSort: string;
  allCategories: string;
  sortPriceAsc: string;
  sortPriceDesc: string;
  sortRating: string;
  sortPopular: string;
  priceRange: string;
  resetFilters: string;
  resultsFound: string;
  pageOf: string;
  ratingLabel: string;
  inStock: string;
  outOfStock: string;
  addToCart: string;
  quickView: string;

  // Product Details Page
  features: string;
  specifications: string;
  quantity: string;
  reviews: string;
  relatedProducts: string;
  writeReview: string;
  noReviewsYet: string;
  detailsTitle: string;

  // Special Offers
  countdownDays: string;
  countdownHours: string;
  countdownMins: string;
  countdownSecs: string;
  limitedDeal: string;
  bogoDeal: string;
  festivalDiscount: string;
  bundleDeal: string;
  seasonalOffer: string;
  expiresIn: string;

  // About Page
  ourStory: string;
  ourMission: string;
  ourVision: string;
  coreValues: string;
  teamTitle: string;
  statsTitle: string;
  statHappyCustomers: string;
  statDeliveries: string;
  statPersonalizedGifts: string;
  statCorporatePartners: string;

  // Contact Page
  getInTouch: string;
  storeAddress: string;
  storeAddressVal: string;
  phone: string;
  email: string;
  businessHours: string;
  hoursVal: string;
  contactFormName: string;
  contactFormEmail: string;
  contactFormPhone: string;
  contactFormSubject: string;
  contactFormMsg: string;
  contactFormSubmit: string;
  formSuccessMsg: string;
  mapsPlaceholder: string;

  // Footer
  quickLinks: string;
  categoriesList: string;
  newsletterSubSuccess: string;
}

export const TRANSLATIONS: Record<'en' | 'np', TranslationDict> = {
  en: {
    appName: 'Neupane Gift Collection',
    tagline: 'Artisanal Gifts & Premium Custom Hampers',
    searchPlaceholder: 'Search beautiful gifts, flowers, hampers...',
    searchBtn: 'Search',
    cart: 'Shopping Cart',
    wishlist: 'My Wishlist',
    emptyCart: 'Your cart is empty. Explore our collection to add premium gifts!',
    emptyWishlist: 'Your wishlist is empty. Save your favorite products here!',
    checkoutBtn: 'Proceed to Checkout',
    subtotal: 'Subtotal',
    addedToCart: 'Successfully added to cart!',
    addedToWishlist: 'Saved to wishlist!',
    removedFromWishlist: 'Removed from wishlist!',
    currencySymbol: 'Rs.',
    currencyName: 'NPR',

    navHome: 'Home',
    navShop: 'Shop',
    navCategories: 'Categories',
    navBestSellers: 'Best Sellers',
    navOffers: 'Special Offers',
    navAbout: 'About Us',
    navContact: 'Contact Us',

    heroTitle: 'Gifts That Weave Beautiful Stories',
    heroSubtitle: 'Step into a world of ultimate luxury, bespoke rose-gold gift sets, gorgeous flower bouquets, and personalized treasures hand-engraved with love.',
    heroCta: 'Explore Collection',
    categoriesTitle: 'Curated Occasion Categories',
    categoriesSubtitle: 'Discover custom designed templates matching every golden moment of celebration.',
    bestSellersTitle: 'Our Best-Selling Treasures',
    bestSellersSubtitle: 'The most popular choices adored by our luxury lovers and corporate partners alike.',
    viewAll: 'View All Products',
    specialOffersTitle: 'Limited Special Offers',
    specialOffersSubtitle: 'Pamper your favorite people with our elite seasonal discounts and gift bundles.',
    whyChooseUsTitle: 'Why Gift With Neupane',
    whyChooseUsSubtitle: 'Redefining the art of high-end commercial gifting with exquisite detail.',
    testimonialsTitle: 'Loved by Thousands',
    testimonialsSubtitle: 'Read real stories from customers who celebrated their moments with us.',
    faqTitle: 'Frequently Asked Questions',
    faqSubtitle: 'Everything you need to know about our premium gifting services.',
    newsletterTitle: 'Join the VIP Collection',
    newsletterSubtitle: 'Subscribe to get early notifications for festival discounts, seasonal hampers, and premium custom guides.',
    newsletterPlaceholder: 'Enter your email address...',
    subscribeBtn: 'Join Elite Club',
    galleryTitle: 'Aesthetic Showcase',
    gallerySubtitle: 'Peek into the visual craftsmanship of our pre-curated sets and premium wrapping.',

    filterCategory: 'Category',
    filterPrice: 'Max Price',
    filterOccasion: 'Occasion Filter',
    filterSort: 'Sort By',
    allCategories: 'All Categories',
    sortPriceAsc: 'Price: Low to High',
    sortPriceDesc: 'Price: High to Low',
    sortRating: 'Top Rated',
    sortPopular: 'Most Popular',
    priceRange: 'Price Range',
    resetFilters: 'Reset Filters',
    resultsFound: 'products found',
    pageOf: 'of',
    ratingLabel: 'Rating',
    inStock: 'In Stock',
    outOfStock: 'Out of Stock',
    addToCart: 'Add to Cart',
    quickView: 'Quick View',

    features: 'Premium Features',
    specifications: 'Product Specifications',
    quantity: 'Quantity',
    reviews: 'Customer Reviews',
    relatedProducts: 'You May Also Love',
    writeReview: 'Write a Review',
    noReviewsYet: 'No reviews yet. Be the first to review this treasure!',
    detailsTitle: 'Gift Details',

    countdownDays: 'Days',
    countdownHours: 'Hours',
    countdownMins: 'Mins',
    countdownSecs: 'Secs',
    limitedDeal: 'Limited Time Offer',
    bogoDeal: 'Buy 1 Get 1 Free',
    festivalDiscount: 'Festival Special Discount',
    bundleDeal: 'Custom Gift Bundle Deal',
    seasonalOffer: 'Exclusive Seasonal Deal',
    expiresIn: 'Offer Expires In:',

    ourStory: 'Our Journey',
    ourMission: 'Our Mission',
    ourVision: 'Our Vision',
    coreValues: 'Our Core Values',
    teamTitle: 'The Artisans Behind the Box',
    statsTitle: 'Gifting in Numbers',
    statHappyCustomers: 'Happy Customers Served',
    statDeliveries: 'On-Time Deliveries Completed',
    statPersonalizedGifts: 'Bespoke Gifts Engraved',
    statCorporatePartners: 'Active Corporate Partners',

    getInTouch: 'Get In Touch',
    storeAddress: 'Showroom Location',
    storeAddressVal: 'Neupane Mansion, Ward 3, Lalitpur, Nepal (Opposite Golden Temple Road)',
    phone: 'Direct Helpline',
    email: 'VIP Concierge Email',
    businessHours: 'Business Hours',
    hoursVal: 'Sunday - Friday: 9:00 AM - 8:00 PM (Saturday Closed)',
    contactFormName: 'Your Name',
    contactFormEmail: 'Your Email',
    contactFormPhone: 'Phone Number',
    contactFormSubject: 'Subject / Occasion',
    contactFormMsg: 'Detail your gifting requirements...',
    contactFormSubmit: 'Send Inquiry',
    formSuccessMsg: 'Thank you! Our gifting specialist will contact you shortly.',
    mapsPlaceholder: 'Interactive Lalitpur Showroom Google Map Location',

    quickLinks: 'Quick Navigation',
    categoriesList: 'Occasion Hampers',
    newsletterSubSuccess: 'Congratulations! You have joined our VIP list.'
  },
  np: {
    appName: 'न्यौपाने गिफ्ट कलेक्सन',
    tagline: 'हस्तनिर्मित उपहार र प्रिमियम कस्टमाइज्ड ह्याम्पर्स',
    searchPlaceholder: 'उपहार, फूलहरू, र ह्याम्पर्स खोज्नुहोस्...',
    searchBtn: 'खोज्नुहोस्',
    cart: 'शपिंग कार्ट',
    wishlist: 'मेरो इच्छासूची',
    emptyCart: 'तपाईंको कार्ट खाली छ। प्रिमियम उपहारहरू थप्न हाम्रो संग्रह अवलोकन गर्नुहोस्!',
    emptyWishlist: 'तपाईंको इच्छासूची खाली छ। मनपर्ने सामानहरू यहाँ सुरक्षित गर्नुहोस्!',
    checkoutBtn: 'चेकआउट गर्न अगाडि बढ्नुहोस्',
    subtotal: 'जम्मा रकम',
    addedToCart: 'सफलतापूर्वक कार्टमा थपियो!',
    addedToWishlist: 'इच्छासूचीमा सुरक्षित गरियो!',
    removedFromWishlist: 'इच्छासूचीबाट हटाइयो!',
    currencySymbol: 'रू.',
    currencyName: 'नेपाली रुपैयाँ',

    navHome: 'गृहपृष्ठ',
    navShop: 'पसल',
    navCategories: 'विधाहरू',
    navBestSellers: 'उत्कृष्ट बिक्री',
    navOffers: 'विशेष अफर',
    navAbout: 'हाम्रो बारेमा',
    navContact: 'सम्पर्क गर्नुहोस्',

    heroTitle: 'सुन्दर कथा बुन्ने अनुपम उपहारहरू',
    heroSubtitle: 'विलासी डिजाइन, विशेष रोज-गोल्ड उपहार सेटहरू, ताजा फूलका गुच्छाहरू र मायाले कुँदिएका व्यक्तिगत उपहारहरूको संसारमा प्रवेश गर्नुहोस्।',
    heroCta: 'संग्रह अवलोकन गर्नुहोस्',
    categoriesTitle: 'अवसर अनुसारका विधाहरू',
    categoriesSubtitle: 'उत्सवको हरेक सुनौलो क्षणलाई मिल्ने हाम्रा कस्टमाइज्ड डिजाइनहरू पत्ता लगाउनुहोस्।',
    bestSellersTitle: 'हाम्रा सबैभन्दा लोकप्रिय उपहारहरू',
    bestSellersSubtitle: 'हाम्रा आदरणीय ग्राहकहरू र कर्पोरेट साझेदारहरूले अत्यधिक रुचाउनुभएका सामानहरू।',
    viewAll: 'सबै उत्पादनहरू हेर्नुहोस्',
    specialOffersTitle: 'सिमित अवधिको विशेष अफरहरू',
    specialOffersSubtitle: 'हाम्रा विशेष मौसमी छुट र कस्टमाइज्ड गिफ्ट बन्डलहरूका साथ आफ्ना प्रियजनहरूलाई खुसी पार्नुहोस्।',
    whyChooseUsTitle: 'किन न्यौपाने गिफ्ट रोज्ने?',
    whyChooseUsSubtitle: 'कलात्मक र स्तरीय उपहारहरूको उत्कृष्ट गन्तव्य।',
    testimonialsTitle: 'हजारौँको माया र विश्वास',
    testimonialsSubtitle: 'हाम्रा उपहारहरूसँग आफ्नो खुशी साटासाट गर्नुभएका ग्राहकहरूको अनुभव।',
    faqTitle: 'बारम्बार सोधिने प्रश्नहरू',
    faqSubtitle: 'हाम्रो प्रिमियम डेलिभरी र गिफ्टिङ सेवाहरूको बारेमा जान्नुहोस्।',
    newsletterTitle: 'हाम्रो भीआईपी क्लबमा जोडिनुहोस्',
    newsletterSubtitle: 'चाडपर्वका छुटहरू, मौसमी ह्याम्पर्स र कस्टमाइज्ड गाइडहरूको अफर पाउन दर्ता गर्नुहोस्।',
    newsletterPlaceholder: 'तपाईंको इमेल ठेगाना लेख्नुहोस्...',
    subscribeBtn: 'भीआईपी क्लबमा जोडिनुहोस्',
    galleryTitle: 'कलात्मक ग्यालरी',
    gallerySubtitle: 'हाम्रा पूर्व-क्युरेट गरिएका सेटहरू र प्रिमियम प्याकेजिङको सुन्दर झलक।',

    filterCategory: 'विधा',
    filterPrice: 'अधिकतम मूल्य',
    filterOccasion: 'अवसर फिल्टर',
    filterSort: 'क्रमबद्ध गर्नुहोस्',
    allCategories: 'सबै विधाहरू',
    sortPriceAsc: 'मूल्य: कम देखि बढी',
    sortPriceDesc: 'मूल्य: बढी देखि कम',
    sortRating: 'उत्कृष्ट रेटिङ',
    sortPopular: 'अत्यधिक लोकप्रिय',
    priceRange: 'मूल्य दायरा',
    resetFilters: 'फिल्टरहरू रिसेट गर्नुहोस्',
    resultsFound: 'वटा सामानहरू फेला परे',
    pageOf: 'को',
    ratingLabel: 'रेटिङ',
    inStock: 'उपलब्ध छ',
    outOfStock: 'स्टकमा छैन',
    addToCart: 'कार्टमा थप्नुहोस्',
    quickView: 'सरसरी हेर्नुहोस्',

    features: 'मुख्य विशेषताहरू',
    specifications: 'विस्तृत विवरण',
    quantity: 'परिमाण',
    reviews: 'ग्राहकको समीक्षा',
    relatedProducts: 'तपाईंलाई यो पनि मन पर्न सक्छ',
    writeReview: 'समीक्षा लेख्नुहोस्',
    noReviewsYet: 'अहिलेसम्म कुनै समीक्षा छैन। यस उत्कृष्ट उपहारको पहिलो समीक्षक बन्नुहोस्!',
    detailsTitle: 'उपहारको विवरण',

    countdownDays: 'दिन',
    countdownHours: 'घण्टा',
    countdownMins: 'मिनेट',
    countdownSecs: 'सेकेन्ड',
    limitedDeal: 'सिमित अवधिको अफर',
    bogoDeal: 'एउटा किन्दा एउटा सित्तैमा (BOGO)',
    festivalDiscount: 'चाडपर्व विशेष भारी छुट',
    bundleDeal: 'कस्टम गिफ्ट बन्डल अफर',
    seasonalOffer: 'विशेष मौसमी अफर',
    expiresIn: 'अफर समाप्त हुन बाँकी समय:',

    ourStory: 'हाम्रो यात्रा',
    ourMission: 'हाम्रो उद्देश्य',
    ourVision: 'हाम्रो परिकल्पना',
    coreValues: 'हाम्रा मुख्य मान्यताहरू',
    teamTitle: 'उपहार पछाडिका कलाकर्मीहरू',
    statsTitle: 'हाम्रो यात्रा तथ्याङ्कमा',
    statHappyCustomers: 'सन्तुष्ट ग्राहकहरू',
    statDeliveries: 'सफलतापूर्वक समयमै डेलिभरी',
    statPersonalizedGifts: 'कस्टमाइज्ड उपहारहरू',
    statCorporatePartners: 'सक्रिय कर्पोरेट साझेदारहरू',

    getInTouch: 'हामीसँग जोडिनुहोस्',
    storeAddress: 'शोरूमको ठेगाना',
    storeAddressVal: 'न्यौपाने म्यानसन, वडा नं ३, ललितपुर, नेपाल (गोल्डेन टेम्पल सडकको विपरित)',
    phone: 'हेल्पलाइन नम्बर',
    email: 'भीआईपी इमेल',
    businessHours: 'कार्यालय समय',
    hoursVal: 'आइतबार - शुक्रबार: बिहान ९:०० देखि बेलुका ८:०० सम्म (शनिबार बन्द)',
    contactFormName: 'तपाईंको नाम',
    contactFormEmail: 'तपाईंको इमेल',
    contactFormPhone: 'फोन नम्बर',
    contactFormSubject: 'विषय / अवसर',
    contactFormMsg: 'तपाईंको उपहारको आवश्यकता विस्तृत रूपमा लेख्नुहोस्...',
    contactFormSubmit: 'सन्देश पठाउनुहोस्',
    formSuccessMsg: 'धन्यवाद! हाम्रो उपहार विशेषज्ञले तपाईंलाई चाँडै सम्पर्क गर्नुहुनेछ।',
    mapsPlaceholder: 'ललितपुर शोरूम गुगल म्याप स्थान',

    quickLinks: 'क्विक नेभिगेसन',
    categoriesList: 'अवसर विशेष ह्याम्पर्स',
    newsletterSubSuccess: 'बधाई छ! तपाईं हाम्रो भीआईपी सूचीमा सामेल हुनुभयो।'
  }
};
