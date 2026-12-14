export type Language = 'en' | 'km' | 'zh';

export interface Translations {
  // Brand & Nav
  brandSubtitle: string;
  deliverTo: string;
  searchPlaceholder: string;
  bag: string;
  history: string;
  soundOn: string;
  soundOff: string;
  language: string;
  langEnglish: string;
  langKhmer: string;
  langMandarin: string;
  tracking: string;

  // Hero & Banners
  heroTitle1: string;
  heroTitle2: string;
  heroSubtitle: string;
  telemetryMichelin: string;
  telemetryGps: string;
  telemetryEco: string;
  telemetryLiveSim: string;
  spotlightBadge: string;
  spotlightTitle: string;
  spotlightSubtitle: string;
  openAngkorMenu: string;
  addDish: string;
  customize: string;
  prepTime: string;

  // Filters & Categories
  allCuisines: string;
  cambodian: string;
  japanese: string;
  italian: string;
  american: string;
  korean: string;
  vietnamese: string;
  thai: string;
  mexican: string;
  indian: string;
  healthyPoke: string;

  // Sorting
  sortBy: string;
  sortRecommended: string;
  sortRating: string;
  sortFastest: string;
  sortPrice: string;

  // Dietary
  dietary: string;
  chefSpecial: string;
  vegetarian: string;
  vegan: string;
  glutenFree: string;
  halal: string;
  spicy: string;

  // Restaurant cards
  reviews: string;
  mins: string;
  freeDelivery: string;
  minOrder: string;
  deliveryFee: string;
  hygieneGrade: string;
  viewMenu: string;
  openHours: string;

  // Showcase
  chefShowcaseTitle: string;
  chefShowcaseSubtitle: string;
  featuredDishes: string;
  allRestaurants: string;
  matchingRestaurants: string;
  noRestaurantsFound: string;
  clearFilters: string;
  customFoodCrafter: string;
  addNewFoodItem: string;

  // Cart & Checkout
  yourBag: string;
  bagEmpty: string;
  bagEmptyDesc: string;
  exploreMenu: string;
  subtotal: string;
  deliveryCharge: string;
  driverTip: string;
  courierTip: string;
  platformFee: string;
  promoDiscount: string;
  promoCode: string;
  promoPlaceholder: string;
  apply: string;
  applied: string;
  total: string;
  checkout: string;
  securePayment: string;
  placeOrder: string;
  paymentMethod: string;
  cashOnDelivery: string;
  creditCard: string;
  abaPayKhmer: string;
  deliveryAddress: string;
  deliveryNotes: string;
  deliveryNotesPlaceholder: string;

  // Tracking
  orderStatusPlaced: string;
  orderStatusConfirmed: string;
  orderStatusCooking: string;
  orderStatusPickedUp: string;
  orderStatusDelivering: string;
  orderStatusArrived: string;
  orderStatusDelivered: string;
  orderStatusCancelled: string;
  callCourier: string;
  chatCourier: string;
  eta: string;
  estimatedArrival: string;
  simulationControls: string;
  speedUp: string;
  pause: string;
  resume: string;
  manualControl: string;
  cancelOrder: string;

  // Order History & Rating
  pastOrders: string;
  noPastOrders: string;
  reorder: string;
  viewReceipt: string;
  rateOrder: string;
  ratingSubmitted: string;
  orderDate: string;
  orderTotal: string;

  // Customizer Modal
  addToBag: string;
  updateBag: string;
  specialInstructions: string;
  specialInstructionsPlaceholder: string;
  required: string;
  optional: string;
  quantity: string;
  calories: string;
  portionSize: string;
  portionStandard: string;
  portionLarge: string;
  portionSupreme: string;
  spiceLevel: string;
  spiceMild: string;
  spiceMedium: string;
  spiceHot: string;
  sugarLevel: string;
  sugarZero: string;
  sugarFifty: string;
  sugarHundred: string;
  cameraAngle: string;
  photoFilter: string;

  // Cooking Short Video Reel
  watchCookingVideo: string;
  cookingReelTitle: string;
  chefPrepSteps: string;
  chefSecret: string;
  tapToPlaySound: string;
  soundOnCooking: string;
  soundOffCooking: string;
  stepPrep: string;
  stepCook: string;
  stepPlate: string;

  // Checkout modal fields
  dropoffOptions: string;
  leaveAtDoor: string;
  meetAtCurb: string;
  buildingLobby: string;
  cardNumber: string;
  expires: string;
  cvv: string;
  nameOnCard: string;
  saveCardForFuture: string;
  orderSummary: string;
  estDelivery: string;
  processingPayment: string;
  confirmAndPay: string;

  // Address picker
  addressPickerTitle: string;
  savedAddresses: string;
  customAddressPlaceholder: string;
  saveAndDeliverHere: string;

  // Driver communication
  chatWithDriver: string;
  callDriver: string;

  // New Features
  favorites: string;
  groupOrder: string;
  rewards: string;
  aiAssistant: string;
  asapDelivery: string;
  scheduledDelivery: string;
  khqrPayment: string;
  taxVat: string;
  reorderSuccess: string;
  downloadReceipt: string;

  // Extended Full Localization Additions
  orderAgain: string;
  quickReorder: string;
  becauseYouLiked: string;
  curatedPairings: string;
  liveGpsTelemetry: string;
  chefChoice: string;
  royalAmokBadge: string;
  heritageKorkoBadge: string;
  recentSearches: string;
  clear: string;
  popularDishesTitle: string;
  filterMenuDishes: string;
  allDishes: string;
  frequentlyBoughtTogether: string;
  chefPaired: string;
  deliveryDropoffPinpoint: string;
  changeAddress: string;
  courierPhone: string;
  phoneError: string;
  deliveryTiming: string;
  scheduleForLater: string;
  cardPayment: string;
  applePay: string;
  googlePay: string;
  securingPayment: string;
  rateExperience: string;
  foodRatingQuestion: string;
  thankYouFeedback: string;
  reviewFeedbackDesc: string;
  tagSuperFast: string;
  tagPipingHot: string;
  tagPoliteCourier: string;
  tagEcoPackaging: string;
  tagAccurateOrder: string;
  tagDeliciousTaste: string;
  taxInvoiceTitle: string;
  officialReceiptSubtitle: string;
  orderId: string;
  dateTime: string;
  authTxId: string;
  orderedItems: string;
  printReceipt: string;
  numberMaskedEncrypted: string;
  callDuration: string;
  endCall: string;
  shareableGroupLink: string;
  linkCopied: string;
  groupShareDesc: string;
  aiGreeting: string;
  aiPlaceholder: string;
  aiPromptSpecialties: string;
  aiPromptUnder35: string;
  aiPromptSpicy: string;
  aiPromptVegetarian: string;
  loyaltyVip: string;
  redeem: string;
  rewardApplied: string;
  detectGps: string;
  detectingGps: string;
  savedFavorites: string;
  noFavoritesYet: string;
  removeIngredients: string;
  selectToOmit: string;
  visualFinishing: string;
  microHerbs: string;
  whiteTruffleOil: string;
  filterNatural: string;
  filterVivid: string;
  filterWarm: string;
  anglePlated: string;
  angleOverhead: string;
  angleMacro: string;
  angleDetail: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    // Brand & Nav
    brandSubtitle: 'Live GPS Delivery',
    deliverTo: 'Deliver to',
    searchPlaceholder: 'Search Royal Fish Amok, Samlor Korko, Khmer Lok Lak, ramen, pizza...',
    bag: 'Bag',
    history: 'Order History',
    soundOn: 'Mute Sound Effects',
    soundOff: 'Enable Sound Effects',
    language: 'Language',
    langEnglish: 'English (EN)',
    langKhmer: 'ភាសាខ្មែរ (KM)',
    langMandarin: '中文 (Mandarin)',
    tracking: 'Tracking',

