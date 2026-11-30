import React from 'react';
import { useApp } from '../../context/AppContext';
import { Speciality } from '../../types';
import {
  HeartPulse,
  Brain,
  Bone,
  ShieldAlert,
  Baby,
  Sparkles,
  Activity,
  ScanLine,
  ArrowRight,
  Users
} from 'lucide-react';

export const SpecialitiesSection: React.FC = () => {
  const { specialities, startBooking, setActiveView } = useApp();

  const getSpecialityIcon = (iconName: string) => {
    switch (iconName) {
      case 'HeartPulse':
        return <HeartPulse className="w-6 h-6 text-vital-pink" />;
      case 'Brain':
        return <Brain className="w-6 h-6 text-cyan-glow" />;
      case 'Bone':
        return <Bone className="w-6 h-6 text-amber-400" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-6 h-6 text-rose-400" />;
      case 'Baby':
        return <Baby className="w-6 h-6 text-emerald-400" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-cyan-glow" />;
      case 'Activity':
        return <Activity className="w-6 h-6 text-purple-400" />;
      case 'ScanLine':
        return <ScanLine className="w-6 h-6 text-royal-400" />;
      default:
        return <Activity className="w-6 h-6 text-cyan-glow" />;
    }
  };

  const handleSelectSpeciality = (spec: Speciality) => {
    startBooking(null, spec);
  };

  return (
    <section className="py-20 bg-midnight-950 relative overflow-hidden text-left">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-royal-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-glow/10 border border-cyan-glow/20 text-xs font-semibold text-cyan-glow">
              <span>World-Class Centers of Excellence</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading">
              Featured Medical Specialities
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Every institute is anchored by internationally certified surgical luminaries, dedicated high-dependency units, and state-of-the-art robotic infrastructure.
            </p>
          </div>

          <button
            onClick={() => setActiveView('specialities')}
            className="inline-flex items-center gap-2 text-sm font-bold text-cyan-glow hover:text-white transition-colors group"
          >
            <span>View All 18 Specialities</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Specialities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {specialities.map(spec => (
            <div
              key={spec.id}
              className="p-6 rounded-3xl glass-card glass-card-hover flex flex-col justify-between group transition-all duration-300 border border-slate-800"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-navy-surface border border-slate-700 flex items-center justify-center group-hover:border-cyan-glow/50 transition-colors">
                    {getSpecialityIcon(spec.iconName)}
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 flex items-center gap-1">
                    <Users className="w-3 h-3 text-cyan-glow" />
                    {spec.doctorCount} Doctors
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-cyan-glow transition-colors mb-2">
                  {spec.name}
                </h3>

                <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed mb-4">
                  {spec.description}
                </p>

                {/* Common Procedures tags */}
                <div className="space-y-1.5 mb-6">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Procedures & Care:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {spec.commonProcedures.slice(0, 2).map((proc, i) => (
                      <span
                        key={i}
                        className="text-[10px] px-2 py-0.5 rounded-md bg-navy-surface/80 text-slate-300 border border-slate-700/50"
                      >
                        {proc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => handleSelectSpeciality(spec)}
                className="w-full py-2.5 px-4 rounded-xl bg-navy-surface border border-royal-500/30 text-white text-xs font-semibold hover:bg-gradient-to-r hover:from-royal-600 hover:to-cyan-glow hover:border-transparent transition-all flex items-center justify-center gap-1.5 shadow-sm"
              >
                <span>Consult Specialist</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
