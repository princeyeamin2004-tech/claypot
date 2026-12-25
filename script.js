const WHATSAPP_NUMBER = '8801898497847';
const DEFAULT_DELIVERY_FEE = 0;
const DELIVERY_FEE_STORAGE_KEY = 'clayPotDeliveryFee';
const FIREBASE_DELIVERY_FEE_PATH = 'clayPotSettings/deliveryFee';
const CUSTOMER_ORDERS_KEY = 'clayPotCustomerOrders';
const FIREBASE_ORDERS_PATH = 'clayPotOrders';
const FIREBASE_ORDER_STATUS_PATH = 'clayPotOrderStatus';

const firebaseConfig = {
  apiKey: 'AIzaSyDucXr5F3nd5rmSUGz-EwsxpB2e9517k_Q',
  authDomain: 'the-clay-pot.firebaseapp.com',
  databaseURL: 'https://the-clay-pot-default-rtdb.firebaseio.com',
  projectId: 'the-clay-pot',
  storageBucket: 'the-clay-pot.firebasestorage.app',
  messagingSenderId: '218391329107',
  appId: '1:218391329107:web:633e54ae86e84e129389a6',
  measurementId: 'G-D9Z287BQR5',
};

let rtdb = null;
try {
  if (typeof firebase !== 'undefined') {
    if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
    rtdb = firebase.database();
  }
} catch (err) {
  console.error('Firebase initialization warning:', err);
}

let currentDeliveryFee = (() => {
  const saved = localStorage.getItem(DELIVERY_FEE_STORAGE_KEY);
  if (saved !== null && saved !== '' && !Number.isNaN(Number(saved))) {
    return Math.max(0, Number(saved));
  }
  return DEFAULT_DELIVERY_FEE;
})();

