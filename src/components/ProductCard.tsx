import React from 'react';
import { motion } from 'motion/react';
import { Plus, ArrowRight } from 'lucide-react';
import { Product } from '../data/products';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart, onViewDetails }: ProductCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group relative bg-white rounded-3xl overflow-hidden border border-black/5 hover:shadow-2xl hover:shadow-black/5 transition-all duration-500"
    >
      <div className="aspect-[4/5] overflow-hidden relative">
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 flex flex-col gap-2">
          <div className="flex gap-2">
            <button
              onClick={() => onAddToCart(product)}
              className="flex-1 bg-white text-brand-bg py-3 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-brand-accent hover:text-white transition-colors"
            >
              <Plus className="w-4 h-4" />
              ব্যাগ-এ যোগ করুন
            </button>
            <button
              onClick={() => onViewDetails(product)}
              className="w-12 h-12 bg-white/20 backdrop-blur-md text-white rounded-xl flex items-center justify-center hover:bg-white/40 transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          <button
            onClick={() => {
              const message = `আমি এই পণ্যটি অর্ডার করতে চাই:\n\nপণ্য: ${product.name}\nদাম: ৳${product.price}\n\nবিস্তারিত:\nনাম: \nঠিকানা: \nকন্টাক্ট: \nকালার: \nসাইজ: `;
              window.open(`https://wa.me/8801909475216?text=${encodeURIComponent(message)}`, '_blank');
            }}
            className="w-full bg-[#25D366] text-white py-2 rounded-xl font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-all"
          >
            WhatsApp-এ অর্ডার করুন
          </button>
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-brand-bg/40 font-semibold mb-1">
              {product.category}
            </p>
            <h3 className="font-serif text-lg leading-tight group-hover:text-brand-accent transition-colors">
              {product.name}
            </h3>
          </div>
          <p className="font-mono text-sm font-medium">${product.price}</p>
        </div>
        <p className="text-sm text-brand-bg/60 line-clamp-2 leading-relaxed">
          {product.description}
        </p>
      </div>
    </motion.div>
  );
}
