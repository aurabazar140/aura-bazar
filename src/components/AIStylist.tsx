import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Sparkles, Send, Loader2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import { products } from '../data/products';
import { cn } from '../lib/utils';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export default function AIStylist() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const productContext = products.map(p => `${p.name} (৳${p.price}): ${p.description}`).join('\n');
      
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: `আপনি "অরা বাজার" (Aura Bazar) এর একজন প্রিমিয়াম পার্সোনাল স্টাইলিস্ট এবং কাস্টমার সাপোর্ট অ্যাসিস্ট্যান্ট। 

আপনার কাজ হলো:
১. আমাদের পণ্যগুলো সম্পর্কে তথ্য দেওয়া এবং কাস্টমারকে তাদের পছন্দ অনুযায়ী পণ্য খুঁজে পেতে সাহায্য করা।
২. আমাদের অর্ডার প্রসেস বুঝিয়ে বলা। 

অর্ডার প্রসেস:
- আমাদের ওয়েবসাইটে কোনো সরাসরি পেমেন্ট গেটওয়ে নেই। 
- কাস্টমারকে পণ্য পছন্দ করে "অর্ডার করুন" বা "কার্ট" থেকে হোয়াটসঅ্যাপ বাটনে ক্লিক করতে হবে।
- হোয়াটসঅ্যাপে আমাদের নাম্বার হলো: 01909475216।
- হোয়াটসঅ্যাপে মেসেজ দেওয়ার পর আমরা কাস্টমারের নাম, ঠিকানা এবং ফোন নাম্বার নিয়ে অর্ডার কনফার্ম করি।

আমাদের পণ্য তালিকা:
${productContext}

সবসময় মার্জিত, সংক্ষিপ্ত এবং অত্যন্ত সহায়তামূলক আচরণ করুন। উত্তর অবশ্যই বাংলায় হতে হবে।`,
        },
        contents: userMessage,
      });

      const assistantMessage = response.text || "দুঃখিত, আমি আপনার অনুরোধটি প্রসেস করতে পারছি না।";
      setMessages(prev => [...prev, { role: 'assistant', content: assistantMessage }]);
    } catch (error) {
      console.error('AI Error:', error);
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm having trouble connecting to my creative side right now. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-50 bg-brand-bg text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center gap-2 group"
      >
        <Sparkles className="w-6 h-6 text-brand-accent group-hover:animate-pulse" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap font-medium">
          এআই স্টাইলিস্ট
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-8 z-50 w-[400px] max-w-[90vw] h-[600px] bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-black/5"
          >
            <div className="p-6 bg-brand-bg text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-brand-accent rounded-xl">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-serif text-lg leading-tight">অরা স্টাইলিস্ট</h3>
                  <p className="text-[10px] uppercase tracking-widest opacity-60">ব্যক্তিগত পরামর্শ</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-brand-paper/30">
              {messages.length === 0 && (
                <div className="text-center py-12 space-y-4">
                  <p className="font-serif text-xl text-brand-bg/40 italic">আজ আমি আপনাকে কীভাবে সাহায্য করতে পারি?</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {['টেক পণ্য', 'ভ্রমণ সরঞ্জাম', 'হোম অফিস'].map(suggestion => (
                      <button
                        key={suggestion}
                        onClick={() => setInput(suggestion)}
                        className="text-xs px-3 py-1.5 rounded-full border border-black/10 hover:bg-brand-bg hover:text-white transition-colors"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {messages.map((msg, i) => (
                <div key={i} className={cn("flex", msg.role === 'user' ? "justify-end" : "justify-start")}>
                  <div className={cn(
                    "max-w-[85%] p-4 rounded-2xl text-sm",
                    msg.role === 'user' 
                      ? "bg-brand-bg text-white rounded-tr-none" 
                      : "bg-white shadow-sm border border-black/5 rounded-tl-none"
                  )}>
                    <div className="markdown-body">
                      <Markdown>{msg.content}</Markdown>
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white p-4 rounded-2xl shadow-sm border border-black/5 rounded-tl-none">
                    <Loader2 className="w-5 h-5 animate-spin text-brand-accent" />
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 bg-white border-t border-black/5">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="পরামর্শের জন্য জিজ্ঞাসা করুন..."
                  className="w-full pl-4 pr-12 py-3 bg-brand-paper/50 rounded-xl border-none focus:ring-2 focus:ring-brand-accent transition-all text-sm"
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-brand-bg text-white rounded-lg hover:bg-brand-accent transition-colors disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
