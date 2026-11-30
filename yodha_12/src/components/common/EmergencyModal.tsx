import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PhoneCall, AlertOctagon, Ambulance, ShieldAlert, HeartPulse, MapPin, X, CheckCircle2 } from 'lucide-react';

export const EmergencyModal: React.FC = () => {
  const { emergencyModalOpen, setEmergencyModalOpen, addToast } = useApp();
  const [dispatchRequested, setDispatchRequested] = useState(false);
  const [ambulanceETA, setAmbulanceETA] = useState(6);

  if (!emergencyModalOpen) return null;

  const handleRequestAmbulance = () => {
    setDispatchRequested(true);
    addToast('Ambulance Dispatched', 'GPS-tracked Advanced Cardiac Life Support ambulance en route.', 'warning');
    const interval = setInterval(() => {
      setAmbulanceETA(prev => (prev > 1 ? prev - 1 : 1));
    }, 4000);
    setTimeout(() => clearInterval(interval), 25000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-2xl bg-midnight-900 border-2 border-rose-500/50 rounded-2xl shadow-2xl overflow-hidden text-left">
        {/* Top Emergency Beacon Bar */}
        <div className="bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 px-6 py-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center animate-pulse">
              <AlertOctagon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight">24/7 Level-1 Emergency & Trauma Care</h2>
              <p className="text-xs text-rose-100">Zero-Delay Triage • Air & Road Ambulance Services</p>
            </div>
          </div>
          <button
            onClick={() => {
              setEmergencyModalOpen(false);
              setDispatchRequested(false);
            }}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Immediate Call Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href="tel:+919900088000"
              className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 text-white shadow-lg hover:brightness-110 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <PhoneCall className="w-6 h-6 text-white animate-bounce" />
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-rose-100">Direct Trauma Helpline</span>
                <p className="text-xl font-black tracking-tight">+91 99000 88000</p>
                <span className="text-[11px] text-rose-100">Instant connection to ER Surgeon</span>
              </div>
            </a>

            <div
              onClick={!dispatchRequested ? handleRequestAmbulance : undefined}
              className={`flex items-center gap-4 p-4 rounded-xl border transition-all cursor-pointer ${
                dispatchRequested
                  ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300'
                  : 'bg-navy-surface border-royal-500/30 text-white hover:border-cyan-glow/50'
              }`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${dispatchRequested ? 'bg-emerald-500/20 text-emerald-400' : 'bg-royal-500/20 text-cyan-glow'}`}>
                {dispatchRequested ? <CheckCircle2 className="w-6 h-6" /> : <Ambulance className="w-6 h-6" />}
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {dispatchRequested ? 'Ambulance En Route' : 'GPS Dispatch'}
                </span>
                <p className="text-lg font-bold">
                  {dispatchRequested ? `ETA: ~${ambulanceETA} mins` : 'Request ALS Ambulance'}
                </p>
                <span className="text-[11px] text-slate-400">
                  {dispatchRequested ? 'Crew alerted with cardiac defibrillator' : 'Live GPS tracking enabled'}
                </span>
              </div>
            </div>
          </div>

          {/* Hospital Location & Helipad Info */}
          <div className="p-4 rounded-xl bg-midnight-950 border border-slate-800 flex items-start gap-3">
            <MapPin className="w-5 h-5 text-cyan-glow shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-semibold text-white">Yodha Health Care Trauma Center & Air Helipad</h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Plot 12-B, Tech Health Valley, Financial District, Hyderabad. Gate 1 Dedicated Emergency Drive-In.
              </p>
            </div>
          </div>

          {/* Critical Triage Guidelines */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              Critical Protocol Quick Reference
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-navy-surface/60 border border-slate-800">
                <span className="font-bold text-rose-400 flex items-center gap-1 mb-1">
                  <HeartPulse className="w-3.5 h-3.5" /> Suspected Heart Attack
                </span>
                <p className="text-slate-300">
                  Heavy chest pressure, radiating arm/jaw pain, cold sweat. Keep patient seated and calm; take Aspirin 300mg if not allergic.
                </p>
              </div>
              <div className="p-3 rounded-lg bg-navy-surface/60 border border-slate-800">
                <span className="font-bold text-amber-400 flex items-center gap-1 mb-1">
                  <AlertOctagon className="w-3.5 h-3.5" /> Stroke Signs (FAST)
                </span>
                <p className="text-slate-300">
                  Face drooping, Arm weakness, Speech difficulty, Time to call emergency immediately. Golden hour is critical.
                </p>
              </div>
              <div className="p-3 rounded-lg bg-navy-surface/60 border border-slate-800">
                <span className="font-bold text-cyan-glow flex items-center gap-1 mb-1">
                  <Ambulance className="w-3.5 h-3.5" /> Acute Trauma / Bleeding
                </span>
                <p className="text-slate-300">
                  Apply firm, continuous pressure with a sterile or clean cloth. Do not remove penetrating objects. Elevate limb if possible.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-midnight-950/80 border-t border-slate-800 flex justify-end">
          <button
            onClick={() => {
              setEmergencyModalOpen(false);
              setDispatchRequested(false);
            }}
            className="px-5 py-2 rounded-xl text-sm font-semibold bg-slate-800 hover:bg-slate-700 text-white transition-colors"
          >
            Close Emergency Panel
          </button>
        </div>
      </div>
    </div>
  );
};