const translations = {
  en: {
    deskMenu: 'Menu',
    deskDelivery: 'Delivery',
    deskOrders: 'My Orders',
    cartText: 'Cart',
    menuTitle: 'Navigation Menu',
    navHome: '🏠 Home',
    catShopOrders: '🛍️ Shop & Orders',
    navMenu: '🍯 Our Menu & Collection',
    navMyOrders: '📦 My Orders',
    catOrderDelivery: '🚚 Order & Delivery Info',
    navPayment: '💳 Payment Info',
    navDelivery: '📍 Delivery Areas & Charges',
    navHistory: '📜 History',
    catSupport: '🎧 Support',
    navContact: '📞 Contact & WhatsApp',
    navFacebook: '📘 Facebook',
    navInstagram: '📸 Instagram',
    settingsText: 'Settings',
    catAboutBrand: '🏷️ About The Brand',
    navStory: '📖 Our Story & Craft',
    badge: 'Authentic Bogura Heritage',
    heroTitle: 'Rooted in Tradition,<br />Crafted in Clay.',
    heroDesc:
      'Slow-baked creamy Mishti Doi set in unglazed terracotta pots for that unmistakable earthy aroma and caramelized malai crust—delivered fresh across Dhaka.',
    orderNowBtn: 'Order Now',
    exploreBtn: 'Explore Our Craft',
    collTitle: 'Our Signature Collection',
    collDesc:
      'Prepared fresh in small batches using pure cow milk and traditional clay vessels.',
    soilTitle: "Rooted in Bogura's Soil",
    soilDesc:
      'Discover why our traditional preparation makes all the difference.',
    feat1Title: 'Unglazed Terracotta',
    feat1Desc:
      'Breathable clay pots naturally absorb excess moisture, creating a thick, velvety texture and rich aroma.',
    feat2Title: '100% Pure Milk',
    feat2Desc:
      'Slow-simmered to perfection without artificial thickeners or preservatives—just pure, traditional taste.',
    feat3Title: 'Fresh Batch Delivery',
    feat3Desc:
      'Carefully packed and delivered chilled to your doorstep in Mohammadpur, Dhanmondi, and surrounding areas.',
    payTitle: '💳 Easy Payment Methods',
    payDesc:
      'You can pay securely via <strong>bKash, Nagad, Rocket</strong> or choose <strong>Cash on Delivery (COD)</strong> when your fresh batch arrives at your doorstep in Dhaka.',
    payClickHint: '▼ Click to view numbers & payment options',
    payHideHint: '▲ Click to hide numbers & payment options',
    bkashLabel: '📱 bKash (Personal)',
    nagadLabel: '📲 Nagad (Personal)',
    rocketLabel: '🚀 Rocket (Personal)',
    sendMoneyTag: 'Send Money',
    numberLabel: 'Number:',
    copyBtn: 'Copy',
    codLabel: '💵 Cash on Delivery (COD)',
    availableTag: 'Available',
    codDesc:
      'Pay in cash to the delivery rider upon receiving your order in Dhaka.',
    delTitle: '🚚 Delivery & Coverage',
    delDesc:
      'We deliver across <strong>Mohammadpur, Dhanmondi, Lalmatia</strong> and nearby Dhaka zones. Delivery charge is controlled dynamically from admin.',
    footerSub: 'Rooted in Tradition, Crafted in Clay.',
    footerNote: 'Dhaka Delivery Hotline / WhatsApp Support Available.',
    waChat: 'WhatsApp Chat',
    fbPage: 'Facebook Page',
    basketTitle: 'Your Order Basket',
    emptyCartMsg: 'Your basket is empty.',
    subtotalText: 'Subtotal',
    deliveryText: 'Dhaka Delivery',
    totalText: 'Total Payable',
    deliveryDetailsTitle: 'Delivery Details',
    firstNameLabel: 'First Name *',
    lastNameLabel: 'Last Name *',
    phoneLabel: 'Phone Number *',
    addressFieldLabel: 'Delivery Address in Dhaka *',
    firstNamePh: 'e.g., Yeamin',
    lastNamePh: 'e.g., Hossain',
    phonePh: '017XXXXXXXX',
    addressPh: 'House, Road, Block, Area (e.g., Bosila, Mohammadpur)',
    confirmOrderBtn: 'Confirm Order Now',
    addToCartBtn: '+ Add to Basket',
    myOrdersTitle: '📦 My Orders',
    historyTitle: '📜 Delivery & Order History',
    noActiveOrders:
      'No active order right now. Completed or cancelled orders appear in History.',
    noHistoryOrders: 'No delivered or cancelled order history found yet.',
    clearHistoryBtn: 'Clear History',
    orderIdLabel: 'Order ID',
    dateLabel: 'Time',
    itemsLabel: 'Items',
    totalLabel: 'Total',
    addressLabel: 'Address',
    statusPending: 'Pending',
    statusConfirmed: 'Confirmed',
    statusProcessing: 'Processing',
    statusDelivered: 'Delivered',
    statusCancelled: 'Cancelled',
  },
  bn: {
    deskMenu: 'মেনু',
    deskDelivery: 'ডেলিভারি',
    deskOrders: 'মাই অর্ডারস',
    cartText: 'কার্ট',
    menuTitle: 'নেভিগেশন মেনু',
    navHome: '🏠 হোম',
    catShopOrders: '🛍️ শপ ও অর্ডারস',
    navMenu: '🍯 আওয়ার মেনু ও কালেকশন',
    navMyOrders: '📦 মাই অর্ডারস',
    catOrderDelivery: '🚚 অর্ডার ও ডেলিভারি তথ্য',
    navPayment: '💳 পেমেন্ট তথ্য',
    navDelivery: '📍 ডেলিভারি এরিয়া ও চার্জ',
    navHistory: '📜 হিস্ট্রি',
    catSupport: '🎧 সাপোর্ট',
    navContact: '📞 কন্টাক্ট ও হোয়াটসঅ্যাপ',
    navFacebook: '📘 ফেসবুক',
    navInstagram: '📸 ইনস্টাগ্রাম',
    settingsText: 'সেটিংস',
    catAboutBrand: '🏷️ ব্র্যান্ড পরিচিতি',
    navStory: '📖 আওয়ার স্টোরি ও ক্রাফট',
    badge: 'খাঁটি বগুড়ার ঐতিহ্য',
    heroTitle: 'ঐতিহ্যের শিকড়ে,<br />মাটির তৈরি দই।',
    heroDesc:
      'অগভীর মাটির পাত্রে ধীরে ধীরে বেক করা সুস্বাদু ও মালাইদার মিষ্টি দই—যা ঢাকা শহরের যেকোনো প্রান্তে পৌঁছে দেওয়া হয় টাটকা।',
    orderNowBtn: 'এখনই অর্ডার করুন',
    exploreBtn: 'আমাদের ঐতিহ্য জানুন',
    collTitle: 'আমাদের সিগনেচার কালেকশন',
    collDesc:
      'বিশুদ্ধ গরুর দুধ ও ঐতিহবাহী মাটির পাত্রে ছোট ব্যাচে প্রতিদিন তৈরি।',
    soilTitle: 'বগুড়ার মাটির ছোঁয়া',
    soilDesc: 'জেনে নিন কেন আমাদের ঐতিহবাহী প্রণালী সবার চেয়ে আলাদা।',
    feat1Title: 'অগভীর পোড়ামাটির পাত্র',
    feat1Desc:
      'প্রাকৃতিক মাটির পাত্র অতিরিক্ত আর্দ্রতা শোষণ করে দইকে করে তোলে ঘন, তুলতুলে ও সুবাসিত।',
    feat2Title: '১০০% খাঁটি দুধ',
    feat2Desc:
      'কোনো কৃত্রিম উপাদান বা প্রিজার্ভেটিভ ছাড়া নিখাদ ও ঐতিহবাহী স্বাদের সমাহার।',
    feat3Title: 'তাজা ও দ্রুত হোম ডেলিভারি',
    feat3Desc:
      'মোহাম্মদপুর, ধানমন্ডি এবং আশেপাশের এলাকায় একদম ঠাণ্ডা ও সতেজ অবস্থায় হোম ডেলিভারি।',
    payTitle: '💳 সহজ পেমেন্ট পদ্ধতি',
    payDesc:
      'বিকাশ, নগদ, রকেটের মাধ্যমে পেমেন্ট করতে পারেন অথবা ঢাকায় ক্যাশ অন ডেলিভারি (COD) বেছে নিতে পারেন।',
    payClickHint: '▼ নম্বর ও পেমেন্ট অপশন দেখতে ক্লিক করুন',
    payHideHint: '▲ নম্বর ও পেমেন্ট অপশন লুকাতে ক্লিক করুন',
    bkashLabel: '📱 বিকাশ (পার্সোনাল)',
    nagadLabel: '📲 নগদ (পার্সোনাল)',
    rocketLabel: '🚀 রকেট (পার্সোনাল)',
    sendMoneyTag: 'সেন্ড মানি',
    numberLabel: 'নম্বর:',
    copyBtn: 'কপি',
    codLabel: '💵 ক্যাশ অন ডেলিভারি (COD)',
    availableTag: 'চালু আছে',
    codDesc: 'ঢাকায় অর্ডার হাতে পাওয়ার পর ডেলিভারি রাইডারকে ক্যাশ টাকা দিন।',
    delTitle: '🚚 ডেলিভারি ও কভারেজ',
    delDesc:
      'মোহাম্মদপুর, ধানমন্ডি, লালমাটিয়া এবং এর আশপাশে ডেলিভারি করা হয়। ডেলিভারি চার্জ অ্যাডমিন প্যানেল থেকে নিয়ন্ত্রণ করা যায়।',
    footerSub: 'ঐতিহ্যের শিকড়ে, মাটির ছোঁয়া।',
    footerNote: 'ঢাকা ডেলিভারি হটলাইন / হোয়াটসঅ্যাপ সাপোর্ট চালু আছে।',
    waChat: 'হোয়াটসঅ্যাপ চ্যাট',
    fbPage: 'ফেসবুক পেজ',
    basketTitle: 'আপনার অর্ডার কার্ট',
    emptyCartMsg: 'আপনার কার্টটি বর্তমানে খালি।',
    subtotalText: 'সাবটোটাল',
    deliveryText: 'ঢাকা ডেলিভারি',
    totalText: 'সর্বমোট প্রদেয়',
    deliveryDetailsTitle: 'ডেলিভারির বিবরণ',
    firstNameLabel: 'নামের প্রথম অংশ (First Name) *',
    lastNameLabel: 'নামের শেষ অংশ (Last Name) *',
    phoneLabel: 'মোবাইল নম্বর *',
    addressFieldLabel: 'ঢাকার পূর্ণ ঠিকানা *',
    firstNamePh: 'যেমন: ইয়ামিন',
    lastNamePh: 'যেমন: হোসাইন',
    phonePh: '017XXXXXXXX',
    addressPh: 'বাসা, রোড, ব্লক, এলাকা (যেমন: বসিলা, মোহাম্মদপুর)',
    confirmOrderBtn: 'এখনই অর্ডার কনফার্ম করুন',
    addToCartBtn: '+ কার্টে যোগ করুন',
    myOrdersTitle: '📦 মাই অর্ডারস',
    historyTitle: '📜 ডেলিভারি ও অর্ডার হিস্ট্রি',
    noActiveOrders:
      'বর্তমানে কোনো চলমান অর্ডার নেই। ডেলিভার্ড বা ক্যান্সেলড অর্ডার হিস্ট্রিতে দেখা যাবে।',
    noHistoryOrders: 'এখনো কোনো ডেলিভার্ড বা ক্যান্সেলড অর্ডার হিস্ট্রি নেই।',
    clearHistoryBtn: 'হিস্ট্রি মুছুন',
    orderIdLabel: 'অর্ডার আইডি',
    dateLabel: 'সময়',
    itemsLabel: 'পণ্যসমূহ',
    totalLabel: 'মোট বিল',
    addressLabel: 'ঠিকানা',
    statusPending: 'পেন্ডিং',
    statusConfirmed: 'কনফার্মড',
    statusProcessing: 'প্রসেসিং',
    statusDelivered: 'ডেলিভার্ড',
    statusCancelled: 'ক্যান্সেলড',
  },
};

