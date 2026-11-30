import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Calendar,
  Search,
  Sparkles,
  ShieldCheck,
  Activity,
  HeartPulse,
  Award,
  Users,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { startBooking, setActiveView, doctors, specialities } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpec, setSelectedSpec] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedSpec) {
      const spec = specialities.find(s => s.id === selectedSpec);
      startBooking(null, spec);
    } else if (searchQuery) {
      const matchedDoctor = doctors.find(
        d =>
          d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.specialityName.toLowerCase().includes(searchQuery.toLowerCase())
      );
      if (matchedDoctor) {
        startBooking(matchedDoctor, null);
      } else {
        setActiveView('doctors');
      }
    } else {
      setActiveView('doctors');
    }
  };

  return (
    <div className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-midnight-950 pt-8 pb-16">
      {/* Background Cinematic Medical Image with Navy Gradient Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=2000&q=80"
          alt="Yodha Health Care Modern Robotic Surgical Center"
          className="w-full h-full object-cover object-center opacity-25 filter brightness-75 scale-105 transform animate-pulse-slow"
        />
        {/* Layered Rich Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-midnight-950/80 to-midnight-950/60" />
        <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
        <div className="absolute -top-40 right-1/4 w-96 h-96 bg-cyan-glow/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-royal-500/20 rounded-full blur-[140px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Content (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Super Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-royal-500/15 border border-cyan-glow/30 text-xs text-cyan-glow backdrop-blur-md shadow-glow-cyan/20">
              <Sparkles className="w-3.5 h-3.5 text-cyan-glow animate-spin" />
              <span className="font-semibold tracking-wider uppercase text-[11px]">
                Redefining World-Class Healthcare
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-glow" />
              <span className="text-slate-300">Robotic Precision & Compassion</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-[1.1] font-heading">
              Healthcare That{' '}
              <span className="text-gradient-cyan block sm:inline">
                Puts You First.
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl">
              Experience smarter healthcare with expert doctors, seamless appointments, and compassionate care. Powered by robotic surgical suites and instant digital medical records.
            </p>

            {/* Dual CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => startBooking()}
                className="relative group px-8 py-4 rounded-2xl font-bold text-base text-white overflow-hidden shadow-glow-blue transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-3"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-royal-600 via-royal-500 to-cyan-glow group-hover:from-royal-500 group-hover:to-cyan-accent transition-all duration-300" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-25 bg-white transition-opacity duration-300" />
                <Calendar className="w-5 h-5 text-cyan-subtle relative z-10" />
                <span className="relative z-10 tracking-wide">Book Appointment</span>
                <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setActiveView('doctors')}
                className="px-7 py-4 rounded-2xl font-semibold text-base text-slate-200 hover:text-white bg-navy-surface/80 border border-slate-700/80 hover:border-cyan-glow/50 backdrop-blur-xl transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2.5"
              >
                <Users className="w-5 h-5 text-cyan-glow" />
                <span>Explore Our Doctors</span>
              </button>
            </div>

            {/* Interactive Hero Quick Booking & Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="mt-6 p-2 rounded-2xl glass-card border border-royal-500/25 shadow-2xl flex flex-col sm:flex-row items-center gap-2"
            >
              <div className="relative flex-1 w-full flex items-center pl-3">
                <Search className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search doctor name or symptom (e.g. Dr. Vikram, Migraine)..."
                  className="w-full bg-transparent border-0 px-3 py-2.5 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none"
                />
              </div>

              <div className="w-full sm:w-auto shrink-0 flex items-center gap-2 px-2">
                <select
                  value={selectedSpec}
                  onChange={e => setSelectedSpec(e.target.value)}
                  aria-label="Filter by department"
                  className="bg-midnight-900 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-300 focus:outline-none focus:border-cyan-glow cursor-pointer"
                >
                  <option value="">All Departments</option>
                  {specialities.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-royal-600 hover:bg-royal-500 text-white text-xs font-semibold tracking-wide transition-all shrink-0"
                >
                  Find
                </button>
              </div>
            </form>

            {/* Trust Indicators */}
            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Instant Digital Confirmation
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-cyan-glow" /> 100% HIPAA Confidential
              </span>
              <span className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-gold-champagne" /> Top 1% Super-Specialists
              </span>
            </div>
          </div>

          {/* Right Hero Cinematic Showcase with Floating Glass Cards (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Doctor Main Feature Card */}
              <div className="rounded-3xl overflow-hidden glass-card border border-royal-500/30 p-2 shadow-card-lux relative group">
                <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=1000&q=80"
                    alt="Dr. Vikramaditya Rathore - Chief Cardiologist"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-midnight-950/30 to-transparent" />
                  
                  {/* Doctor badge at bottom of photo */}
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-midnight-900/85 backdrop-blur-xl border border-white/10">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-base font-bold text-white leading-tight">
                          Dr. Vikramaditya Rathore
                        </h4>
                        <p className="text-xs text-cyan-glow font-medium mt-0.5">
                          Chief Interventional Cardiologist • FACC
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-[11px] font-bold border border-emerald-500/40">
                        Available Today
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Live Metric Card 1: Surgical Precision */}
              <div className="absolute -top-6 -left-6 sm:-left-8 p-4 rounded-2xl glass-card border border-cyan-glow/40 shadow-2xl backdrop-blur-2xl animate-float-slow max-w-[210px] hidden sm:block">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-royal-500/20 border border-cyan-glow/30 flex items-center justify-center text-cyan-glow shrink-0">
                    <HeartPulse className="w-5 h-5 text-vital-pink animate-pulse" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Clinical Metric</span>
                    <p className="text-lg font-black text-white leading-tight">99.4%</p>
                    <p className="text-[11px] text-cyan-glow font-medium">Surgical Precision</p>
                  </div>
                </div>
              </div>

              {/* Floating Live Metric Card 2: AI Assisted Triage */}
              <div className="absolute -bottom-8 -right-4 sm:-right-6 p-4 rounded-2xl glass-card border border-royal-500/40 shadow-2xl backdrop-blur-2xl animate-float-delayed max-w-[230px] hidden sm:block">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-glow/20 to-royal-500/20 border border-royal-500/40 flex items-center justify-center text-cyan-glow shrink-0">
                    <Activity className="w-5 h-5 text-cyan-glow" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gold-champagne tracking-wider">Fast-Track Triage</span>
                    <p className="text-sm font-bold text-white leading-tight">Zero Delay Protocol</p>
                    <p className="text-[11px] text-slate-300">Instant digital check-in</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
