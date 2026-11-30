import React, { useState } from 'react';
import { INITIAL_FAQS } from '../../data/mockData';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Booking', 'Consultation', 'Insurance', 'Emergency'];

  const filteredFaqs =
    selectedCategory === 'All'
      ? INITIAL_FAQS
      : INITIAL_FAQS.filter(f => f.category === selectedCategory);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-20 bg-midnight-950 border-t border-slate-800/80 text-left relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-glow px-3 py-1 rounded-full bg-cyan-glow/10 border border-cyan-glow/20">
            Clear Answers
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-400 text-sm">
            Everything you need to know about our specialists, cashless insurance processing, and appointment protocols.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-royal-600 text-white shadow-glow-blue'
                  : 'bg-navy-surface text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion items */}
        <div className="space-y-3">
          {filteredFaqs.map(item => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-midnight-900 border border-slate-800/90 overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(item.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 text-white hover:text-cyan-glow transition-colors"
                >
                  <span className="text-sm sm:text-base font-bold flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 text-cyan-glow shrink-0" />
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180 text-cyan-glow' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/50">
                    <p className="pl-7">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
