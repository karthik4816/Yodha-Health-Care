import React from 'react';
import { INITIAL_FACILITIES } from '../../data/mockData';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const FacilitiesSection: React.FC = () => {
  const { setActiveView } = useApp();

  return (
    <section className="py-20 bg-midnight-950 border-t border-slate-800/80 text-left relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-glow/10 border border-cyan-glow/25 text-xs font-semibold text-cyan-glow">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Next-Generation Medical Infrastructure</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading">
              Hospital Facilities & Technological Wings
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Designed from the ground up to empower surgeons, accelerate post-operative recovery, and envelop families in comforting luxury.
            </p>
          </div>

          <button
            onClick={() => setActiveView('services')}
            className="inline-flex items-center gap-2 text-sm font-bold text-cyan-glow hover:text-white transition-colors group"
          >
            <span>Explore All 35+ Services</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {INITIAL_FACILITIES.map(fac => (
            <div
              key={fac.id}
              className="rounded-3xl overflow-hidden glass-card border border-slate-800 group hover:border-cyan-glow/40 transition-all duration-300 flex flex-col sm:flex-row"
            >
              <div className="sm:w-1/2 h-56 sm:h-auto relative overflow-hidden bg-midnight-900">
                <img
                  src={fac.imageUrl}
                  alt={fac.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-midnight-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-midnight-950/90 text-cyan-glow text-[11px] font-bold border border-cyan-glow/30">
                  {fac.metrics}
                </div>
              </div>

              <div className="p-6 sm:w-1/2 flex flex-col justify-between space-y-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gold-champagne block">
                    {fac.tagline}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-1 group-hover:text-cyan-glow transition-colors leading-snug">
                    {fac.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    {fac.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500 font-medium">
                    24/7 Operational Status
                  </span>
                  <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    Active
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