    // Hero & Banners
    heroTitle1: 'Hyperlocal Gourmet Cuisine',
    heroTitle2: 'Live Sub-Meter GPS Delivery',
    heroSubtitle: 'Explore authentic Cambodian Royal Steamed Fish Amok (អាម៉ុក), Ancestral Samlor Korko (សម្លកកូរ), Siem Reap Beef Lok Lak, craft tonkotsu ramen, and artisan pizza. Watch your courier journey from the kitchen pan to your door in real time.',
    telemetryMichelin: 'Michelin Selected',
    telemetryGps: 'Real-Time Vector GPS',
    telemetryEco: '100% Eco Packaging',
    telemetryLiveSim: 'Interactive Simulator',
    spotlightBadge: 'Featured Culinary Heritage • ម្ហូបខ្មែរបុរាណ',
    spotlightTitle: 'Royal Khmer Heritage • Amok & Samlor Korko',
    spotlightSubtitle: 'Steamed Royal Fish Amok in banana leaf, ancestral Samlor Korko stew with Tonle Sap fish & roasted rice powder (អង្ករលីង), and flash-seared Beef Lok Lak with Kampot peppercorns.',
    openAngkorMenu: 'Open Full Angkor Menu',
    addDish: '+ Add',
    customize: 'Customize',
    prepTime: 'prep',

    // Filters & Categories
    allCuisines: 'All Cuisines',
    cambodian: '🇰🇭 Cambodian',
    japanese: '🇯🇵 Japanese Ramen',
    italian: '🇮🇹 Italian Pizza',
    american: '🇺🇸 American Burgers',
    korean: '🇰🇷 Korean BBQ',
    vietnamese: '🇻🇳 Vietnamese Pho',
    thai: '🇹🇭 Thai Wok',
    mexican: '🇲🇽 Mexican Birria',
    indian: '🇮🇳 Indian Tandoor',
    healthyPoke: '🥗 Healthy & Poke',

    // Sorting
    sortBy: 'Sort by',
    sortRecommended: 'Recommended',
    sortRating: 'Highest Rated',
    sortFastest: 'Fastest Delivery',
    sortPrice: 'Lowest Delivery Price',

    // Dietary
    dietary: 'Dietary',
    chefSpecial: "Chef's Special",
    vegetarian: 'Vegetarian',
    vegan: 'Vegan',
    glutenFree: 'Gluten-Free',
    halal: 'Halal',
    spicy: 'Spicy',

    // Restaurant cards
    reviews: 'reviews',
    mins: 'mins',
    freeDelivery: 'Free Delivery',
    minOrder: 'Min order',
    deliveryFee: 'delivery',
    hygieneGrade: 'Hygiene Score',
    viewMenu: 'View Full Menu',
    openHours: 'Hours',

    // Showcase
    chefShowcaseTitle: 'Artisan Chef Showcase',
    chefShowcaseSubtitle: 'Signature handcrafted specialties and heritage Cambodian delicacies',
    featuredDishes: 'Featured Dishes',
    allRestaurants: 'Restaurants Available',
    matchingRestaurants: 'Matching Restaurants',
    noRestaurantsFound: 'No restaurants match your filters',
    clearFilters: 'Reset filters or try searching for another cuisine',
    customFoodCrafter: 'Food Lab Customizer',
    addNewFoodItem: '+ Create Dish',

    // Cart & Checkout
    yourBag: 'Your Order Bag',
    bagEmpty: 'Your bag is empty',
    bagEmptyDesc: 'Explore authentic Cambodian heritage dishes, artisanal ramen, and woodfired pizza to fill your bag.',
    exploreMenu: 'Browse Restaurants',
    subtotal: 'Item Subtotal',
    deliveryCharge: 'Courier Delivery Fee',
    driverTip: 'Driver Tip',
    courierTip: 'Courier Tip',
    platformFee: 'Platform & Technology Fee',
    promoDiscount: 'Promotion Applied',
    promoCode: 'Promo Code',
    promoPlaceholder: 'Enter promo code (e.g. ANGKOR50)',
    apply: 'Apply',
    applied: 'Applied',
    total: 'Grand Total',
    checkout: 'Proceed to Checkout',
    securePayment: 'Guaranteed 256-bit Encrypted Checkout',
    placeOrder: 'Place Order & Track Live GPS',
    paymentMethod: 'Payment Method',
    cashOnDelivery: 'Cash on Delivery (COD)',
    creditCard: 'Credit / Debit Card',
    abaPayKhmer: 'ABA PAY / KHQR (Cambodia)',
    deliveryAddress: 'Delivery Address',
    deliveryNotes: 'Drop-off & Delivery Instructions',
    deliveryNotesPlaceholder: 'e.g. Gate code #402, please leave at door on the table...',

    // Tracking
    orderStatusPlaced: 'Order Placed',
    orderStatusConfirmed: 'Restaurant Confirmed',
    orderStatusCooking: 'Chef Cooking in Kitchen',
    orderStatusPickedUp: 'Courier Picked Up',
    orderStatusDelivering: 'En Route to Delivery Pin',
    orderStatusArrived: 'Courier Arrived Outside',
    orderStatusDelivered: 'Delivered Successfully',
    orderStatusCancelled: 'Order Cancelled',
    callCourier: 'Voice Call Courier',
    chatCourier: 'Chat with Courier',
    eta: 'ETA',
    estimatedArrival: 'Estimated Arrival',
    simulationControls: 'GPS Simulation Telemetry',
    speedUp: 'Speed 2x',
    pause: 'Pause Simulation',
    resume: 'Resume Journey',
    manualControl: 'Drive Courier Manually',
    cancelOrder: 'Cancel Order',

    // Order History & Rating
    pastOrders: 'Past Orders',
    noPastOrders: 'No previous orders found',
    reorder: 'Reorder All Items',
    viewReceipt: 'View Full Receipt',
    rateOrder: 'Rate Experience',
    ratingSubmitted: 'Feedback Submitted!',
    orderDate: 'Ordered on',
    orderTotal: 'Total Paid',

    // Customizer Modal
    addToBag: 'Add to Order',
    updateBag: 'Update Cart Item',
    specialInstructions: 'Chef Notes & Preferences',
    specialInstructionsPlaceholder: 'e.g. Extra napkins, sauce on side, allergy alerts...',
    required: 'Required',
    optional: 'Optional',
    quantity: 'Quantity',
    calories: 'kcal',
    portionSize: 'Portion Size',
    portionStandard: 'Standard',
    portionLarge: 'Large (+30%)',
    portionSupreme: 'Supreme (+60%)',
    spiceLevel: 'Spice Level',
    spiceMild: 'Mild (No Chili)',
    spiceMedium: 'Medium Hot',
    spiceHot: 'Cambodian Hot 🔥',
    sugarLevel: 'Sugar / Sweetness Level',
    sugarZero: '0% (No Added Sugar)',
    sugarFifty: '50% (Half Sweet)',
    sugarHundred: '100% (Standard Sweet)',
    cameraAngle: 'Presentation View',
    photoFilter: 'Color Filter',

