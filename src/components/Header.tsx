import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Search, Menu, User } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

export default function Header({ cartCount, onOpenCart }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-brand-paper/80 backdrop-blur-md border-bottom border-black/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <button className="lg:hidden p-2">
            <Menu className="w-6 h-6" />
          </button>
          <a href="/" className="flex items-center gap-2">
            <span className="font-serif text-2xl font-bold tracking-tighter">AURA BAZAR</span>
            <div className="w-1.5 h-1.5 bg-brand-accent rounded-full mt-2" />
          </a>
          <nav className="hidden lg:flex items-center gap-6">
            {['শপ', 'কালেকশন', 'জার্নাল', 'আমাদের সম্পর্কে'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-brand-bg/60 hover:text-brand-bg transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center bg-black/5 px-4 py-2 rounded-full border border-transparent focus-within:border-brand-accent/30 transition-all">
            <Search className="w-4 h-4 text-brand-bg/40" />
            <input
              type="text"
              placeholder="পণ্য খুঁজুন..."
              className="bg-transparent border-none focus:ring-0 text-sm w-40"
            />
          </div>
          <button className="p-2 hover:bg-black/5 rounded-full transition-colors">
            <User className="w-5 h-5" />
          </button>
          <button
            onClick={onOpenCart}
            className="relative p-2 hover:bg-black/5 rounded-full transition-colors group"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-0 right-0 w-4 h-4 bg-brand-accent text-white text-[10px] font-bold flex items-center justify-center rounded-full"
              >
                {cartCount}
              </motion.span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