let currentLang = localStorage.getItem('lang') === 'bn' ? 'bn' : 'en';

const FALLBACK_DOI_IMAGE =
  'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80';

const products = [
  {
    id: 1,
    nameEn: 'Shahi Dahi Sora',
    nameBn: 'শাহী দই সরা',
    weightEn: '600 gm',
    weightBn: '৬০০ গ্রাম',
    price: 460,
    descEn:
      'Rich, slow-baked Bogura sora doi with a thick caramel malai crust—pure milk and clay aroma.',
    descBn:
      'মাটির সরায় ধীর আঁচে তৈরি ঘন ও সুস্বাদু শাহী দই—খাঁটি দুধের সর ও ক্যারামেলের মিষ্টি ছোঁয়া।',
    image:
      'https://i.ibb.co.com/B5Kc6PQv/Whats-App-Image-2026-11-30-at-20-38-32.jpg',
  },
  {
    id: 2,
    nameEn: 'Special Dahi Sora',
    nameBn: 'স্পেশাল দই সরা',
    weightEn: '600 gm',
    weightBn: '৬০০ গ্রাম',
    price: 310,
    descEn:
      'Traditional Bogura special doi set in an unglazed clay sora with a caramelized malai crust.',
    descBn:
      'ঐতিহ্যবাহী অগভীর মাটির সরায় তৈরি খাঁটি বগুড়ার স্পেশাল দই ও ঘন সরের আস্তর।',
    image: 'https://i.ibb.co.com/bM8KtfKL/mishti-doi-600-jpg.jpg',
  },
  {
    id: 3,
    nameEn: 'Special Khirsha',
    nameBn: 'স্পেশাল ক্ষীরসা',
    weightEn: '750 gm',
    weightBn: '৭৫০ গ্রাম',
    price: 550,
    descEn:
      'Slow-reduced pure milk khirsha with rich Bogura texture, ideal for desserts and gifting.',
    descBn:
      'বিশুদ্ধ দুধ জ্বাল দিয়ে তৈরি ঘন ও সুস্বাদু বগুড়ার স্পেশাল ক্ষীরসা।',
    image: 'https://i.ibb.co.com/8DcwmDC4/Bogura-Special-Khirsha.jpg',
  },
  {
    id: 4,
    nameEn: 'Special Family Pot',
    nameBn: 'স্পেশাল ফ্যামিলি পট',
    weightEn: '1800 gm',
    weightBn: '১৮০০ গ্রাম',
    price: 890,
    descEn:
      'Large family-size clay pot of authentic Bogura Mishti Doi for gatherings and celebrations.',
    descBn:
      'পরিবার বা বিশেষ অনুষ্ঠানের জন্য বড় সাইজের মাটির পাত্রে খাঁটি বগুড়ার মিষ্টি দই।',
    image: 'https://i.ibb.co.com/sJsrkY1Q/Special-Doi-Family-Pot.jpg',
  },
  {
    id: 5,
    nameEn: 'Tok Dahi Plastic Pot',
    nameBn: 'টক দই (প্লাস্টিক পট)',
    weightEn: '500 gm',
    weightBn: '৫০০ গ্রাম',
    price: 250,
    descEn:
      'Fresh, natural sour yogurt in a convenient 500 gm tub for borhani, raita, and daily meals.',
    descBn:
      'বোরহানি, রায়তা বা দৈনন্দিন খাবারের জন্য ৫০০ গ্রাম পাত্রে সতেজ প্রাকৃতিক টক দই।',
    image: 'https://i.ibb.co.com/rRC0WZrp/Tok-Doi-Plastic.jpg',
  },
  {
    id: 6,
    nameEn: 'Tok Dahi Clay Pot',
    nameBn: 'টক দই (মাটির পাত্র)',
    weightEn: '1000 gm',
    weightBn: '১০০০ গ্রাম',
    price: 450,
    descEn:
      '100% pure sour yogurt set in a 1000 gm earthenware pot for rich aroma and freshness.',
    descBn: '১০০০ গ্রাম মাটির পাত্রে পাতা সতেজ ও ঘন প্রাকৃতিক টক দই।',
    image: 'https://i.ibb.co.com/gbc0n3VP/Tok-Doi-Clay-Pot.jpg',
  },
  {
    id: 7,
    nameEn: 'Cup Dahi',
    nameBn: 'কাপ দই',
    weightEn: 'x20 Cups',
    weightBn: '২০ কাপ',
    price: 800,
    descEn:
      'Pack of 20 individual serving cups of creamy Bogura doi—great for events and offices.',
    descBn:
      'ইভেন্ট, দাওয়াত বা অফিসের জন্য ২০টি আলাদা সার্ভিং কাপে সুস্বাদু দইয়ের প্যাক।',
    image: 'https://i.ibb.co.com/PvSXJvz1/Cup-Doi.jpg',
  },
];

