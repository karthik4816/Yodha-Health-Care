import React from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, Award, HeartHandshake, Building2, Users, CheckCircle2, ArrowRight } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { startBooking, setActiveView } = useApp();

  return (
    <div className="py-12 bg-midnight-950 text-left min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-16">
        {/* Hero Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-glow/10 border border-cyan-glow/30 text-xs font-semibold text-cyan-glow">
            <Award className="w-3.5 h-3.5" />
            <span>Pioneering International Medical Standard</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            About YODHA HEALTH CARE
          </h1>
          <p className="text-gold-champagne font-serif italic text-lg sm:text-xl">
            "Your Health. Our Mission. Your Life. Our Priority."
          </p>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Founded with the singular purpose of providing world-class tertiary and quaternary healthcare, Yodha Health Care unites globally celebrated super-specialists, robotic surgical suites, and an uncompromising commitment to patient empathy.
          </p>
        </div>

        {/* Cinematic Hospital Image Banner */}
        <div className="relative rounded-3xl overflow-hidden border border-royal-500/30 shadow-2xl h-80 sm:h-96">
          <img
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1800&q=80"
            alt="Yodha Health Care Campus"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-midnight-950/40 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase font-bold text-cyan-glow tracking-wider">Flagship Medical City</span>
              <h3 className="text-2xl font-black text-white">Yodha Multi-Speciality Medical Hub</h3>
              <p className="text-xs text-slate-300">550-Bed Tertiary Care • Level-1 Trauma • Air Helipad</p>
            </div>
            <button
              onClick={() => startBooking()}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-royal-600 to-cyan-glow text-white text-xs font-bold shadow-glow-blue hover:brightness-110 transition-all self-start sm:self-auto"
            >
              Book Consultation
            </button>
          </div>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-3xl glass-card border border-slate-800 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-royal-600/20 border border-royal-500/30 flex items-center justify-center text-cyan-glow">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Our Clinical Mission</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              To deliver compassionate, ethically uncompromising, and technologically superior medical interventions that save lives, relieve pain, and set international benchmarks in clinical recovery.
            </p>
          </div>

          <div className="p-8 rounded-3xl glass-card border border-slate-800 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-glow/20 border border-cyan-glow/30 flex items-center justify-center text-cyan-glow">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Our Vision</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              To be the premier international healthcare destination known for eradicating wait times through technology, pioneering minimally invasive robotic breakthroughs, and treating every human being with dignity.
            </p>
          </div>
        </div>

        {/* Accreditations & Core Values */}
        <div className="p-8 rounded-3xl bg-midnight-900 border border-slate-800 space-y-6">
          <h3 className="text-xl font-bold text-white">Accreditations & Compliance</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-slate-300">
            <div className="space-y-2">
              <h4 className="font-bold text-white text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-glow" /> JCI Gold Seal of Approval
              </h4>
              <p className="text-slate-400">
                Meets the world's most rigorous hospital standards for patient safety and clinical outcome measurement.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-white text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-glow" /> NABH & NABL Accredited
              </h4>
              <p className="text-slate-400">
                National Accreditation Board for Hospitals and Healthcare Providers gold-standard certification.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-white text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-glow" /> HIPAA Medical Record Security
              </h4>
              <p className="text-slate-400">
                All electronic diagnostic files, prescriptions, and physician notes are protected by 256-bit AES encryption.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
