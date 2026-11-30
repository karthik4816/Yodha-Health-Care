import React from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, Lock, CheckCircle2, ArrowLeft } from 'lucide-react';

export const TermsPrivacyModal: React.FC<{ type: 'privacy' | 'terms' }> = ({ type }) => {
  const { setActiveView } = useApp();

  return (
    <div className="py-12 bg-midnight-950 text-left min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-8">
        <button
          onClick={() => setActiveView('home')}
          className="inline-flex items-center gap-1.5 text-xs text-cyan-glow hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Homepage</span>
        </button>

        <div className="p-8 sm:p-12 rounded-3xl glass-card border border-slate-800 space-y-6">
          <div className="flex items-center gap-3 pb-6 border-b border-slate-800">
            <div className="w-12 h-12 rounded-2xl bg-royal-600/20 border border-cyan-glow/40 flex items-center justify-center text-cyan-glow">
              {type === 'privacy' ? <Lock className="w-6 h-6" /> : <ShieldCheck className="w-6 h-6" />}
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-white">
                {type === 'privacy' ? 'Patient Medical Privacy & HIPAA Disclosures' : 'Terms of Healthcare Consultation & Service'}
              </h1>
              <p className="text-xs text-slate-400">Effective Date: November 2026 • Version 3.4</p>
            </div>
          </div>

          {type === 'privacy' ? (
            <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
              <h3 className="text-base font-bold text-white">1. Commitment to Health Information Privacy</h3>
              <p>
                At Yodha Health Care, your medical confidentiality is protected by federal HIPAA regulations, the Digital Personal Data Protection Act (DPDP), and international patient safety protocols.
              </p>

              <h3 className="text-base font-bold text-white">2. Electronic Health Records Encryption</h3>
              <p>
                All diagnostic lab panels, 3T MRI imaging scans, consultation notes, and telemetry records are stored in AES-256 encrypted vaults. Only your assigned consulting physician and medical care team have authorized decrypt keys.
              </p>

              <h3 className="text-base font-bold text-white">3. Information We Collect</h3>
              <p>
                We collect your medical history, chief symptoms, medication regimen, contact information, and insurance identifiers solely to facilitate clinical diagnosis and cashless mediclaim settlement.
              </p>

              <h3 className="text-base font-bold text-white">4. No Unauthorized Disclosure</h3>
              <p>
                Under no circumstances do we sell, rent, or distribute patient health data to third-party marketing entities or unverified third parties.
              </p>
            </div>
          ) : (
            <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
              <h3 className="text-base font-bold text-white">1. Scope of Digital & Clinical Appointments</h3>
              <p>
                Appointments booked through Yodha Health Care represent scheduled medical consultations with board-certified physicians. In-person visits take place at our medical towers; video consultations are conducted via encrypted telehealth software.
              </p>

              <h3 className="text-base font-bold text-white">2. Cancellation & Rescheduling Protocol</h3>
              <p>
                Patients may reschedule or cancel their consultation up to 2 hours prior to the scheduled slot with zero financial penalty. In the event of emergency medical faculty callouts, our central concierge will offer immediate alternative consultation slots.
              </p>

              <h3 className="text-base font-bold text-white">3. Emergency Situations</h3>
              <p>
                If you are experiencing life-threatening symptoms (such as acute chest pain, suspected stroke, loss of consciousness, or severe trauma), you must not wait for an online video consultation; call our 24/7 Level-1 Trauma Hotline at +91 99000 88000 immediately.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