let cart = [];

const TICKER_MESSAGES = [
  '🍯 বৃহস্পতিবারের চালান: ৩টি শাহী দই সরা (৬০০ গ্রাম) কিনলে ১টি রেগুলার স্পেশাল দই সরা ফ্রি!',
  '🚚 মোহাম্মদপুর, ধানমন্ডি ও লালমাটিয়ায় ফ্রেশ ব্যাচ ডেলিভারি চলছে',
  '💳 bKash, Nagad, Rocket ও Cash on Delivery (COD) সুবিধা চালু',
  '✨ ৭টি সিগনেচার আইটেম: শাহী দই সরা, স্পেশাল দই সরা, ক্ষীরসা, ফ্যামিলি পট, টক দই ও কাপ দই',
];

function renderLiveTicker() {
  const track = document.getElementById('tcpLiveTickerTrack');
  if (!track) return;
  const items = [...TICKER_MESSAGES, ...TICKER_MESSAGES];
  track.innerHTML = items
    .map((text) => `<span class="tcp-ticker-item">${text}</span>`)
    .join('');
}

function formatDeliveryChargeLabel(fee, lang) {
  return fee <= 0 ? (lang === 'bn' ? 'ফ্রি (৳০)' : 'Free (৳0)') : `৳${fee}`;
}

function attachDeliveryFeeListener() {
  if (!rtdb) return updateCartUI();
  rtdb.ref(FIREBASE_DELIVERY_FEE_PATH).on('value', (snap) => {
    if (snap.exists() && snap.val() !== null && snap.val() !== '') {
      const parsed = Number(snap.val());
      if (!Number.isNaN(parsed) && parsed >= 0) {
        currentDeliveryFee = parsed;
        localStorage.setItem(DELIVERY_FEE_STORAGE_KEY, String(parsed));
        updateCartUI();
      }
    } else {
      rtdb
        .ref(FIREBASE_DELIVERY_FEE_PATH)
        .set(currentDeliveryFee)
        .catch(() => {});
      updateCartUI();
    }
  });
}

const FAKE_NAME_BLOCKLIST = new Set([
  'xyz',
  'abc',
  'abcd',
  'test',
  'testing',
  'demo',
  'user',
  'admin',
  'guest',
  'name',
  'first',
  'last',
  'none',
  'null',
  'undefined',
  'asdf',
  'qwer',
  'qwerty',
  'zxcv',
  'fake',
  'sample',
  'nobody',
  'unknown',
  'aaa',
  'bbb',
  'ccc',
  'xxx',
]);

