import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Cpu,
  HeartPulse,
  Brain,
  ShieldCheck,
  Zap,
  Globe,
  FileCheck,
  Ambulance,
  ArrowRight
} from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const { startBooking } = useApp();

  const servicesList = [
    {
      title: 'Robotic-Assisted Surgical Suites',
      tagline: 'Da Vinci Xi & Mako Systems',
      desc: 'Sub-millimeter precision surgery for joint replacement, prostate oncology, cardiac valve repair, and complex gynecological procedures. Enables minimal incisions, reduced pain, and same-day mobilization.',
      icon: <Cpu className="w-6 h-6 text-cyan-glow" />
    },
    {
      title: '24/7 Level-1 Trauma & Acute Stroke Code',
      tagline: 'Golden Hour Protocol',
      desc: 'Dedicated rooftop air-ambulance helipad, dedicated resuscitation bays, and on-call neurovascular interventionalists operating within a <15 minute door-to-needle benchmark.',
      icon: <Ambulance className="w-6 h-6 text-rose-400" />
    },
    {
      title: 'Hybrid Cardiac Catheterization Lab',
      tagline: 'TAVR & Electrophysiology',
      desc: 'Advanced fluoroscopy and 3D rotational angiography facilitating complex coronary angioplasty, pacemaker implantations, transcatheter structural repairs, and coronary imaging.',
      icon: <HeartPulse className="w-6 h-6 text-vital-pink" />
    },
    {
      title: 'Advanced Diagnostic AI & 3T Spectral MRI',
      tagline: 'Silent Wide-Bore Imaging',
      desc: 'Zero-radiation spectral CT, multi-parametric 3T MRI, digital mammography, and automated radiologic AI assistance for precision lesion identification.',
      icon: <Zap className="w-6 h-6 text-gold-champagne" />
    },
    {
      title: 'International Patient Medical Concierge',
      tagline: 'Global Care Desk',
      desc: 'Dedicated airport transfers, priority language interpreters, visa facilitation letters, and tailored luxury inpatient accommodation for patients traveling from across 40+ countries.',
      icon: <Globe className="w-6 h-6 text-royal-400" />
    },
    {
      title: 'Cashless Mediclaim & TPA Speed Desk',
      tagline: 'Pre-Auth in 30 Mins',
      desc: 'Direct electronic tie-ups with 45+ health insurance providers, facilitating rapid pre-authorization with zero paper friction for planned admissions and emergency procedures.',
      icon: <FileCheck className="w-6 h-6 text-emerald-400" />
    }
  ];

  return (
    <div className="py-12 bg-midnight-950 text-left min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-glow px-3 py-1 rounded-full bg-cyan-glow/10 border border-cyan-glow/20">
            Comprehensive Clinical Capabilities
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            Specialized Hospital Services
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            From preventive executive health assessments to robotic neuro-navigation, explore our integrated clinical services designed around your healing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesList.map((srv, idx) => (
            <div
              key={idx}
              className="p-7 rounded-3xl glass-card border border-slate-800 flex flex-col justify-between group hover:border-cyan-glow/40 transition-all duration-300 shadow-xl"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-navy-surface border border-slate-700 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  {srv.icon}
                </div>
                <span className="text-[10px] uppercase font-bold text-gold-champagne tracking-wider block">
                  {srv.tagline}
                </span>
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-glow transition-colors mt-1 mb-3">
                  {srv.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  {srv.desc}
                </p>
              </div>

              <button
                onClick={() => startBooking()}
                className="w-full py-2.5 px-4 rounded-xl bg-navy-surface border border-royal-500/30 text-white text-xs font-semibold hover:bg-gradient-to-r hover:from-royal-600 hover:to-cyan-glow hover:border-transparent transition-all flex items-center justify-center gap-1.5"
              >
                <span>Book This Service</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
