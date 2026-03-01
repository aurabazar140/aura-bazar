import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Product } from '../data/products';

interface CartItem extends Product {
  quantity: number;
}

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

export default function Cart({ isOpen, onClose, items, onUpdateQuantity, onRemove }: CartProps) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-brand-paper z-[70] shadow-2xl flex flex-col"
          >
            <div className="p-8 flex justify-between items-center border-b border-black/5">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-6 h-6" />
                <h2 className="font-serif text-2xl">আপনার ব্যাগ</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-black/5 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-40">
                  <ShoppingBag className="w-16 h-16" />
                  <p className="font-serif text-xl">আপনার ব্যাগ খালি</p>
                  <button
                    onClick={onClose}
                    className="text-sm underline underline-offset-4 hover:text-brand-accent transition-colors"
                  >
                    কেনাকাটা শুরু করুন
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4 group">
                    <div className="w-24 h-24 rounded-2xl overflow-hidden bg-white border border-black/5">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="font-serif text-lg leading-tight">{item.name}</h3>
                          <button
                            onClick={() => onRemove(item.id)}
                            className="p-1 text-brand-bg/20 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="font-mono text-sm text-brand-bg/40">৳{item.price}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center bg-white rounded-lg border border-black/5 px-2 py-1">
                          <button
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="p-1 hover:text-brand-accent transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-mono">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="p-1 hover:text-brand-accent transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-8 bg-white border-t border-black/5 space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-brand-bg/60">
                    <span>সাবটোটাল</span>
                    <span className="font-mono">৳{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm text-brand-bg/60">
                    <span>শিপিং</span>
                    <span className="font-mono">চেকআউটে হিসাব করা হবে</span>
                  </div>
                  <div className="flex justify-between text-xl font-serif pt-4 border-t border-black/5">
                    <span>মোট</span>
                    <span className="font-mono">৳{subtotal}</span>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    const message = `নতুন অর্ডার:\n\n${items.map(i => `- ${i.name} (Qty: ${i.quantity})`).join('\n')}\n\nমোট: ৳${subtotal}\n\nবিস্তারিত:\nনাম: \nঠিকানা: \nকন্টাক্ট: \nকালার: \nসাইজ: `;
                    window.open(`https://wa.me/8801909475216?text=${encodeURIComponent(message)}`, '_blank');
                  }}
                  className="w-full bg-[#25D366] text-white py-4 rounded-2xl font-medium hover:opacity-90 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  WhatsApp-এ অর্ডার করুন
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
