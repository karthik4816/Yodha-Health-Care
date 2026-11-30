import React from 'react';
import { Cpu, Zap, ShieldAlert, HeartHandshake, FileCheck, Award } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      title: 'Robotic Surgical Precision',
      desc: 'Sub-millimeter Da Vinci Xi robotic surgery and 3D navigation for rapid patient mobilization and minimal blood loss.',
      icon: <Cpu className="w-6 h-6 text-cyan-glow" />
    },
    {
      title: 'Zero-Wait Triage Protocol',
      desc: 'Appointments are honored down to the scheduled time, eliminating traditional waiting room congestion.',
      icon: <Zap className="w-6 h-6 text-amber-400" />
    },
    {
      title: 'Multidisciplinary Clinical Boards',
      desc: 'Complex cardiology and oncology cases are reviewed collaboratively by a board of 6+ specialists.',
      icon: <Award className="w-6 h-6 text-gold-champagne" />
    },
    {
      title: 'Compassionate Human Care',
      desc: '1:1 patient-to-nurse ratio in high-dependency recovery suites with empathetic clinical concierges.',
      icon: <HeartHandshake className="w-6 h-6 text-vital-pink" />
    },
    {
      title: 'HIPAA Paperless Health Locker',
      desc: 'All lab reports, 3T MRI scans, prescriptions, and invoices permanently accessible from your patient portal.',
      icon: <FileCheck className="w-6 h-6 text-royal-400" />
    },
    {
      title: 'Cashless Pre-Auth in 30 Mins',
      desc: 'Dedicated 24/7 insurance desk facilitating instant cashless approval across 45+ health insurance providers.',
      icon: <ShieldAlert className="w-6 h-6 text-emerald-400" />
    }
  ];

  return (
    <section className="py-20 bg-midnight-900 border-t border-slate-800/80 text-left relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-royal-400 px-3 py-1 rounded-full bg-royal-500/10 border border-royal-500/25">
            The Yodha Medical Standard
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
            Why Choose Yodha Health Care
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Where breakthrough medical science converges with five-star luxury hospitality and patient-centric empathy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-midnight-950/80 border border-slate-800 hover:border-cyan-glow/40 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-navy-surface border border-slate-700/80 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-base font-bold text-white group-hover:text-cyan-glow transition-colors mb-2">
                {item.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
