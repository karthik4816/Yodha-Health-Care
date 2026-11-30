import React, { useState } from 'react';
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
  Search,
  Users
} from 'lucide-react';

export const SpecialitiesPage: React.FC = () => {
  const { specialities, startBooking } = useApp();
  const [search, setSearch] = useState('');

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

  const filtered = specialities.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.description.toLowerCase().includes(search.toLowerCase()) ||
    s.commonProcedures.some(p => p.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="py-12 bg-midnight-950 text-left min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-glow px-3 py-1 rounded-full bg-cyan-glow/10 border border-cyan-glow/20">
            Centres of Clinical Excellence
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            Specialities & Clinical Departments
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Every department at Yodha Health Care is equipped with robotic suites, dedicated intensive care units, and globally trained surgeons.
          </p>

          <div className="max-w-md mx-auto pt-4 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-6" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by department or procedure (e.g. TAVR, knee)..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-midnight-900 border border-slate-700 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-glow"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(spec => (
            <div
              key={spec.id}
              className="p-7 rounded-3xl glass-card border border-slate-800 flex flex-col justify-between group hover:border-cyan-glow/40 transition-all duration-300 shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-navy-surface border border-slate-700 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {getSpecialityIcon(spec.iconName)}
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-cyan-glow" />
                    {spec.doctorCount} Doctors
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-cyan-glow transition-colors mb-2">
                  {spec.name}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {spec.description}
                </p>

                <div className="space-y-1.5 mb-6">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Key Procedures & Treatments:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {spec.commonProcedures.map((proc, i) => (
                      <span
                        key={i}
                        className="text-[10px] px-2.5 py-1 rounded-lg bg-navy-surface text-slate-300 border border-slate-700/60"
                      >
                        {proc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase text-slate-500 font-semibold block">Treated</span>
                  <span className="text-xs font-bold text-white">{spec.patientsTreated} patients</span>
                </div>

                <button
                  onClick={() => startBooking(null, spec)}
                  className="px-4 py-2 rounded-xl bg-royal-600 hover:bg-royal-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md transition-all"
                >
                  <span>Book Specialist</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