    // Cooking Short Video Reel
    watchCookingVideo: 'Watch Artisan Cooking Reel',
    cookingReelTitle: 'Behind the Kitchen Flame',
    chefPrepSteps: 'Artisan Culinary Process',
    chefSecret: "Chef's Secret Technique",
    tapToPlaySound: 'Tap to toggle sizzling kitchen audio',
    soundOnCooking: 'Sound On',
    soundOffCooking: 'Mute Sound',
    stepPrep: 'Stage 1: Mortar-pounding fresh golden kroeung',
    stepCook: 'Stage 2: Gentle steam in banana leaf & flame sear',
    stepPlate: 'Stage 3: Artful plating & fragrant house garnish',

    // Checkout modal fields
    dropoffOptions: 'Drop-off Options',
    leaveAtDoor: 'Leave at door',
    meetAtCurb: 'Meet outside / curb',
    buildingLobby: 'Leave at lobby / front desk',
    cardNumber: 'Card Number',
    expires: 'Expires',
    cvv: 'CVV',
    nameOnCard: 'Cardholder Name',
    saveCardForFuture: 'Save card for future 1-click checkout',
    orderSummary: 'Order Summary',
    estDelivery: 'Estimated Delivery',
    processingPayment: 'Securing 256-bit payment...',
    confirmAndPay: 'Place Order & Track Live GPS',

    // Address picker
    addressPickerTitle: 'Select Delivery Address',
    savedAddresses: 'Saved Addresses',
    customAddressPlaceholder: 'Search or enter street address...',
    saveAndDeliverHere: 'Save & Deliver Here',

    // Driver communication
    chatWithDriver: 'Chat with Courier',
    callDriver: 'Call Courier',

    // New Features
    favorites: 'Favorites',
    groupOrder: 'Group Order',
    rewards: 'Rewards',
    aiAssistant: 'AI Sommelier',
    asapDelivery: 'Standard (ASAP 25-35m)',
    scheduledDelivery: 'Scheduled Delivery',
    khqrPayment: 'KHQR / Bakong Mobile Pay',
    taxVat: 'VAT & Local Tax (5%)',
    reorderSuccess: 'Items reloaded into your bag!',
    downloadReceipt: 'Print / Download Receipt',

