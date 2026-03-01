import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import AIStylist from './components/AIStylist';
import { products, Product } from './data/products';

interface CartItem extends Product {
  quantity: number;
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'All' | 'টেক' | 'লাইফস্টাইল' | 'পোশাক'>('All');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return products;
    return products.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header cartCount={cartItems.reduce((s, i) => s + i.quantity, 0)} onOpenCart={() => setIsCartOpen(true)} />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[80vh] flex items-center overflow-hidden bg-brand-bg text-white">
          <div className="absolute inset-0">
            <img 
              src="https://input_file_1.png" 
              alt="Aura Bazar Banner" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <div className="relative max-w-7xl mx-auto px-6 w-full">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl space-y-8"
            >
              <div className="space-y-2">
                <p className="text-brand-accent font-mono text-sm tracking-[0.3em] uppercase">বসন্ত কালেকশন ২০২৬</p>
                <h1 className="text-7xl md:text-8xl font-serif leading-[0.9] tracking-tighter">
                  আপনার জীবনকে <br />
                  <span className="italic text-brand-paper/80">উন্নত করুন।</span>
                </h1>
              </div>
              <p className="text-xl text-brand-paper/60 font-light leading-relaxed max-w-lg">
                আপনার আধুনিক জীবনযাত্রার সাথে সামঞ্জস্যপূর্ণ প্রিমিয়াম টেক এবং লাইফস্টাইল এসেনশিয়ালসের একটি কিউরেটেড সংগ্রহ আবিষ্কার করুন।
              </p>
              <div className="flex items-center gap-6">
                <button className="bg-brand-accent text-white px-8 py-4 rounded-2xl font-medium flex items-center gap-2 hover:bg-white hover:text-brand-bg transition-all group">
                  কালেকশন দেখুন
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="text-brand-paper/80 hover:text-white transition-colors flex items-center gap-2">
                  <span className="w-12 h-[1px] bg-current" />
                  লুকবুক দেখুন
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Shop Section */}
        <section className="max-w-7xl mx-auto px-6 py-24 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-serif">কিউরেটেড এসেনশিয়ালস</h2>
              <p className="text-brand-bg/60 max-w-md">
                নান্দনিক উৎকর্ষ এবং কার্যকরী সূক্ষ্মতার সমন্বয়ে চিন্তাশীলভাবে নির্বাচিত পণ্য।
              </p>
            </div>
            
            <div className="flex items-center gap-2 p-1 bg-black/5 rounded-2xl">
              {['All', 'টেক', 'লাইফস্টাইল', 'পোশাক'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat as any)}
                  className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    activeCategory === cat 
                      ? 'bg-white text-brand-bg shadow-sm' 
                      : 'text-brand-bg/40 hover:text-brand-bg'
                  }`}
                >
                  {cat === 'All' ? 'সব' : cat}
                </button>
              ))}
            </div>
          </div>

          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                  onViewDetails={() => {}}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* AI Banner */}
        <section className="max-w-7xl mx-auto px-6 pb-24">
          <div className="bg-brand-bg rounded-[2.5rem] p-12 md:p-20 relative overflow-hidden text-white">
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-l from-brand-accent/40 to-transparent" />
              <Sparkles className="w-full h-full p-20 text-brand-accent" />
            </div>
            
            <div className="relative max-w-xl space-y-8">
              <div className="p-3 bg-brand-accent/20 rounded-2xl w-fit">
                <Sparkles className="w-6 h-6 text-brand-accent" />
              </div>
              <h2 className="text-4xl md:text-5xl font-serif leading-tight">
                সিদ্ধান্ত নিতে পারছেন না? <br />
                আমাদের <span className="italic text-brand-accent">এআই স্টাইলিস্ট</span>-এর সাহায্য নিন।
              </h2>
              <p className="text-brand-paper/60 text-lg leading-relaxed">
                আপনার নিজস্ব স্টাইল এবং প্রয়োজন অনুযায়ী ব্যক্তিগত পরামর্শ পান। আমাদের এআই আমাদের সংগ্রহের সূক্ষ্মতা বোঝে।
              </p>
              <button 
                onClick={() => {}} // This is handled by the fixed AIStylist component
                className="bg-white text-brand-bg px-8 py-4 rounded-2xl font-medium hover:bg-brand-accent hover:text-white transition-all"
              >
                পরামর্শ শুরু করুন
              </button>
            </div>
          </div>
        </section>
        {/* Terms and Conditions Section */}
        <section className="max-w-7xl mx-auto px-6 py-24 border-t border-black/5">
          <div className="max-w-3xl space-y-8">
            <h2 className="text-3xl font-serif">শর্তাবলী (Terms & Conditions)</h2>
            <div className="space-y-4 text-brand-bg/70 leading-relaxed">
              <p>১. অর্ডার নিশ্চিত করতে আপনার নাম, ঠিকানা এবং ফোন নম্বর প্রদান করুন।</p>
              <p>২. ডেলিভারি চার্জ ঢাকার ভেতরে ৮০ টাকা এবং ঢাকার বাইরে ১৫০ টাকা।</p>
              <p>৩. পণ্য হাতে পাওয়ার পর চেক করে পেমেন্ট করার সুযোগ রয়েছে।</p>
              <p>৪. সাইজ বা কালার পরিবর্তনের ক্ষেত্রে ডেলিভারি ম্যান থাকা অবস্থায় জানাতে হবে।</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-black/5 py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <a href="/" className="flex items-center gap-2">
              <span className="font-serif text-2xl font-bold tracking-tighter">AURA BAZAR</span>
              <div className="w-1.5 h-1.5 bg-brand-accent rounded-full mt-2" />
            </a>
            <p className="text-sm text-brand-bg/60 leading-relaxed whitespace-pre-line">
              Best Quality (Quality You Can Trust)✅
              Unique Gadgets🛒
              Football Jersey Available 😍
              Delivery All Over Bangladesh 🚚
            </p>
          </div>
          
          <div>
            <h4 className="font-serif text-lg mb-6">শপ</h4>
            <ul className="space-y-4 text-sm text-brand-bg/60">
              <li><a href="#" className="hover:text-brand-accent transition-colors">নতুন আগমন</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">সেরা বিক্রেতা</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">কালেকশন</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">গিফট কার্ড</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6">সোশ্যাল অ্যাকাউন্টস</h4>
            <ul className="space-y-4 text-sm text-brand-bg/60">
              <li><a href="https://www.facebook.com/aurabazar69" target="_blank" rel="noopener noreferrer" className="hover:text-brand-accent transition-colors">Facebook</a></li>
              <li><a href="https://www.instagram.com/the_aura_bazar?igsh=M3FwNzIxd3lmemlx" target="_blank" rel="noopener noreferrer" className="hover:text-brand-accent transition-colors">Instagram</a></li>
              <li><a href="https://www.tiktok.com/@aura_bazar0?_r=1&_t=ZS-94IxkRfYc5d" target="_blank" rel="noopener noreferrer" className="hover:text-brand-accent transition-colors">TikTok</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6">নিউজলেটার</h4>
            <p className="text-sm text-brand-bg/60 mb-6">এক্সক্লুসিভ আর্লি অ্যাক্সেস এবং গল্পের জন্য আমাদের সার্কেলে যোগ দিন।</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="ইমেইল ঠিকানা" 
                className="flex-1 bg-black/5 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-brand-accent transition-all"
              />
              <button className="bg-brand-bg text-white px-4 py-3 rounded-xl hover:bg-brand-accent transition-colors">
                যোগ দিন
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-brand-bg/40 font-bold">
          <p>© ২০২৬ Aura Bazar. সর্বস্বত্ব সংরক্ষিত।</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-brand-bg transition-colors">প্রাইভেসি পলিসি</a>
            <a href="#" className="hover:text-brand-bg transition-colors">ব্যবহারের শর্তাবলী</a>
          </div>
        </div>
      </footer>

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
      />
      
      <AIStylist />
    </div>
  );
}
