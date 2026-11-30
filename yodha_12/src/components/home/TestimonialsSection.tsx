import React from 'react';
import { useApp } from '../../context/AppContext';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const { reviews } = useApp();

  return (
    <section className="py-20 bg-midnight-900 border-t border-slate-800/80 text-left relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-glow px-3 py-1 rounded-full bg-cyan-glow/10 border border-cyan-glow/20">
            Real Stories of Healing
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
            Voices of Restored Lives
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Read authentic experiences from patients and families who entrusted their critical healthcare journey to Yodha.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map(rev => (
            <div
              key={rev.id}
              className="p-6 rounded-3xl bg-midnight-950/80 border border-slate-800 flex flex-col justify-between group hover:border-cyan-glow/40 transition-all duration-300 relative shadow-lg"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-royal-500/15 group-hover:text-cyan-glow/20 transition-colors pointer-events-none" />

              <div>
                {/* Star rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                <p className="text-xs text-slate-300 leading-relaxed italic mb-6">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center gap-3">
                <img
                  src={rev.patientAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                  alt={rev.patientName}
                  className="w-10 h-10 rounded-full object-cover border border-cyan-glow/30"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-white truncate flex items-center gap-1">
                    {rev.patientName}
                    {rev.verifiedVisit && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-glow inline shrink-0" />
                    )}
                  </h4>
                  <p className="text-[10px] text-slate-400 truncate">
                    Treated by {rev.doctorName}
                  </p>
                  <span className="text-[9px] text-slate-500">{rev.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