function validatePersonName(rawValue, fieldType = 'first') {
  const value = (rawValue || '').trim().replace(/\s+/g, ' ');
  const isBn = currentLang === 'bn';
  const label =
    fieldType === 'first'
      ? isBn
        ? 'নামের প্রথম অংশ'
        : 'First name'
      : isBn
      ? 'নামের শেষ অংশ'
      : 'Last name';
  if (!value)
    return {
      valid: false,
      message: isBn ? `${label} অবশ্যই লিখতে হবে।` : `${label} is required.`,
    };
  if (value.length < 2 || value.length > 35)
    return {
      valid: false,
      message: isBn
        ? `${label} কমপক্ষে ২ অক্ষরের হতে হবে।`
        : `${label} must be between 2 and 35 characters.`,
    };
  if (
    !/^[A-Za-z\u0980-\u09FF]+(?:[ .'-][A-Za-z\u0980-\u09FF]+)*$/.test(value)
  ) {
    return {
      valid: false,
      message: isBn
        ? `${label}-এ সংখ্যা বা অপ্রয়োজনীয় চিহ্ন ব্যবহার করা যাবে না।`
        : `${label} cannot contain numbers or invalid symbols.`,
    };
  }
  const normalizedLower = value
    .toLowerCase()
    .replace(/[^a-z\u0980-\u09FF]/g, '');
  if (
    FAKE_NAME_BLOCKLIST.has(normalizedLower) ||
    /^(.)\1+$/.test(normalizedLower)
  ) {
    return {
      valid: false,
      message: isBn
        ? `দয়া করে আপনার আসল ${label} লিখুন।`
        : `Please enter your real ${label.toLowerCase()}.`,
    };
  }
  return { valid: true, formatted: value };
}

const COUNTRY_PHONE_RULES = {
  '+880': {
    validate: (digits) => {
      const local11 =
        digits.length === 10 && digits.startsWith('1') ? '0' + digits : digits;
      if (!/^01[3-9]\d{8}$/.test(local11)) return null;
      const subscriber = local11.slice(3);
      if (
        /^(\d)\1{7}$/.test(subscriber) ||
        subscriber === '12345678' ||
        subscriber === '87654321'
      )
        return null;
      return `+880${local11.slice(1)}`;
    },
    hintEn: 'Enter a valid 11-digit BD mobile number (e.g., 017XXXXXXXX).',
    hintBn: 'সঠিক ১১ ডিজিটের বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।',
  },
};

function validateInternationalPhone(countryCode, rawPhone) {
  const isBn = currentLang === 'bn';
  const digitsOnly = (rawPhone || '').replace(/\D/g, '');
  if (!digitsOnly)
    return {
      valid: false,
      message: isBn
        ? 'ফোন নম্বর অবশ্যই দিতে হবে।'
        : 'Phone number is required.',
    };
  const rule = COUNTRY_PHONE_RULES[countryCode];
  if (!rule) {
    if (
      digitsOnly.length < 7 ||
      digitsOnly.length > 14 ||
      /^(\d)\1+$/.test(digitsOnly)
    ) {
      return {
        valid: false,
        message: isBn
          ? 'দয়া করে একটি বৈধ ফোন নম্বর দিন।'
          : 'Please enter a valid phone number.',
      };
    }
    return { valid: true, formatted: `${countryCode}${digitsOnly}` };
  }
  const normalized = rule.validate(digitsOnly);
  return normalized
    ? { valid: true, formatted: normalized }
    : { valid: false, message: isBn ? rule.hintBn : rule.hintEn };
}

function validateDeliveryAddress(rawAddress) {
  const isBn = currentLang === 'bn';
  const value = (rawAddress || '').trim().replace(/\s+/g, ' ');
  if (!value)
    return {
      valid: false,
      message: isBn
        ? 'ডেলিভারির পূর্ণ ঠিকানা লিখুন।'
        : 'Delivery address is required.',
    };
  if (value.length < 8)
    return {
      valid: false,
      message: isBn
        ? 'দয়া করে বাসা, রোড ও এলাকার নামসহ পূর্ণ ঠিকানা দিন।'
        : 'Please provide a complete address.',
    };
  return { valid: true, formatted: value };
}

function setFieldValidationState(inputEl, errorEl, result) {
  if (!inputEl || !errorEl) return;
  inputEl.classList.toggle('input-invalid', !result.valid);
  errorEl.textContent = result.valid ? '' : result.message;
}

function normalizeOrderStatus(rawStatus) {
  const s = String(rawStatus || 'Pending')
    .trim()
    .toLowerCase();
  if (s === 'pending') return 'Pending';
  if (s === 'processing' || s === 'in progress') return 'Processing';
  if (
    s === 'delivered' ||
    s === 'dropped off' ||
    s === 'drop off' ||
    s === 'completed'
  )
    return 'Delivered';
  if (s === 'cancelled' || s === 'canceled') return 'Cancelled';
  if (s === 'confirmed' || s === 'accepted') return 'Confirmed';
  return 'Pending';
}

function isFinalOrHistoryStatus(status) {
  const norm = normalizeOrderStatus(status);
  return norm === 'Delivered' || norm === 'Cancelled';
}

function getStatusBadgeInfo(status, t) {
  const norm = normalizeOrderStatus(status);
  if (norm === 'Pending')
    return { text: t.statusPending, cssClass: 'status-pending' };
  if (norm === 'Processing')
    return { text: t.statusProcessing, cssClass: 'status-processing' };
  if (norm === 'Delivered')
    return { text: t.statusDelivered, cssClass: 'status-delivered' };
  if (norm === 'Cancelled')
    return { text: t.statusCancelled, cssClass: 'status-cancelled' };
  return { text: t.statusConfirmed, cssClass: 'status-confirmed' };
}

function getOrderFirebaseKey(orderId) {
  return String(orderId || '').replace(/[^a-zA-Z0-9_-]/g, '_');
}

function showCustomerStatusAlert(orderId, newStatus) {
  const t = translations[currentLang] || translations.en;
  const badgeInfo = getStatusBadgeInfo(newStatus, t);
  const msgText =
    currentLang === 'bn'
      ? `অর্ডার ${orderId} এর স্ট্যাটাস আপডেট হয়েছে: ${badgeInfo.text}`
      : `Order ${orderId} status updated: ${badgeInfo.text}`;
  let banner = document.getElementById('liveOrderStatusBanner');
  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'liveOrderStatusBanner';
    banner.style.cssText =
      'position:fixed;bottom:20px;right:20px;z-index:2500;background:var(--surface,#fff);color:var(--espresso,#2f1a0f);border:1px solid var(--border,#e8dacb);border-left:4px solid var(--terracotta,#b85d3b);box-shadow:0 10px 28px rgba(0,0,0,0.16);padding:12px 16px;border-radius:10px;font-size:0.88rem;font-weight:600;max-width:340px;';
    document.body.appendChild(banner);
  }
  banner.textContent = msgText;
  banner.style.display = 'block';
  clearTimeout(window.__orderBannerTimer);
  window.__orderBannerTimer = setTimeout(() => {
    banner.style.display = 'none';
  }, 5000);
}

function syncOrderStatusLocally(orderId, nextStatus, shouldNotify = true) {
  const normalized = normalizeOrderStatus(nextStatus);
  let changed = false;
  const updated = getCustomerOrders().map((ord) => {
    if (
      ord.orderId === orderId &&
      normalizeOrderStatus(ord.status) !== normalized
    ) {
      changed = true;
      return { ...ord, status: normalized };
    }
    return ord;
  });
  if (changed) {
    localStorage.setItem(CUSTOMER_ORDERS_KEY, JSON.stringify(updated));
    updateCustomerOrderBadges();
    if (shouldNotify) showCustomerStatusAlert(orderId, normalized);
  }
}

const activeCustomerStatusListeners = new Set();

function attachRealtimeListenersForCustomerOrders() {
  if (!rtdb) return;
  getCustomerOrders().forEach((ord) => {
    if (!ord || !ord.orderId) return;
    const key = getOrderFirebaseKey(ord.orderId);
    if (activeCustomerStatusListeners.has(key)) return;
    activeCustomerStatusListeners.add(key);
    let isFirstSnapshot = true;
    rtdb.ref(`${FIREBASE_ORDER_STATUS_PATH}/${key}`).on('value', (snap) => {
      if (snap.exists() && snap.val()) {
        syncOrderStatusLocally(ord.orderId, snap.val(), !isFirstSnapshot);
        isFirstSnapshot = false;
      }
    });
  });
}

async function saveOrderToFirebaseRealtime(orderObj) {
  if (!rtdb) throw new Error('Realtime Database is not initialized');
  const initialStatus = normalizeOrderStatus(orderObj.status || 'Pending');
  const safeKey = getOrderFirebaseKey(orderObj.orderId);
  await rtdb
    .ref(`${FIREBASE_ORDERS_PATH}/${safeKey}`)
    .set({ ...orderObj, status: initialStatus, createdAt: Date.now() });
  await rtdb.ref(`${FIREBASE_ORDER_STATUS_PATH}/${safeKey}`).set(initialStatus);
}

function getCustomerOrders() {
  try {
    return JSON.parse(localStorage.getItem(CUSTOMER_ORDERS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCustomerOrder(orderObj) {
  const list = getCustomerOrders();
  list.unshift({
    ...orderObj,
    status: normalizeOrderStatus(orderObj.status || 'Pending'),
  });
  localStorage.setItem(CUSTOMER_ORDERS_KEY, JSON.stringify(list));
  updateCustomerOrderBadges();
  attachRealtimeListenersForCustomerOrders();
}

function clearCustomerOrdersHistory() {
  const remaining = getCustomerOrders().filter(
    (ord) => !isFinalOrHistoryStatus(ord.status)
  );
  localStorage.setItem(CUSTOMER_ORDERS_KEY, JSON.stringify(remaining));
  updateCustomerOrderBadges();
  const titleEl = document.getElementById('customerOrdersTitle');
  const bodyEl = document.getElementById('customerOrdersBody');
  if (titleEl && bodyEl)
    window.renderCustomerOrdersView('history', titleEl, bodyEl, currentLang);
}

function updateCustomerOrderBadges() {
  const orders = getCustomerOrders();
  const activeCount = String(
    orders.filter((ord) => !isFinalOrHistoryStatus(ord.status)).length
  );
  const historyCount = String(
    orders.filter((ord) => isFinalOrHistoryStatus(ord.status)).length
  );
  const a1 = document.getElementById('activeOrdersCount');
  const a2 = document.getElementById('desktopActiveOrdersCount');
  const h1 = document.getElementById('historyOrdersCount');
  if (a1) a1.textContent = activeCount;
  if (a2) a2.textContent = activeCount;
  if (h1) h1.textContent = historyCount;
}

function renderOrderCardHtml(order, t) {
  const badgeInfo = getStatusBadgeInfo(order.status, t);
  const itemsText = Array.isArray(order.items)
    ? order.items.map((i) => `${i.name} × ${i.qty}`).join(', ')
    : '-';
  return `
    <div class="order-record-card">
      <div class="order-record-top">
        <strong style="color: var(--terracotta);">${t.orderIdLabel}: ${order.orderId}</strong>
        <span class="order-status-badge ${badgeInfo.cssClass}">${badgeInfo.text}</span>
      </div>
      <p style="margin-bottom:4px;"><strong>${t.itemsLabel}:</strong> ${itemsText}</p>
      <p style="margin-bottom:4px;"><strong>${t.totalLabel}:</strong> ৳${order.total}</p>
      <p style="margin-bottom:4px;"><strong>${t.addressLabel}:</strong> ${order.address}</p>
      <p style="font-size:0.8rem;color:var(--text-muted);"><strong>${t.dateLabel}:</strong> ${order.date}</p>
    </div>
  `;
}

window.renderCustomerOrdersView = function (mode, titleEl, bodyEl, lang) {
  const t = translations[lang || currentLang] || translations.en;
  const modal = document.getElementById('customerOrdersModal');
  if (modal) modal.dataset.currentMode = mode;
  const orders = getCustomerOrders();
  if (mode === 'history') {
    titleEl.textContent = t.historyTitle;
    const historyOrders = orders.filter((ord) =>
      isFinalOrHistoryStatus(ord.status)
    );
    bodyEl.innerHTML = historyOrders.length
      ? `${historyOrders
          .map((o) => renderOrderCardHtml(o, t))
          .join(
            ''
          )}<button type="button" class="btn-secondary full-width" style="margin-top:8px;" onclick="clearCustomerOrdersHistory()">${
          t.clearHistoryBtn
        }</button>`
      : `<p style="color:var(--text-muted);">${t.noHistoryOrders}</p>`;
  } else {
    titleEl.textContent = t.myOrdersTitle;
    const activeOrders = orders.filter(
      (ord) => !isFinalOrHistoryStatus(ord.status)
    );
    bodyEl.innerHTML = activeOrders.length
      ? activeOrders.map((o) => renderOrderCardHtml(o, t)).join('')
      : `<p style="color:var(--text-muted);">${t.noActiveOrders}</p>`;
  }
};

function renderProducts() {
  const productGrid = document.getElementById('productGrid');
  if (!productGrid) return;
  productGrid.innerHTML = '';
  const btnText = translations[currentLang].addToCartBtn;
  products.forEach((product) => {
    const name = currentLang === 'bn' ? product.nameBn : product.nameEn;
    const weight = currentLang === 'bn' ? product.weightBn : product.weightEn;
    const desc = currentLang === 'bn' ? product.descBn : product.descEn;
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${product.image}" alt="${name}" onerror="this.src='${FALLBACK_DOI_IMAGE}'" />
      <div class="product-info">
        <div>
          <div class="product-weight">${weight}</div>
          <h3>${name}</h3>
          <p class="product-desc">${desc}</p>
        </div>
        <div class="product-bottom">
          <span class="price">৳${product.price}</span>
          <button type="button" class="add-btn" onclick="addToCart(${product.id})">${btnText}</button>
        </div>
      </div>
    `;
    productGrid.appendChild(card);
  });
}

function refreshPaymentToggleHint() {
  const hintEl = document.getElementById('paymentToggleHint');
  const box = document.getElementById('easyPaymentBox');
  const t = translations[currentLang] || translations.en;
  if (hintEl)
    hintEl.textContent = box?.classList.contains('open')
      ? t.payHideHint
      : t.payClickHint;
}
window.refreshPaymentToggleHint = refreshPaymentToggleHint;

function changeLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  const t = translations[lang];
  ['enLangBtn', 'desktopEnLangBtn'].forEach((id) =>
    document.getElementById(id)?.classList.toggle('active', lang === 'en')
  );
  ['bnLangBtn', 'desktopBnLangBtn'].forEach((id) =>
    document.getElementById(id)?.classList.toggle('active', lang === 'bn')
  );
  document.querySelectorAll('[data-translate]').forEach((el) => {
    const key = el.getAttribute('data-translate');
    if (key === 'payClickHint') refreshPaymentToggleHint();
    else if (t[key]) el.innerHTML = t[key];
  });
  document.querySelectorAll('[data-translate-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-translate-placeholder');
    if (t[key]) el.placeholder = t[key];
  });
  renderLiveTicker();
  renderProducts();
  updateCartUI();
  updateCustomerOrderBadges();
}

function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.documentElement.setAttribute(
    'data-theme',
    isDark ? 'dark' : 'light'
  );
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  const toggle = document.getElementById('darkModeToggle');
  if (toggle) toggle.checked = isDark;
  const btn = document.getElementById('desktopThemeBtn');
  if (btn) btn.textContent = isDark ? '☀️' : '🌙';
}

document
  .getElementById('darkModeToggle')
  ?.addEventListener('change', function () {
    applyTheme(this.checked ? 'dark' : 'light');
  });
document
  .getElementById('desktopThemeBtn')
  ?.addEventListener('click', function () {
    applyTheme(
      document.documentElement.getAttribute('data-theme') === 'dark'
        ? 'light'
        : 'dark'
    );
  });

function addToCart(productId) {
  const item = products.find((p) => p.id === productId);
  if (!item) return;
  const existing = cart.find((c) => c.id === productId);
  if (existing) existing.qty += 1;
  else cart.push({ ...item, qty: 1 });
  updateCartUI();
  openCart();
}

function addShahiComboToCart() {
  const shahi = products.find((p) => p.id === 1);
  if (!shahi) return;
  const existing = cart.find((c) => c.id === 1);
  if (existing) existing.qty += 3;
  else cart.push({ ...shahi, qty: 3 });
  updateCartUI();
  openCart();
}

function changeQty(productId, delta) {
  const idx = cart.findIndex((c) => c.id === productId);
  if (idx > -1) {
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
  }
  updateCartUI();
}

function updateCartUI() {
  const cartItemsEl = document.getElementById('cartItems');
  const cartCountEl = document.getElementById('cartCount');
  const subtotalEl = document.getElementById('subtotalText');
  const deliveryEl = document.getElementById('deliveryFeeText');
  const totalEl = document.getElementById('totalText');
  const t = translations[currentLang];

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const activeFee = subtotal > 0 ? currentDeliveryFee : 0;

  if (cartCountEl) cartCountEl.textContent = totalCount;
  if (subtotalEl) subtotalEl.textContent = `৳${subtotal}`;
  if (deliveryEl)
    deliveryEl.textContent = formatDeliveryChargeLabel(
      currentDeliveryFee,
      currentLang
    );
  if (totalEl)
    totalEl.textContent = `৳${
      subtotal > 0 ? subtotal + activeFee : currentDeliveryFee
    }`;

  if (!cartItemsEl) return;
  if (!cart.length) {
    cartItemsEl.innerHTML = `<p class="empty-msg">${t.emptyCartMsg}</p>`;
    return;
  }
  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item">
      <div>
        <strong>${
          currentLang === 'bn' ? item.nameBn : item.nameEn
        }</strong><br />
        <small>${currentLang === 'bn' ? item.weightBn : item.weightEn} — ৳${
        item.price * item.qty
      }</small>
      </div>
      <div class="qty-controls">
        <button type="button" onclick="changeQty(${item.id}, -1)">-</button>
        <span>${item.qty}</span>
        <button type="button" onclick="changeQty(${item.id}, 1)">+</button>
      </div>
    </div>
  `
    )
    .join('');
}

const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
function openCart() {
  cartDrawer?.classList.add('open');
  cartOverlay?.classList.add('open');
}
function closeCart() {
  cartDrawer?.classList.remove('open');
  cartOverlay?.classList.remove('open');
}
document.getElementById('openCartBtn')?.addEventListener('click', openCart);
document.getElementById('closeCartBtn')?.addEventListener('click', closeCart);
cartOverlay?.addEventListener('click', closeCart);

const sideMenuDrawer = document.getElementById('sideMenuDrawer');
const sideMenuOverlay = document.getElementById('sideMenuOverlay');
function openSideMenu() {
  sideMenuDrawer?.classList.add('open');
  sideMenuOverlay?.classList.add('open');
}
function closeSideMenu() {
  sideMenuDrawer?.classList.remove('open');
  sideMenuOverlay?.classList.remove('open');
}
document.getElementById('openMenuBtn')?.addEventListener('click', openSideMenu);
document
  .getElementById('closeMenuBtn')
  ?.addEventListener('click', closeSideMenu);
sideMenuOverlay?.addEventListener('click', closeSideMenu);

window.addEventListener('DOMContentLoaded', () => {
  applyTheme(localStorage.getItem('theme') || 'light');
  renderLiveTicker();
  renderProducts();
  changeLanguage(currentLang);
  updateCustomerOrderBadges();
  attachRealtimeListenersForCustomerOrders();
  attachDeliveryFeeListener();
});

document
  .getElementById('checkoutForm')
  ?.addEventListener('submit', async function (e) {
    e.preventDefault();
    if (!cart.length) {
      alert(
        currentLang === 'bn'
          ? 'দয়া করে কার্টে অন্তত একটি পণ্য যোগ করুন।'
          : 'Please add at least one item to your basket first.'
      );
      return;
    }

    const firstNameInput = document.getElementById('custFirstName');
    const lastNameInput = document.getElementById('custLastName');
    const countrySelect = document.getElementById('countryCodeSelect');
    const phoneInput = document.getElementById('custPhone');
    const addressInput = document.getElementById('custAddress');

    const firstRes = validatePersonName(firstNameInput.value, 'first');
    const lastRes = validatePersonName(lastNameInput.value, 'last');
    const phoneRes = validateInternationalPhone(
      countrySelect?.value || '+880',
      phoneInput.value
    );
    const addrRes = validateDeliveryAddress(addressInput.value);

    setFieldValidationState(
      firstNameInput,
      document.getElementById('firstNameError'),
      firstRes
    );
    setFieldValidationState(
      lastNameInput,
      document.getElementById('lastNameError'),
      lastRes
    );
    setFieldValidationState(
      phoneInput,
      document.getElementById('phoneError'),
      phoneRes
    );
    setFieldValidationState(
      addressInput,
      document.getElementById('addressError'),
      addrRes
    );

    if (!firstRes.valid || !lastRes.valid || !phoneRes.valid || !addrRes.valid)
      return;

    const fullName = `${firstRes.formatted} ${lastRes.formatted}`;
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const total = subtotal + currentDeliveryFee;
    const orderId = `#TCP-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder = {
      orderId,
      firstName: firstRes.formatted,
      lastName: lastRes.formatted,
      name: fullName,
      countryCode: countrySelect?.value || '+880',
      phone: phoneRes.formatted,
      address: addrRes.formatted,
      items: cart.map((item) => ({
        name: currentLang === 'bn' ? item.nameBn : item.nameEn,
        qty: item.qty,
      })),
      deliveryFee: currentDeliveryFee,
      total,
      status: 'Pending',
      date: new Date().toLocaleString(),
    };

    try {
      await saveOrderToFirebaseRealtime(newOrder);
    } catch (err) {
      console.error('Could not push order to Realtime Database:', err);
    }

    saveCustomerOrder(newOrder);

    document.getElementById('modalOrderId').textContent = orderId;
    document.getElementById('modalCustName').textContent = fullName;
    document.getElementById('modalCustPhone').textContent = phoneRes.formatted;
    document.getElementById('modalCustAddress').textContent = addrRes.formatted;
    document.getElementById('modalTotalAmount').textContent = `৳${total}`;

    closeCart();
    document.getElementById('successModal').style.display = 'block';
    document.getElementById('successModalOverlay').style.display = 'block';

    cart = [];
    updateCartUI();
    this.reset();
  });

function closeSuccessModal() {
  document.getElementById('successModal').style.display = 'none';
  document.getElementById('successModalOverlay').style.display = 'none';
}
document
  .getElementById('successModalOverlay')
  ?.addEventListener('click', closeSuccessModal);
