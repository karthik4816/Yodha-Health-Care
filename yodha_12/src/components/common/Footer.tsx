import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Logo } from './Logo';
import {
  ShieldCheck,
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  Send,
  Award,
  Lock,
  Heart
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { setActiveView, addToast, setEmergencyModalOpen, setAdminAuthModalOpen } = useApp();
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      addToast('Invalid Email', 'Please provide a valid email address.', 'warning');
      return;
    }
    addToast('Subscribed!', 'You will now receive medical updates and clinical wellness insights from Yodha Health Care.', 'success');
    setNewsletterEmail('');
  };

  return (
    <footer className="relative bg-midnight-950 border-t border-slate-800/80 text-slate-300 pt-16 pb-12 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-royal-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Top Accreditation & Trust Ribbon */}
        <div className="mb-14 pb-8 border-b border-slate-800/60 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-navy-surface border border-royal-500/30 flex items-center justify-center text-cyan-glow">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-white uppercase tracking-wider">JCI Gold Seal</h5>
              <p className="text-[11px] text-slate-400">International Quality Standard</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-navy-surface border border-royal-500/30 flex items-center justify-center text-cyan-glow">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-white uppercase tracking-wider">NABH Accredited</h5>
              <p className="text-[11px] text-slate-400">Highest National Benchmark</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-navy-surface border border-royal-500/30 flex items-center justify-center text-cyan-glow">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-white uppercase tracking-wider">HIPAA Compliant</h5>
              <p className="text-[11px] text-slate-400">256-Bit Encrypted Health Records</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-navy-surface border border-royal-500/30 flex items-center justify-center text-cyan-glow">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-white uppercase tracking-wider">24/7 Level-1 Trauma</h5>
              <p className="text-[11px] text-slate-400">Always Open • Air Ambulance</p>
            </div>
          </div>
        </div>

        {/* 4 Main Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          {/* Column 1: Brand & Tagline */}
          <div className="lg:col-span-2 space-y-4">
            <Logo size="lg" showTagline={false} />
            <p className="text-gold-champagne font-serif italic text-sm tracking-wide">
              "Your Health. Our Mission. Your Life. Our Priority."
            </p>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Yodha Health Care is an internationally renowned tertiary care medical destination bringing together world-class clinicians, robotic surgical systems, and empathetic human care.
            </p>

            <div className="pt-2 space-y-2 text-xs">
              <div className="flex items-center gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-cyan-glow shrink-0" />
                <span>Plot 12-B, Tech Health Valley, Financial District, Hyderabad</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <PhoneCall className="w-4 h-4 text-cyan-glow shrink-0" />
                <span className="font-semibold text-white">+91 40 4455 6677 / +91 99000 88000</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <Mail className="w-4 h-4 text-cyan-glow shrink-0" />
                <span>concierge@yodhahealthcare.com</span>
              </div>
            </div>
          </div>

          {/* Column 2: Centers of Excellence */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Centers of Excellence
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button onClick={() => setActiveView('specialities')} className="hover:text-cyan-glow transition-colors">
                  Cardiology & Hybrid Cath Lab
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('specialities')} className="hover:text-cyan-glow transition-colors">
                  Neurosurgery & Stroke Center
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('specialities')} className="hover:text-cyan-glow transition-colors">
                  Robotic Joint Replacement
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('specialities')} className="hover:text-cyan-glow transition-colors">
                  Comprehensive Oncology Wing
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('specialities')} className="hover:text-cyan-glow transition-colors">
                  Pediatrics & Level-IV NICU
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('specialities')} className="hover:text-cyan-glow transition-colors">
                  Advanced 3T Spectral Radiology
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Portals & Visitors */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Patient Care
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button onClick={() => setActiveView('doctors')} className="hover:text-cyan-glow transition-colors">
                  Find a Doctor
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('patient-dashboard')} className="hover:text-cyan-glow transition-colors">
                  Patient Health Records
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('services')} className="hover:text-cyan-glow transition-colors">
                  Cashless Mediclaim & Insurance
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('services')} className="hover:text-cyan-glow transition-colors">
                  International Patient Desk
                </button>
              </li>
              <li>
                <button onClick={() => setEmergencyModalOpen(true)} className="text-rose-400 hover:text-rose-300 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
                  Emergency Ambulance SOS
                </button>
              </li>
              <li>
                <button onClick={() => setAdminAuthModalOpen(true)} className="text-slate-500 hover:text-cyan-glow transition-colors">
                  Hospital Admin Command
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Clinical Newsletter */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Health Pulse Newsletter
            </h4>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              Curated medical advancements, preventative health advice, and specialist webinars straight to your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={e => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-navy-surface border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-glow transition-colors"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="absolute right-1.5 top-1.5 bottom-1.5 px-3 rounded-lg bg-royal-600 hover:bg-royal-500 text-white flex items-center justify-center transition-colors"
                  title="Subscribe to newsletter"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              <span className="text-[10px] text-slate-500 block">
                Strict medical privacy. No spam. Unsubscribe anytime.
              </span>
            </form>
          </div>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span>© 2026 YODHA HEALTH CARE ENTERPRISE. All Rights Reserved.</span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setActiveView('privacy')} className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </button>
            <span>•</span>
            <button onClick={() => setActiveView('terms')} className="hover:text-slate-300 transition-colors">
              Terms of Service
            </button>
            <span>•</span>
            <button onClick={() => setActiveView('about')} className="hover:text-slate-300 transition-colors">
              Medical Ethics
            </button>
            <span>•</span>
            <span className="flex items-center gap-1 text-slate-400">
              Engineered with <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> for Healing
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