    // Extended Full Localization Additions
    orderAgain: 'Order Again',
    quickReorder: 'Quick 1-tap reorder',
    becauseYouLiked: 'Because You Liked',
    curatedPairings: 'Hand-curated authentic culinary pairings',
    liveGpsTelemetry: 'Live GPS Kitchen Telemetry',
    chefChoice: 'Chef Choice',
    royalAmokBadge: 'Royal Amok',
    heritageKorkoBadge: 'Heritage Korko',
    recentSearches: 'Recent Searches',
    clear: 'Clear',
    popularDishesTitle: 'Popular Royal Khmer & Artisan Dishes',
    filterMenuDishes: 'Filter menu dishes...',
    allDishes: 'All Dishes',
    frequentlyBoughtTogether: 'Frequently Bought Together',
    chefPaired: 'Chef Paired',
    deliveryDropoffPinpoint: '1. Delivery Drop-Off Pinpoint',
    changeAddress: 'Change Address',
    courierPhone: 'Courier Contact Phone Number *',
    phoneError: 'Please enter a valid phone number (at least 8 digits) for the courier',
    deliveryTiming: 'Delivery Timing',
    scheduleForLater: 'Schedule for Later',
    cardPayment: 'Credit / Debit Card',
    applePay: 'Apple Pay',
    googlePay: 'Google Pay',
    securingPayment: 'Securing 256-bit payment...',
    rateExperience: 'Rate Your Experience',
    foodRatingQuestion: 'How was the food from',
    thankYouFeedback: 'Thank You for Your Feedback!',
    reviewFeedbackDesc: 'Your review helps improve our restaurants and courier community.',
    tagSuperFast: 'Super Fast ⚡',
    tagPipingHot: 'Piping Hot Food 🔥',
    tagPoliteCourier: 'Polite Courier 🤝',
    tagEcoPackaging: 'Eco Packaging 🌿',
    tagAccurateOrder: 'Accurate Order ✨',
    tagDeliciousTaste: 'Delicious Taste 😋',
    taxInvoiceTitle: 'Tax Invoice & Order Receipt',
    officialReceiptSubtitle: 'Official Customer Transaction Receipt',
    orderId: 'Order ID',
    dateTime: 'Date & Time',
    authTxId: 'Auth Transaction ID',
    orderedItems: 'Ordered Items',
    printReceipt: 'Print Receipt',
    numberMaskedEncrypted: 'Number Masked & Encrypted',
    callDuration: 'Call Duration',
    endCall: 'End Call',
    shareableGroupLink: 'Shareable Group Bag Link',
    linkCopied: 'Link Copied!',
    groupShareDesc: 'Share this link with your friends or colleagues to order together.',
    aiGreeting: "Hello! I am your FoodCraft AI Sommelier ✨ Tell me what you're craving, your budget, or dietary preferences, and I'll hand-pick the perfect dishes!",
    aiPlaceholder: 'Ask for food recommendations, pairings, budget meals...',
    aiPromptSpecialties: 'Royal Khmer Specialties',
    aiPromptUnder35: 'Dinner for 2 under $35',
    aiPromptSpicy: 'Spicy & Fiery Craving',
    aiPromptVegetarian: 'Vegetarian Delights',
    loyaltyVip: 'Gold VIP Member',
    redeem: 'Redeem Reward',
    rewardApplied: 'Reward Applied!',
    detectGps: 'Use My Current Real GPS Location',
    detectingGps: 'Locking onto Satellite GPS...',
    savedFavorites: 'Saved Favorites',
    noFavoritesYet: 'No favorites saved yet. Tap the heart icon on any restaurant or dish!',
    removeIngredients: 'Remove Ingredients (Allergies & Preferences)',
    selectToOmit: 'Select to omit',
    visualFinishing: 'Visual Finishing Touches',
    microHerbs: 'Fresh Micro-Herbs',
    whiteTruffleOil: 'White Truffle Oil',
    filterNatural: 'Natural',
    filterVivid: 'Vivid',
    filterWarm: 'Warm',
    anglePlated: 'Plated',
    angleOverhead: 'Overhead',
    angleMacro: 'Macro',
    angleDetail: 'Detail',
  },

  km: {
    // Brand & Nav
    brandSubtitle: 'សេវាដឹកជញ្ជូនផ្ទាល់ GPS',
    deliverTo: 'ទីតាំងដឹកជញ្ជូន',
    searchPlaceholder: 'ស្វែងរក អាម៉ុកត្រី សម្លកកូរ ឡុកឡាក់ គុយទាវ រ៉ាមេន...',
    bag: 'កន្ត្រក',
    history: 'ប្រវត្តិបញ្ជាទិញ',
    soundOn: 'បិទសំឡេងបែបផែន',
    soundOff: 'បើកសំឡេងបែបផែន',
    language: 'ភាសា / Language',
    langEnglish: 'English (EN)',
    langKhmer: 'ភាសាខ្មែរ (KM)',
    langMandarin: '中文 (Mandarin)',
    tracking: 'តាមដាន GPS',

    // Hero & Banners
    heroTitle1: 'អាហារឆ្ងាញ់ប្រណិតបែបហត្ថកម្ម',
    heroTitle2: 'ដឹកជញ្ជូនលឿនទាន់ចិត្តតាម GPS',
    heroSubtitle: 'ភ្លក្សរសជាតិម្ហូបខ្មែររាជវាំង អាម៉ុកត្រីស្លឹកចេក សម្លកកូរខ្មែរបុរាណ ឡុកឡាក់សាច់គោសៀមរាបម្រេចកំពត និងគុយទាវភ្នំពេញ។ តាមដានអ្នកដឹកជញ្ជូនផ្ទាល់លើផែនទីក្នុងពេលជាក់ស្តែង។',
    telemetryMichelin: 'ស្តង់ដារលំដាប់ Michelin',
    telemetryGps: 'តាមដានទីតាំង GPS ផ្ទាល់',
    telemetryEco: 'វេចខ្ចប់បរិស្ថានធម្មជាតិ ១០០%',
    telemetryLiveSim: 'ប្រព័ន្ធពិសោធន៍ការធ្វើដំណើរ',
    spotlightBadge: 'ម្ហូបខ្មែរបុរាណប្រណិត • 🇰🇭 Heritage',
    spotlightTitle: 'ភោជនីយដ្ឋានមរតកអង្គរ • អាម៉ុក & សម្លកកូរ',
    spotlightSubtitle: 'អាម៉ុកត្រីចំហុយស្លឹកចេកពិសេស សម្លកកូរខ្មែរបុរាណសាច់ត្រីបឹងទន្លេសាបលាយអង្ករលីងឈ្ងុយ និងឡុកឡាក់សាច់គោសៀមរាប។',
    openAngkorMenu: 'បើកបញ្ជីមុខម្ហូបខ្មែរទាំងអស់',
    addDish: '+ បញ្ជាទិញ',
    customize: 'កែសម្រួលគ្រឿង',
    prepTime: 'នាទីចម្អិន',

    // Filters & Categories
    allCuisines: 'មុខម្ហូបទាំងអស់',
    cambodian: '🇰🇭 ម្ហូបខ្មែរបុរាណ',
    japanese: '🇯🇵 រ៉ាមេនជប៉ុន',
    italian: '🇮🇹 ភីហ្សាអ៊ីតាលី',
    american: '🇺🇸 ប៊ឺហ្គឺអាមេរិក',
    korean: '🇰🇷 សាច់អាំងកូរ៉េ',
    vietnamese: '🇻🇳 ហ្វឺវៀតណាម',
    thai: '🇹🇭 ម្ហូបថៃឆា',
    mexican: '🇲🇽 តាកូស្ទីលម៉ិកស៊ិក',
    indian: '🇮🇳 ការីឥណ្ឌា',
    healthyPoke: '🥗 អាហារសុខភាព',

    // Sorting
    sortBy: 'តម្រៀបតាម',
    sortRecommended: 'ពិសេសណែនាំ',
    sortRating: 'ពិន្ទុខ្ពស់បំផុត',
    sortFastest: 'ដឹកជញ្ជូនលឿនបំផុត',
    sortPrice: 'តម្លៃដឹកជញ្ជូនទាប',

    // Dietary
    dietary: 'ជម្រើសរបបអាហារ',
    chefSpecial: 'មេចុងភៅពិសេស',
    vegetarian: 'ម្ហូបបួស',
    vegan: 'បួសសុទ្ធ (Vegan)',
    glutenFree: 'គ្មានជាតិស្អិត (Gluten-Free)',
    halal: 'ហាឡាល់ (Halal)',
    spicy: 'ហឹរឈ្ងុយឆ្ងាញ់',

    // Restaurant cards
    reviews: 'ការវាយតម្លៃ',
    mins: 'នាទី',
    freeDelivery: 'ដឹកជញ្ជូនឥតគិតថ្លៃ',
    minOrder: 'កុម្ម៉ង់អប្បបរមា',
    deliveryFee: 'ថ្លៃដឹកជញ្ជូន',
    hygieneGrade: 'ពិន្ទុអនាម័យ',
    viewMenu: 'មើលបញ្ជីម្ហូបពេញលេញ',
    openHours: 'ម៉ោងបើក',

    // Showcase
    chefShowcaseTitle: 'ស្នាដៃមេចុងភៅឆ្នើម',
    chefShowcaseSubtitle: 'មុខម្ហូបប្រចាំហាង និងមរតកម្ហូបខ្មែររាជវាំងដ៍វិសេសវិសាល',
    featuredDishes: 'មុខម្ហូបពិសេសៗ',
    allRestaurants: 'ភោជនីយដ្ឋានបើកដំណើរការ',
    matchingRestaurants: 'ភោជនីយដ្ឋានត្រូវគ្នានឹងការស្វែងរក',
    noRestaurantsFound: 'មិនមានភោជនីយដ្ឋានត្រូវនឹងលក្ខខណ្ឌស្វែងរកទេ',
    clearFilters: 'កំណត់តម្រងឡើងវិញ ឬស្វែងរកមុខម្ហូបផ្សេងទៀត',
    customFoodCrafter: 'បន្ទប់ពិសោធន៍ម្ហូបកែច្នៃ',
    addNewFoodItem: '+ បង្កើតមុខម្ហូបថ្មី',

    // Cart & Checkout
    yourBag: 'កន្ត្រកបញ្ជាទិញរបស់អ្នក',
    bagEmpty: 'កន្ត្រករបស់អ្នកនៅទទេ',
    bagEmptyDesc: 'សូមស្វែងរកម្ហូបខ្មែរបុរាណ អាម៉ុក សម្លកកូរ ឬរ៉ាមេន ដើម្បីបញ្ចូលទៅក្នុងកន្ត្រករបស់អ្នក។',
    exploreMenu: 'ស្វែងរកភោជនីយដ្ឋាន',
    subtotal: 'តម្លៃទំនិញសរុប',
    deliveryCharge: 'ថ្លៃសេវាដឹកជញ្ជូន',
    driverTip: 'ប្រាក់បន្ថែមជូនអ្នកដឹក (Tip)',
    courierTip: 'ប្រាក់បន្ថែមជូនអ្នកដឹក (Tip)',
    platformFee: 'ថ្លៃបច្ចេកវិទ្យា និងប្រព័ន្ធ',
    promoDiscount: 'ការបញ្ចុះតម្លៃប្រូម៉ូសិន',
    promoCode: 'កូដបញ្ចុះតម្លៃ',
    promoPlaceholder: 'បញ្ចូលកូដ (ឧ. ANGKOR50)',
    apply: 'ប្រើប្រាស់',
    applied: 'បានប្រើប្រាស់',
    total: 'ទឹកប្រាក់សរុប',
    checkout: 'បន្តទៅកាន់ការទូទាត់',
    securePayment: 'ការទូទាត់មានសុវត្ថិភាពកម្រិតខ្ពស់ 256-bit',
    placeOrder: 'បញ្ជាទិញ & តាមដានផ្ទាល់ GPS',
    paymentMethod: 'វិធីសាស្ត្រទូទាត់ប្រាក់',
    cashOnDelivery: 'ទូទាត់ជាសាច់ប្រាក់ពេលទំនិញមកដល់ (COD)',
    creditCard: 'កាតឥណទាន / ឥណពន្ធ (Visa/Mastercard)',
    abaPayKhmer: 'ABA PAY / KHQR បាគង',
    deliveryAddress: 'អាសយដ្ឋានដឹកជញ្ជូន',
    deliveryNotes: 'ចំណាំបន្ថែមជូនអ្នកដឹក',
    deliveryNotesPlaceholder: 'ឧ. សូមទុកលើតុមុខផ្ទះ ឬខលមកលេខ...',

    // Tracking
    orderStatusPlaced: 'បានទទួលការបញ្ជាទិញ',
    orderStatusConfirmed: 'ភោជនីយដ្ឋានបានទទួលស្គាល់',
    orderStatusCooking: 'មេចុងភៅកំពុងចម្អិនក្នុងផ្ទះបាយ',
    orderStatusPickedUp: 'អ្នកដឹកជញ្ជូនបានទទួលម្ហូបរួចរាល់',
    orderStatusDelivering: 'កំពុងធ្វើដំណើរមកកាន់ទីតាំងរបស់អ្នក',
    orderStatusArrived: 'អ្នកដឹកបានមកដល់ខាងមុខទីតាំងរបស់អ្នក',
    orderStatusDelivered: 'ដឹកជញ្ជូនបានសម្រេចដោយជោគជ័យ',
    orderStatusCancelled: 'ការបញ្ជាទិញត្រូវបានបោះបង់',
    callCourier: 'ខលទូរស័ព្ទទៅអ្នកដឹក',
    chatCourier: 'ផ្ញើសារទៅកាន់អ្នកដឹក',
    eta: 'ពេលមកដល់',
    estimatedArrival: 'ពេលប៉ាន់ស្មានមកដល់',
    simulationControls: 'ប្រព័ន្ធបញ្ជាពិសោធន៍ GPS',
    speedUp: 'ល្បឿន ២x',
    pause: 'ផ្អាកការធ្វើដំណើរ',
    resume: 'បន្តដំណើរទៅមុខ',
    manualControl: 'បញ្ជាការធ្វើដំណើរដោយដៃ',
    cancelOrder: 'បោះបង់ការបញ្ជាទិញ',

    // Order History & Rating
    pastOrders: 'ប្រវត្តិការបញ្ជាទិញ',
    noPastOrders: 'មិនទាន់មានប្រវត្តិបញ្ជាទិញនៅឡើយទេ',
    reorder: 'បញ្ជាទិញម្ដងទៀត',
    viewReceipt: 'មើលវិក្កយបត្រពេញលេញ',
    rateOrder: 'វាយតម្លៃសេវាកម្ម',
    ratingSubmitted: 'បានផ្ញើការវាយតម្លៃដោយជោគជ័យ!',
    orderDate: 'កាលបរិច្ឆេទបញ្ជាទិញ',
    orderTotal: 'ទឹកប្រាក់បានទូទាត់',

    // Customizer Modal
    addToBag: 'បញ្ចូលទៅក្នុងកន្ត្រក',
    updateBag: 'កែសម្រួលម្ហូបក្នុងកន្ត្រក',
    specialInstructions: 'ចំណាំជូនមេចុងភៅ (គ្រឿងផ្សំ/រសជាតិ)',
    specialInstructionsPlaceholder: 'ឧ. ដាក់ម្ទេសតិច សុំទឹកជ្រលក់ច្រើន...',
    required: 'ចាំបាច់ជ្រើសរើស',
    optional: 'ជម្រើសបន្ថែម',
    quantity: 'ចំនួន',
    calories: 'កាឡូរី (kcal)',
    portionSize: 'ទំហំចំណែក',
    portionStandard: 'ទំហំធម្មតា',
    portionLarge: 'ទំហំធំ (+30%)',
    portionSupreme: 'ទំហំពិសេស (+60%)',
    spiceLevel: 'កម្រិតជាតិហឹរ',
    spiceMild: 'មិនហឹរ (Mild)',
    spiceMedium: 'ហឹរមធ្យម',
    spiceHot: 'ហឹរខ្លាំងបែបខ្មែរ 🔥',
    sugarLevel: 'កម្រិតជាតិស្ករ / Sweetness',
    sugarZero: '០% (គ្មានជាតិស្ករ)',
    sugarFifty: '៥០% (ស្ករកន្លះល្មម)',
    sugarHundred: '១០០% (ស្ករធម្មតា)',
    cameraAngle: 'មុំមើលម្ហូប',
    photoFilter: 'ពណ៌រូបភាព',

    // Cooking Short Video Reel
    watchCookingVideo: 'ទស្សនាវីដេអូចម្អិនម្ហូបផ្ទាល់',
    cookingReelTitle: 'ទស្សនីយភាពក្នុងផ្ទះបាយខ្មែរ',
    chefPrepSteps: 'ដំណាក់កាលចម្អិនបែបហត្ថកម្ម',
    chefSecret: 'រូបមន្តសម្ងាត់របស់មេចុងភៅ',
    tapToPlaySound: 'ចុចដើម្បីបើក/បិទសំឡេងផ្ទះបាយ',
    soundOnCooking: 'បើកសំឡេង',
    soundOffCooking: 'បិទសំឡេង',
    stepPrep: 'ដំណាក់កាលទី១៖ បុកគ្រឿងលឿងស្រស់ក្នុងត្បាល់ថ្មបុរាណ',
    stepCook: 'ដំណាក់កាលទី២៖ ចំហុយស្លឹកចេក និងឆាលើភ្លើងក្តៅគគុក',
    stepPlate: 'ដំណាក់កាលទី៣៖ រៀបចំដាក់ចានយ៉ាងប្រណិតជាមួយជីរឈ្ងុយ',

    // Checkout modal fields
    dropoffOptions: 'ជម្រើសនៃការប្រគល់ម្ហូប',
    leaveAtDoor: 'ទុកនៅមុខទ្វារផ្ទះ',
    meetAtCurb: 'ជួបនៅមុខផ្ទះ / មាត់ផ្លូវ',
    buildingLobby: 'ទុកនៅតុទទួលភ្ញៀវ / បញ្ជរបន្ទប់ទទួលភ្ញៀវ',
    cardNumber: 'លេខកាត',
    expires: 'កាលបរិច្ឆេទផុតកំណត់',
    cvv: 'លេខកូដ CVV',
    nameOnCard: 'ឈ្មោះម្ចាស់កាត',
    saveCardForFuture: 'ចងចាំកាតសម្រាប់ការទូទាត់រហ័សលើកក្រោយ',
    orderSummary: 'សង្ខេបការបញ្ជាទិញ',
    estDelivery: 'ពេលប៉ាន់ស្មានដឹកជញ្ជូន',
    processingPayment: 'កំពុងដំណើរការទូទាត់ប្រាក់ 256-bit...',
    confirmAndPay: 'បញ្ជាទិញ & តាមដានផ្ទាល់ GPS',

    // Address picker
    addressPickerTitle: 'ជ្រើសរើសទីតាំងដឹកជញ្ជូន',
    savedAddresses: 'អាសយដ្ឋានដែលបានរក្សាទុក',
    customAddressPlaceholder: 'ស្វែងរក ឬបញ្ចូលអាសយដ្ឋានផ្លូវ...',
    saveAndDeliverHere: 'រក្សាទុក & ដឹកជញ្ជូនមកទីនេះ',

    // Driver communication
    chatWithDriver: 'ផ្ញើសារទៅកាន់អ្នកដឹក',
    callDriver: 'ខលទូរស័ព្ទទៅអ្នកដឹក',

    // New Features
    favorites: 'មុខម្ហូបពេញចិត្ត',
    groupOrder: 'កម្ម៉ង់រួមគ្នាជាក្រុម',
    rewards: 'ពិន្ទុរង្វាន់ VIP',
    aiAssistant: 'ជំនួយការម្ហូប AI',
    asapDelivery: 'ដឹកភ្លាមៗ (២៥-៣៥ នាទី)',
    scheduledDelivery: 'កំណត់ម៉ោងដឹកទុកមុន',
    khqrPayment: 'ទូទាត់ KHQR / បាគង',
    taxVat: 'ពន្ធអាករ VAT (៥%)',
    reorderSuccess: 'បានបញ្ចូលមុខម្ហូបទៅក្នុងកន្ត្រក!',
    downloadReceipt: 'ទាញយក / បោះពុម្ពវិក្កយបត្រ',

    // Extended Full Localization Additions
    orderAgain: 'បញ្ជាទិញម្ដងទៀត',
    quickReorder: 'កុម្ម៉ង់រហ័សដោយចុចតែម្តង',
    becauseYouLiked: 'ផ្អែកលើការចូលចិត្តរបស់អ្នក',
    curatedPairings: 'ការផ្គូផ្គងរសជាតិម្ហូបពិសេសដែលរៀបចំយ៉ាងសម្រិតសម្រាំង',
    liveGpsTelemetry: 'ប្រព័ន្ធតាមដានផ្ទះបាយ GPS ផ្ទាល់',
    chefChoice: 'ជម្រើសមេចុងភៅ',
    royalAmokBadge: 'អាម៉ុកត្រីរាជវាំង',
    heritageKorkoBadge: 'សម្លកកូរបុរាណ',
    recentSearches: 'ការស្វែងរកថ្មីៗ',
    clear: 'សម្អាត',
    popularDishesTitle: 'មុខម្ហូបខ្មែររាជវាំង និងអាហារពេញនិយមបំផុត',
    filterMenuDishes: 'ស្វែងរកមុខម្ហូបក្នុងបញ្ជី...',
    allDishes: 'មុខម្ហូបទាំងអស់',
    frequentlyBoughtTogether: 'មុខម្ហូបដែលនិយមទិញជាមួយគ្នា',
    chefPaired: 'មេចុងភៅផ្គូផ្គង',
    deliveryDropoffPinpoint: '១. ទីតាំងប្រគល់ទំនិញតាម GPS',
    changeAddress: 'ប្តូរអាសយដ្ឋាន',
    courierPhone: 'លេខទូរស័ព្ទទំនាក់ទំនងសម្រាប់អ្នកដឹក *',
    phoneError: 'សូមបញ្ចូលលេខទូរស័ព្ទត្រឹមត្រូវ (យ៉ាងហោចណាស់ ៨ ខ្ទង់)',
    deliveryTiming: 'ពេលវេលាដឹកជញ្ជូន',
    scheduleForLater: 'កំណត់ម៉ោងដឹកពេលក្រោយ',
    cardPayment: 'កាតឥណទាន / ឥណពន្ធ',
    applePay: 'Apple Pay',
    googlePay: 'Google Pay',
    securingPayment: 'កំពុងការពារ និងដំណើរការទូទាត់...',
    rateExperience: 'វាយតម្លៃបទពិសោធន៍របស់អ្នក',
    foodRatingQuestion: 'តើរសជាតិម្ហូបយ៉ាងណាដែរពីហាង',
    thankYouFeedback: 'សូមអរគុណចំពោះមតិយោបល់របស់អ្នក!',
    reviewFeedbackDesc: 'មតិរបស់អ្នកជួយកែលម្អគុណភាពភោជនីយដ្ឋាន និងអ្នកដឹកជញ្ជូនរបស់យើង។',
    tagSuperFast: 'ដឹកជញ្ជូនលឿនណាស់ ⚡',
    tagPipingHot: 'ម្ហូបក្តៅៗឈ្ងុយឆ្ងាញ់ 🔥',
    tagPoliteCourier: 'អ្នកដឹកជញ្ជូនគួរសម 🤝',
    tagEcoPackaging: 'វេចខ្ចប់បរិស្ថានស្អាត 🌿',
    tagAccurateOrder: 'មុខម្ហូបត្រឹមត្រូវល្អ ✨',
    tagDeliciousTaste: 'រសជាតិឆ្ងាញ់ពិសា 😋',
    taxInvoiceTitle: 'វិក្កយបត្រពន្ធ និងបង្កាន់ដៃបញ្ជាទិញ',
    officialReceiptSubtitle: 'បង្កាន់ដៃប្រតិបត្តិការផ្លូវការរបស់អតិថិជន',
    orderId: 'លេខសម្គាល់ការបញ្ជាទិញ',
    dateTime: 'កាលបរិច្ឆេទ & ពេលវេលា',
    authTxId: 'លេខកូដប្រតិបត្តិការ',
    orderedItems: 'មុខម្ហូបដែលបានបញ្ជាទិញ',
    printReceipt: 'បោះពុម្ពវិក្កយបត្រ',
    numberMaskedEncrypted: 'លេខទូរស័ព្ទត្រូវបានការពារសុវត្ថិភាព',
    callDuration: 'រយៈពេលសន្ទនា',
    endCall: 'បញ្ចប់ការហៅទូរស័ព្ទ',
    shareableGroupLink: 'តំណភ្ជាប់កន្ត្រកក្រុម',
    linkCopied: 'បានចម្លងតំណភ្ជាប់!',
    groupShareDesc: 'ចែករំលែកតំណភ្ជាប់នេះជាមួយមិត្តភក្តិដើម្បីបញ្ចូលម្ហូបចូលកន្ត្រកជាមួយគ្នា។',
    aiGreeting: 'សួស្តី! ខ្ញុំជាជំនួយការម្ហូបឆ្លាតវៃ FoodCraft AI ✨ តើអ្នកចង់ញ៉ាំម្ហូបបែបណាថ្ងៃនេះ? ប្រាប់ខ្ញុំពីចំណូលចិត្ត ឬថវិការបស់អ្នកបាន!',
    aiPlaceholder: 'សួររកការណែនាំមុខម្ហូប ផ្គូផ្គងរសជាតិ ឬម្ហូបតាមកញ្ចប់ថវិកា...',
    aiPromptSpecialties: 'ម្ហូបខ្មែរប្រពៃណីពិសេស',
    aiPromptUnder35: 'អាហារ២នាក់ ក្រោម $35',
    aiPromptSpicy: 'ម្ហូបហឹរឈ្ងុយឆ្ងាញ់',
    aiPromptVegetarian: 'ម្ហូបបួសឆ្ងាញ់',
    loyaltyVip: 'សមាជិកមាស Gold VIP',
    redeem: 'ប្តូររង្វាន់',
    rewardApplied: 'បានប្រើប្រាស់រង្វាន់!',
    detectGps: 'ប្រើប្រាស់ទីតាំង GPS ពិតប្រាកដរបស់ខ្ញុំ',
    detectingGps: 'កំពុងចាប់សញ្ញាផ្កាយរណប GPS...',
    savedFavorites: 'មុខម្ហូប និងភោជនីយដ្ឋានពេញចិត្ត',
    noFavoritesYet: 'មិនទាន់មានការរក្សាទុកនៅឡើយទេ។ ចុចលើរូបបេះដូងដើម្បីរក្សាទុក!',
    removeIngredients: 'ដកគ្រឿងផ្សំចេញ (បញ្ហាប្រតិកម្ម ឬចំណង់ចំណូលចិត្ត)',
    selectToOmit: 'ចុចដើម្បីដកចេញ',
    visualFinishing: 'ការរៀបចំលម្អចានចុងក្រោយ',
    microHerbs: 'ស្លឹកជីរស្រស់លម្អ',
    whiteTruffleOil: 'ប្រេងផ្សិតត្រាហ្វលស',
    filterNatural: 'ធម្មជាតិ',
    filterVivid: 'ពណ៌ស្រស់',
    filterWarm: 'កក់ក្តៅ',
    anglePlated: 'មើលពេញចាន',
    angleOverhead: 'មើលពីលើ',
    angleMacro: 'ពង្រីកជិត',
    angleDetail: 'រៀបចំចាន',
  },

  zh: {
    // Brand & Nav
    brandSubtitle: '实时 GPS 外卖极速达',
    deliverTo: '配送地址',
    searchPlaceholder: '搜索高棉阿莫克鱼、全味汤、柬式牛肉粒、拉面、披萨...',
    bag: '购物袋',
    history: '历史订单',
    soundOn: '关闭音效',
    soundOff: '开启音效',
    language: '语言 / Language',
    langEnglish: 'English (EN)',
    langKhmer: 'ភាសាខ្មែរ (KM)',
    langMandarin: '中文 (普通话)',
    tracking: '实时追踪',

    // Hero & Banners
    heroTitle1: '高品质非遗与匠心美食',
    heroTitle2: '亚米级实时 GPS 闪送',
    heroSubtitle: '品味正宗柬埔寨皇家阿莫克蒸鱼 (Amok)、传统全味养生汤 (Slor Korko)、暹粒黑椒牛肉粒、手工豚骨拉面与窑烤披萨。实时查看骑手送餐动态。',
    telemetryMichelin: '米其林甄选标准',
    telemetryGps: '高精度矢量 GPS',
    telemetryEco: '100% 环保降解包装',
    telemetryLiveSim: '交互式行程模拟',
    spotlightBadge: '非遗美食传承 • ម្ហូបខ្មែរបុរាណ',
    spotlightTitle: '吴哥传统美食 • 阿莫克 & 全味汤',
    spotlightSubtitle: '芭蕉叶清蒸皇家阿莫克鱼、洞里萨湖鲜鱼配炒米香浓全味汤 (Slor Korko)，以及贡布黑胡椒爆炒牛肉粒。',
    openAngkorMenu: '查看吴哥完整菜单',
    addDish: '+ 加入',
    customize: '定制搭配',
    prepTime: '出餐时间',

    // Filters & Categories
    allCuisines: '全部菜系',
    cambodian: '🇰🇭 柬埔寨高棉菜',
    japanese: '🇯🇵 日本拉面',
    italian: '🇮🇹 意式披萨',
    american: '🇺🇸 美式汉堡',
    korean: '🇰🇷 韩国烤肉',
    vietnamese: '🇻🇳 越南米粉',
    thai: '🇹🇭 泰式热炒',
    mexican: '🇲🇽 墨西哥塔可',
    indian: '🇮🇳 印度咖喱',
    healthyPoke: '🥗 轻食波奇碗',

    // Sorting
    sortBy: '排序方式',
    sortRecommended: '精选推荐',
    sortRating: '评分最高',
    sortFastest: '送达最快',
    sortPrice: '配送费最低',

    // Dietary
    dietary: '饮食偏好',
    chefSpecial: '主厨特制',
    vegetarian: '素食 (蛋奶素)',
    vegan: '纯素 (无动物成分)',
    glutenFree: '无麸质 (Gluten-Free)',
    halal: '清真认证 (Halal)',
    spicy: '香辣开胃',

    // Restaurant cards
    reviews: '条评价',
    mins: '分钟',
    freeDelivery: '免配送费',
    minOrder: '起送价',
    deliveryFee: '配送费',
    hygieneGrade: '卫生评级',
    viewMenu: '进店浏览全单',
    openHours: '营业时间',

    // Showcase
    chefShowcaseTitle: '名厨艺术美馔展',
    chefShowcaseSubtitle: '招牌手工非遗经典与柬埔寨宫廷名菜',
    featuredDishes: '甄选招牌美馔',
    allRestaurants: '家营业中餐厅',
    matchingRestaurants: '匹配的餐厅',
    noRestaurantsFound: '未找到符合条件的餐厅',
    clearFilters: '重置筛选条件或尝试搜索其他风味',
    customFoodCrafter: '美食工坊定制器',
    addNewFoodItem: '+ 新建自定义菜品',

    // Cart & Checkout
    yourBag: '您的点餐购物袋',
    bagEmpty: '购物袋空空如也',
    bagEmptyDesc: '探索正宗高棉宫廷美食、匠心拉面或意式手工窑烤披萨，装满您的购物袋。',
    exploreMenu: '去挑选美味',
    subtotal: '菜品小计',
    deliveryCharge: '骑手专送运费',
    driverTip: '骑手小费',
    courierTip: '骑手小费',
    platformFee: '平台科技与服务费',
    promoDiscount: '优惠券减免',
    promoCode: '优惠码',
    promoPlaceholder: '输入优惠码 (如 ANGKOR50)',
    apply: '使用',
    applied: '已抵扣',
    total: '应付总计',
    checkout: '立即前往结算',
    securePayment: '256位军工级银行安全加密保障',
    placeOrder: '提交订单并开启 GPS 实况',
    paymentMethod: '支付方式',
    cashOnDelivery: '货到现金付款 (COD)',
    creditCard: '信用卡 / 借记卡 (Visa/Master)',
    abaPayKhmer: 'ABA PAY / KHQR 移动秒付',
    deliveryAddress: '配送收货地址',
    deliveryNotes: '骑手配送备注',
    deliveryNotesPlaceholder: '例如：门禁密码 #402，请放在门口桌上...',

    // Tracking
    orderStatusPlaced: '订单已提交',
    orderStatusConfirmed: '商家已接单',
    orderStatusCooking: '后厨正用心烹制',
    orderStatusPickedUp: '骑手已取餐',
    orderStatusDelivering: '骑手极速飞驰配送中',
    orderStatusArrived: '骑手已抵达门前',
    orderStatusDelivered: '订单已顺利送达',
    orderStatusCancelled: '订单已取消',
    callCourier: '致电配送骑手',
    chatCourier: '在线联系骑手',
    eta: '预计到达',
    estimatedArrival: '预计送达时间',
    simulationControls: 'GPS 航行模拟遥测',
    speedUp: '2倍速模拟',
    pause: '暂停行程',
    resume: '继续前行',
    manualControl: '手动遥控驾驶骑手',
    cancelOrder: '取消订单',

    // Order History & Rating
    pastOrders: '历史订单',
    noPastOrders: '暂无历史订单记录',
    reorder: '一键再来一单',
    viewReceipt: '查看完整电子发票',
    rateOrder: '评价本次订单',
    ratingSubmitted: '评价提交成功！',
    orderDate: '下单时间',
    orderTotal: '实付总额',

    // Customizer Modal
    addToBag: '加入点餐袋',
    updateBag: '更新餐品选项',
    specialInstructions: '给后厨备注要求',
    specialInstructionsPlaceholder: '例如：少油、多配纸巾、酱料另装、过敏忌口...',
    required: '必选',
    optional: '可选加料',
    quantity: '份数',
    calories: '卡路里 (kcal)',
    portionSize: '分量规格',
    portionStandard: '标准分量',
    portionLarge: '大份超量 (+30%)',
    portionSupreme: '尊享至尊份 (+60%)',
    spiceLevel: '辣度选择',
    spiceMild: '微辣 / 不辣',
    spiceMedium: '中辣开胃',
    spiceHot: '地道高棉特辣 🔥',
    sugarLevel: '糖度 / 甜度选择',
    sugarZero: '0% (不加糖 / 无糖)',
    sugarFifty: '50% (半糖 / 适中)',
    sugarHundred: '100% (标准甜 / 全糖)',
    cameraAngle: '观赏透视视角',
    photoFilter: '色调光影滤镜',

    // Cooking Short Video Reel
    watchCookingVideo: '观看后厨制作短视频',
    cookingReelTitle: '后厨镬气真功夫',
    chefPrepSteps: '大师烹饪工序',
    chefSecret: '主厨秘传风味要诀',
    tapToPlaySound: '点击开关后厨热油噼啪原声',
    soundOnCooking: '开启原声',
    soundOffCooking: '静音播放',
    stepPrep: '工序一：传统石臼现舂金黄香茅高棉香料膏',
    stepCook: '工序二：天然芭蕉叶包裹文火慢蒸或大火快炒',
    stepPlate: '工序三：匠心装盘，淋上特调原汁香草热汁',

    // Checkout modal fields
    dropoffOptions: '交付方式',
    leaveAtDoor: '无接触配送（放在门前）',
    meetAtCurb: '下楼路边碰面',
    buildingLobby: '放在大堂前台 / 门卫处',
    cardNumber: '银行卡卡号',
    expires: '有效期',
    cvv: 'CVV安全码',
    nameOnCard: '持卡人姓名',
    saveCardForFuture: '记住卡片，下次1键免密闪付',
    orderSummary: '订单费用明细',
    estDelivery: '预计送达时间',
    processingPayment: '256位银行级安全加密通道支付中...',
    confirmAndPay: '立即下单并开启 GPS 实况',

    // Address picker
    addressPickerTitle: '选择送餐收货地址',
    savedAddresses: '常用收货地址',
    customAddressPlaceholder: '搜索或输入具体街道门牌地址...',
    saveAndDeliverHere: '保存并配送至此',

    // Driver communication
    chatWithDriver: '联系在线骑手',
    callDriver: '致电配送骑手',

    // New Features
    favorites: '我的收藏',
    groupOrder: '多人拼单',
    rewards: '会员积分',
    aiAssistant: 'AI 美食侍酒师',
    asapDelivery: '极速标准专送 (25-35分钟)',
    scheduledDelivery: '预约稍后送达',
    khqrPayment: 'KHQR / 柬埔寨央行 Bakong 扫码秒付',
    taxVat: '增值税与地方税款 (5%)',
    reorderSuccess: '菜品已重新加入您的购物袋！',
    downloadReceipt: '下载 / 打印正式发票',

    // Extended Full Localization Additions
    orderAgain: '再来一单',
    quickReorder: '1键闪速重购',
    becauseYouLiked: '猜你喜欢',
    curatedPairings: '依据您的饮食喜好精准搭配的地道美馔',
    liveGpsTelemetry: '高精度实时 GPS 厨房至门前全息动态',
    chefChoice: '主厨推荐',
    royalAmokBadge: '皇家阿莫克',
    heritageKorkoBadge: '传统全味汤',
    recentSearches: '搜索历史',
    clear: '清空',
    popularDishesTitle: '热门高棉传世名菜与经典热销',
    filterMenuDishes: '在店内搜索菜品...',
    allDishes: '全部菜品',
    frequentlyBoughtTogether: '超值推荐搭配',
    chefPaired: '名厨精选组合',
    deliveryDropoffPinpoint: '1. 确认精准收货地点',
    changeAddress: '更换地址',
    courierPhone: '骑手联系电话 *',
    phoneError: '请输入有效的电话号码（至少8位数字）',
    deliveryTiming: '送达时间',
    scheduleForLater: '预约指定时间',
    cardPayment: '银行卡在线快捷支付',
    applePay: 'Apple Pay',
    googlePay: 'Google Pay',
    securingPayment: '银行安全加密验证中...',
    rateExperience: '评价您的用餐体验',
    foodRatingQuestion: '本次菜品口感与风味如何？来自：',
    thankYouFeedback: '感谢您的宝贵评价！',
    reviewFeedbackDesc: '您的真实反馈将帮助餐厅提升出品，并激励骑手提供更优质的服务。',
    tagSuperFast: '极速准时送达 ⚡',
    tagPipingHot: '饭菜热气腾腾 🔥',
    tagPoliteCourier: '骑手礼貌热情 🤝',
    tagEcoPackaging: '包装精致环保 🌿',
    tagAccurateOrder: '餐品准确无误 ✨',
    tagDeliciousTaste: '味道惊艳地道 😋',
    taxInvoiceTitle: '正式税务发票与订单收据',
    officialReceiptSubtitle: '客户官方交易电子凭证',
    orderId: '订单编号',
    dateTime: '下单时间',
    authTxId: '银行交易授权码',
    orderedItems: '已购商品清单',
    printReceipt: '打印收据',
    numberMaskedEncrypted: '虚拟号码加密保护中',
    callDuration: '通话时长',
    endCall: '挂断电话',
    shareableGroupLink: '拼单邀请链接',
    linkCopied: '拼单链接已复制！',
    groupShareDesc: '将此链接分享至微信群、好友或同事，一同自由挑选加餐。',
    aiGreeting: '您好！我是您的 FoodCraft AI 美食侍酒师与顾问 ✨ 请告诉我您今天想吃什么、您的预算或饮食偏好，我将为您精准推荐最合适的美食！',
    aiPlaceholder: '询问美食推荐、风味搭配、预算套餐...',
    aiPromptSpecialties: '高棉宫廷非遗招牌名菜',
    aiPromptUnder35: '双人晚餐 $35 以内',
    aiPromptSpicy: '浓郁香辣开胃料理',
    aiPromptVegetarian: '健康素食甄选',
    loyaltyVip: '尊享黄金 VIP 会员',
    redeem: '兑换礼遇',
    rewardApplied: '优惠礼券已成功应用！',
    detectGps: '使用当前卫星真实 GPS 定位',
    detectingGps: '正在精准锁定卫星 GPS 信号...',
    savedFavorites: '我的收藏与最爱',
    noFavoritesYet: '暂无收藏记录。点击餐厅或菜品上的红心即可收藏！',
    removeIngredients: '去料/忌口定制 (防过敏与口味偏好)',
    selectToOmit: '点击即可免除',
    visualFinishing: '视觉风味画龙点睛',
    microHerbs: '野生鲜香草细碎',
    whiteTruffleOil: '意大利白松露原油',
    filterNatural: '天然原色',
    filterVivid: '鲜润亮彩',
    filterWarm: '暖光烘焙',
    anglePlated: '精选整盘',
    angleOverhead: '俯视全景',
    angleMacro: '微距特写',
    angleDetail: '出餐细节',
  },
};
