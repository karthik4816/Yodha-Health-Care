import React from 'react';
import { useApp } from '../../context/AppContext';
import { Stethoscope, CalendarCheck, ShieldCheck, HeartHandshake, ArrowRight } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const { startBooking } = useApp();

  const steps = [
    {
      num: '01',
      title: 'Select Speciality & Doctor',
      desc: 'Browse our faculty directory by clinical department, surgeon qualifications, language, or patient reviews.',
      icon: <Stethoscope className="w-6 h-6 text-cyan-glow" />
    },
    {
      num: '02',
      title: 'Choose Date & Real-Time Slot',
      desc: 'View synchronized doctor availability calendars with zero double-booking conflicts and flexible morning/evening shifts.',
      icon: <CalendarCheck className="w-6 h-6 text-royal-400" />
    },
    {
      num: '03',
      title: 'Confirm & Instant QR Slip',
      desc: 'Receive immediate digital appointment confirmation with a downloadable medical slip and scannable hospital reception QR code.',
      icon: <ShieldCheck className="w-6 h-6 text-gold-champagne" />
    },
    {
      num: '04',
      title: 'World-Class Care & Follow-Up',
      desc: 'Experience zero-wait clinical evaluation either in-person at our medical towers or via encrypted HD telehealth video.',
      icon: <HeartHandshake className="w-6 h-6 text-emerald-400" />
    }
  ];

  return (
    <section className="py-20 bg-midnight-950 border-t border-slate-800/80 text-left relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-glow px-3 py-1 rounded-full bg-cyan-glow/10 border border-cyan-glow/20">
            Frictionless Healthcare Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
            How Appointment Booking Works
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Engineered for Apple-level simplicity. Book a premier consultation in less than 60 seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl glass-card border border-slate-800 relative group hover:border-cyan-glow/40 transition-all duration-300"
            >
              {/* Step Number Watermark */}
              <span className="absolute top-4 right-5 text-4xl font-black text-slate-800/80 select-none group-hover:text-royal-500/20 transition-colors">
                {step.num}
              </span>

              <div className="w-14 h-14 rounded-2xl bg-navy-surface border border-slate-700/80 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                {step.icon}
              </div>

              <h3 className="text-base font-bold text-white mb-2 leading-snug">
                {step.title}
              </h3>

              <p className="text-xs text-slate-400 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={() => startBooking()}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-royal-600 to-cyan-glow text-white font-bold text-sm shadow-glow-blue hover:brightness-110 transition-all"
          >
            <span>Start Quick Booking</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
