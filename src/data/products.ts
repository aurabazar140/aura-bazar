export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'টেক' | 'লাইফস্টাইল' | 'পোশাক';
  image: string;
  features: string[];
}

export const products: Product[] = [
  {
    id: '1',
    name: 'অরা নয়েজ-ক্যান্সেলিং হেডফোন',
    price: 34900,
    description: 'ইন্ডাস্ট্রি-লিডিং নয়েজ ক্যান্সেলেশন এবং ৪০ ঘণ্টা ব্যাটারি লাইফ সহ ইমারসিভ সাউন্ড।',
    category: 'টেক',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
    features: ['অ্যাক্টিভ নয়েজ ক্যান্সেলেশন', 'স্পেশাল অডিও', '৪০ ঘণ্টা ব্যাটারি', 'ইউএসবি-সি চার্জিং']
  },
  {
    id: '2',
    name: 'মিনিমালিস্ট লেদার ব্যাকপ্যাক',
    price: 18900,
    description: 'প্রিমিয়াম ফুল-গ্রেইন লেদার থেকে হাতে তৈরি, আধুনিক পেশাদারদের জন্য ডিজাইন করা।',
    category: 'লাইফস্টাইল',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800',
    features: ['ফুল-গ্রেইন লেদার', '১৫" ল্যাপটপ স্লিভ', 'জলরোধী', 'লাইফটাইম ওয়ারেন্টি']
  },
  {
    id: '3',
    name: 'স্মার্ট অ্যাম্বিয়েন্ট ল্যাম্প',
    price: 12900,
    description: 'উন্নত ঘুম এবং ফোকাসের জন্য আপনার সার্কাডিয়ান রিদমের সাথে আপনার ঘরের আলো সিঙ্ক্রোনাইজ করুন।',
    category: 'টেক',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=800',
    features: ['RGBW সাপোর্ট', 'অ্যাপ কন্ট্রোল', 'সার্কাডিয়ান সিঙ্ক', 'ভয়েস অ্যাসিস্ট্যান্ট রেডি']
  },
  {
    id: '4',
    name: 'মেরিনো উল পারফরম্যান্স টি-শার্ট',
    price: 7500,
    description: 'দুর্গন্ধ-প্রতিরোধী, তাপমাত্রা-নিয়ন্ত্রণকারী এবং সারাদিনের আরামের জন্য অবিশ্বাস্যভাবে নরম।',
    category: 'পোশাক',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800',
    features: ['১০০% মেরিনো উল', 'দুর্গন্ধ প্রতিরোধী', 'শ্বাসযোগ্য', 'টেকসই']
  },
  {
    id: '5',
    name: 'মেকানিক্যাল কিপ্যাড প্রো',
    price: 15900,
    description: 'হট-সোয়াপবল সুইচ এবং কাস্টমাইজযোগ্য আরজিবি লাইটিং সহ কমপ্যাক্ট ৬৫% লেআউট।',
    category: 'টেক',
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=800',
    features: ['হট-সোয়াপবল', 'গ্যাটেরন ব্রাউন সুইচ', 'অ্যালুমিনিয়াম ফ্রেম', 'ওয়্যারলেস/ওয়্যারড']
  },
  {
    id: '6',
    name: 'সেরামিক পোর-ওভার সেট',
    price: 6500,
    description: 'এই কারুকার্যময় সেরামিক কফি ব্রিউইং কিট দিয়ে আপনার সকালের অভ্যাসকে উন্নত করুন।',
    category: 'লাইফস্টাইল',
    image: 'https://images.unsplash.com/photo-1544787210-228394c3d3e2?auto=format&fit=crop&q=80&w=800',
    features: ['কারুকার্যময় সেরামিক', 'তাপ ধরে রাখা', 'ডিশওয়াশার সেফ', 'ফিল্টার অন্তর্ভুক্ত']
  },
  {
    id: '7',
    name: 'HOCO EQ27 AI Air Bud',
    price: 1500,
    description: 'AI+ ট্রান্সলেশন, ANC+ENC নয়েজ ক্যান্সেলেশন সহ উন্নত মানের ইয়ারবাডস। ৭ ঘণ্টা ব্যাটারি লাইফ।',
    category: 'টেক',
    image: 'https://input_file_9.png',
    features: ['AI+ Translation', 'ANC+ENC Noise Cancellation', '7h Battery Life', '4-mic Clear Call']
  },
  {
    id: '8',
    name: 'Portugal Player Edition Jersey (Ronaldo)',
    price: 1200,
    description: 'পর্তুগাল প্লেয়ার এডিশন জার্সি - রোনালদো ৭। প্রিমিয়াম কোয়ালিটি ফেব্রিক এবং অরিজিনাল ডিজাইন।',
    category: 'পোশাক',
    image: 'https://input_file_14.png',
    features: ['Player Edition', 'Breathable Fabric', 'Ronaldo 7', 'Premium Quality']
  },
  {
    id: '9',
    name: 'Emporio Armani Chronograph Blue & Gold',
    price: 4500,
    description: 'বিলাসবহুল ব্লু এবং গোল্ড কম্বিনেশন ক্রোনোগ্রাফ ঘড়ি। প্রিমিয়াম কোয়ালিটি।',
    category: 'লাইফস্টাইল',
    image: 'https://input_file_2.png',
    features: ['Chronograph', 'Stainless Steel', 'Water Resistant', 'Luxury Box Included']
  },
  {
    id: '10',
    name: 'Emporio Armani Matte Black Edition',
    price: 4200,
    description: 'স্টাইলিশ ম্যাট ব্ল্যাক ফিনিশ ক্রোনোগ্রাফ ঘড়ি। আধুনিক ডিজাইনের সেরা পছন্দ।',
    category: 'লাইফস্টাইল',
    image: 'https://input_file_3.png',
    features: ['Matte Finish', 'Chronograph', 'Date Display', 'Premium Build']
  },
  {
    id: '11',
    name: 'Electric Grinder NM-8800',
    price: 1800,
    description: '৯৫০ ওয়াট শক্তিশালী ইলেকট্রিক গ্রাইন্ডার। কফি, মশলা এবং বাদাম গ্রাইন্ড করার জন্য উপযুক্ত।',
    category: 'টেক',
    image: 'https://input_file_4.png',
    features: ['950W Power', 'Stainless Steel Blade', 'Easy to Clean', 'Multi-purpose']
  },
  {
    id: '12',
    name: 'Pink Arabic Dial Luxury Watch',
    price: 2500,
    description: 'আরবি সংখ্যা সম্বলিত আকর্ষণীয় পিঙ্ক ডায়াল ঘড়ি। মেয়েদের জন্য চমৎকার উপহার।',
    category: 'লাইফস্টাইল',
    image: 'https://input_file_5.png',
    features: ['Arabic Numerals', 'Pink Aesthetic', 'Gift Box Included', 'Elegant Design']
  },
  {
    id: '13',
    name: '3D Moon Lamp with Stand',
    price: 1500,
    description: 'আপনার ঘরকে মায়াবী আলোয় ভরিয়ে দিতে ৩ডি মুন ল্যাম্প। রিচার্জেবল এবং টাচ কন্ট্রোল।',
    category: 'লাইফস্টাইল',
    image: 'https://input_file_6.png',
    features: ['3D Printed', 'Touch Control', 'Rechargeable', 'Wooden Stand']
  },
  {
    id: '14',
    name: 'Black Arabic Dial Classic Watch',
    price: 2200,
    description: 'ক্লাসিক ব্ল্যাক ডায়াল এবং গোল্ডেন আরবি সংখ্যার চমৎকার কম্বিনেশন।',
    category: 'লাইফস্টাইল',
    image: 'https://input_file_7.png',
    features: ['Arabic Numerals', 'Matte Black Case', 'Durable Strap', 'Minimalist']
  },
  {
    id: '15',
    name: 'Rolex GMT-Master II Style Luxury',
    price: 5500,
    description: 'বিখ্যাত জিএমটি মাস্টার স্টাইল লাক্সারি ঘড়ি। ব্লু এবং ব্ল্যাক বেজেল।',
    category: 'লাইফস্টাইল',
    image: 'https://input_file_8.png',
    features: ['GMT Function', 'Ceramic Bezel', 'Automatic Movement', 'Stainless Steel']
  },
  {
    id: '16',
    name: 'Pink Smartwatch Series',
    price: 2800,
    description: 'মেয়েদের জন্য বিশেষ স্মার্টওয়াচ। হেলথ ট্র্যাকিং এবং কলিং ফিচার সমৃদ্ধ।',
    category: 'টেক',
    image: 'https://input_file_10.png',
    features: ['Bluetooth Calling', 'Heart Rate Monitor', 'Custom Watch Faces', 'Long Battery']
  },
  {
    id: '17',
    name: 'Y80 Ultra Smartwatch Set',
    price: 3200,
    description: '৮টি আলাদা স্ট্র্যাপ সহ আল্ট্রা স্মার্টওয়াচ সেট। জার্মানি এডিশন।',
    category: 'টেক',
    image: 'https://input_file_11.png',
    features: ['8 Straps Included', 'Ultra Design', 'Full Touch Screen', 'Wireless Charging']
  },
  {
    id: '18',
    name: 'Sona Gold Ladies Watch',
    price: 2400,
    description: 'বিলাসবহুল গোল্ডেন চেইন ঘড়ি। আভিজাত্য এবং সৌন্দর্যের প্রতীক।',
    category: 'লাইফস্টাইল',
    image: 'https://input_file_12.png',
    features: ['Gold Plated', 'Jewelry Clasp', 'Slim Design', 'Premium Finish']
  },
  {
    id: '19',
    name: 'OLEVS Luxury Skeleton Watch',
    price: 4800,
    description: 'অটোমেটিক স্কেলিটন মেকানিক্যাল ঘড়ি। ঘড়ির ভেতরের কারুকার্য দেখার সুযোগ।',
    category: 'লাইফস্টাইল',
    image: 'https://input_file_13.png',
    features: ['Skeleton Design', 'Automatic Movement', 'Luminous Hands', 'Luxury Box']
  },
  {
    id: '20',
    name: 'T900 Ultra 2 Big Smartwatch',
    price: 2500,
    description: 'বিশাল স্ক্রিন এবং উন্নত সেন্সর সহ টি৯০০ আল্ট্রা ২ স্মার্টওয়াচ।',
    category: 'টেক',
    image: 'https://input_file_15.png',
    features: ['Big Display', 'IP67 Waterproof', 'Sports Modes', 'Sleep Tracker']
  },
  {
    id: '21',
    name: 'Poedagar Emerald Green Watch',
    price: 3200,
    description: 'পান্না সবুজ ডায়াল এবং গোল্ডেন চেইনের রাজকীয় ঘড়ি।',
    category: 'লাইফস্টাইল',
    image: 'https://input_file_16.png',
    features: ['Emerald Green Dial', 'Date & Day Display', 'Luminous', 'Stainless Steel']
  },
  {
    id: '22',
    name: 'Ultra Series White Smartwatch',
    price: 2200,
    description: 'মিনিমালিস্ট হোয়াইট ডিজাইনের আল্ট্রা স্মার্টওয়াচ। সব ধরনের পোশাকের সাথে মানানসই।',
    category: 'টেক',
    image: 'https://input_file_17.png',
    features: ['White Aesthetic', 'Full Screen', 'Health Monitoring', 'Fast Charging']
  },
  {
    id: '23',
    name: 'Aura Minimalist Desk Lamp',
    price: 1500,
    description: 'আধুনিক এবং মার্জিত ডিজাইনের ডেস্ক ল্যাম্প। পড়ার ঘরের সৌন্দর্য বাড়াতে অনন্য।',
    category: 'লাইফস্টাইল',
    image: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=800',
    features: ['Adjustable Brightness', 'Eye Protection', 'Modern Design', 'Energy Saving']
  },
  {
    id: '24',
    name: 'Mohnaz Navy Blue Embroidered Anarkali',
    price: 3500,
    description: 'বিলাসবহুল নেভি ব্লু আনারকলি স্যুট। জমকালো গোল্ডেন এমব্রয়ডারি কাজ করা।',
    category: 'পোশাক',
    image: 'https://input_file_18.png',
    features: ['Premium Georgette', 'Heavy Embroidery', 'Dupatta Included', 'Party Wear']
  },
  {
    id: '25',
    name: 'Mohnaz Black Gold Anarkali Suit',
    price: 3500,
    description: 'আভিজাত্যপূর্ণ কালো আনারকলি স্যুট। নিখুঁত গোল্ডেন সুতার কাজ।',
    category: 'পোশাক',
    image: 'https://input_file_19.png',
    features: ['Elegant Black', 'Gold Thread Work', 'Full Length', 'Traditional']
  },
  {
    id: '26',
    name: 'Mohnaz Dark Green Party Anarkali',
    price: 3500,
    description: 'গাঢ় সবুজ রঙের আকর্ষণীয় আনারকলি স্যুট। যেকোনো অনুষ্ঠানের জন্য মানানসই।',
    category: 'পোশাক',
    image: 'https://input_file_20.png',
    features: ['Deep Green', 'Intricate Design', 'Comfortable Fit', 'Festive']
  },
  {
    id: '27',
    name: 'Mohnaz Black Sharara Suit Set',
    price: 3800,
    description: 'স্টাইলিশ ব্ল্যাক শারারা স্যুট। আধুনিক এবং ঐতিহ্যের চমৎকার সমন্বয়।',
    category: 'পোশাক',
    image: 'https://input_file_21.png',
    features: ['Sharara Style', 'Hand Work', 'Trendy', 'Soft Fabric']
  },
  {
    id: '28',
    name: 'Olive Green Printed Tote Bag',
    price: 850,
    description: 'মিনিমালিস্ট অলিভ গ্রিন টোট ব্যাগ। সুন্দর ইলাস্ট্রেশন প্রিন্ট করা।',
    category: 'লাইফস্টাইল',
    image: 'https://input_file_22.png',
    features: ['Canvas Material', 'Durable Straps', 'Spacious', 'Eco-friendly']
  },
  {
    id: '29',
    name: 'White Floral Embroidered Saree',
    price: 4500,
    description: 'সাদা রঙের আভিজাত্যপূর্ণ শাড়ি। গোলাপি ফুলের এমব্রয়ডারি কাজ করা।',
    category: 'পোশাক',
    image: 'https://input_file_23.png',
    features: ['Floral Work', 'Lightweight', 'Elegant Look', 'Blouse Piece Included']
  }
];
