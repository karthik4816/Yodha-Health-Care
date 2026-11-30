import React, { useEffect, useState } from 'react';
import { Users, Award, HeartPulse, Building2, Star } from 'lucide-react';

interface StatItem {
  label: string;
  value: number;
  suffix: string;
  subtext: string;
  icon: React.ReactNode;
}

export const StatsCounter: React.FC = () => {
  const [counts, setCounts] = useState([0, 0, 0, 0, 0]);

  const targetStats: StatItem[] = [
    {
      label: 'Patients Healed',
      value: 125,
      suffix: ',000+',
      subtext: 'Across 42 countries worldwide',
      icon: <Users className="w-6 h-6 text-cyan-glow" />
    },
    {
      label: 'Distinguished Faculty',
      value: 150,
      suffix: '+',
      subtext: 'Global board-certified specialists',
      icon: <Award className="w-6 h-6 text-royal-400" />
    },
    {
      label: 'Robotic & Complex Surgeries',
      value: 28,
      suffix: ',500+',
      subtext: 'With sub-millimeter precision',
      icon: <HeartPulse className="w-6 h-6 text-vital-pink" />
    },
    {
      label: 'Centers of Excellence',
      value: 18,
      suffix: '',
      subtext: 'Integrated super-speciality wings',
      icon: <Building2 className="w-6 h-6 text-gold-champagne" />
    },
    {
      label: 'Patient Satisfaction',
      value: 99,
      suffix: '.6%',
      subtext: 'Independent clinical audit',
      icon: <Star className="w-6 h-6 text-amber-400 fill-amber-400/20" />
    }
  ];

  useEffect(() => {
    const duration = 1800; // ms
    const steps = 40;
    const stepDuration = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setCounts(targetStats.map(s => Math.round(s.value * progress)));

      if (step >= steps) {
        clearInterval(timer);
        setCounts(targetStats.map(s => s.value));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative py-12 bg-midnight-900 border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8">
          {targetStats.map((stat, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-midnight-950/70 border border-slate-800/80 hover:border-cyan-glow/40 transition-all duration-300 group text-left"
            >
              <div className="w-12 h-12 rounded-xl bg-navy-surface flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <div className="flex items-baseline gap-0.5">
                <span className="text-2xl sm:text-3xl font-black text-white font-heading tracking-tight">
                  {counts[idx]}
                </span>
                <span className="text-xl sm:text-2xl font-black text-cyan-glow font-heading">
                  {stat.suffix}
                </span>
              </div>
              <h4 className="text-xs font-bold text-slate-200 mt-1 uppercase tracking-wider">
                {stat.label}
              </h4>
              <p className="text-[11px] text-slate-400 mt-0.5">
                {stat.subtext}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
