import React from 'react';
import { useApp } from '../../context/AppContext';
import { Doctor } from '../../types';
import {
  X,
  Star,
  Calendar,
  MapPin,
  Languages,
  Award,
  GraduationCap,
  Clock,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export const DoctorProfileModal: React.FC = () => {
  const { doctorProfileModal, setDoctorProfileModal, startBooking, reviews } = useApp();

  if (!doctorProfileModal) return null;

  const doc = doctorProfileModal;
  const docReviews = reviews.filter(r => r.doctorId === doc.id || r.doctorName === doc.name);

  const handleBookNow = () => {
    const chosenDoc = doc;
    setDoctorProfileModal(null);
    startBooking(chosenDoc, null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-midnight-900 border border-royal-500/40 rounded-3xl shadow-2xl overflow-hidden text-left my-8">
        {/* Header Ribbon */}
        <div className="bg-midnight-950 border-b border-slate-800 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-cyan-glow" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Verified Medical Faculty Profile
            </span>
          </div>
          <button
            onClick={() => setDoctorProfileModal(null)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Top Profile Card */}
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden shrink-0 border-2 border-royal-500/40 shadow-xl">
              <img src={doc.avatarUrl} alt={doc.name} className="w-full h-full object-cover object-top" />
              <div className="absolute bottom-1 right-1 px-2 py-0.5 rounded-full bg-emerald-500/90 text-white text-[10px] font-bold">
                {doc.status}
              </div>
            </div>

            <div className="flex-1 min-w-0 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-glow">
                {doc.specialityName}
              </span>
              <h2 className="text-2xl font-black text-white leading-tight">
                {doc.name}
              </h2>
              <p className="text-sm font-semibold text-slate-300">{doc.title}</p>
              <p className="text-xs text-slate-400 flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-royal-400 shrink-0" />
                <span>{doc.qualifications}</span>
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-navy-surface border border-slate-700">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="font-bold text-white">{doc.rating}</span>
                  <span className="text-slate-400">({doc.reviewCount} reviews)</span>
                </div>
                <div className="px-2.5 py-1 rounded-lg bg-navy-surface border border-slate-700 text-slate-300">
                  <span className="font-bold text-cyan-glow">{doc.experienceYears}+ Years</span> Experience
                </div>
                <div className="px-2.5 py-1 rounded-lg bg-royal-600/20 border border-royal-500/30 text-white">
                  Fee: <span className="font-bold text-cyan-glow">₹{doc.consultationFee}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Biography */}
          <div className="p-5 rounded-2xl bg-midnight-950 border border-slate-800 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Award className="w-4 h-4 text-gold-champagne" />
              Clinical Background & Specialization
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {doc.bio}
            </p>
          </div>

          {/* Practice Location & Schedule */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-navy-surface border border-slate-800 space-y-2">
              <span className="font-bold text-white flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-cyan-glow" /> Hospital Location
              </span>
              <p className="text-slate-300">{doc.hospitalLocation}</p>
              <p className="text-cyan-glow font-medium">{doc.roomNumber}</p>
            </div>

            <div className="p-4 rounded-xl bg-navy-surface border border-slate-800 space-y-2">
              <span className="font-bold text-white flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-royal-400" /> Available Days & Shifts
              </span>
              <p className="text-slate-300">Days: {doc.availableDays.join(', ')}</p>
              <p className="text-slate-400 text-[11px]">Slots: {doc.timeSlots.slice(0, 3).join(' • ')} etc.</p>
            </div>
          </div>

          {/* Languages Spoken */}
          <div className="p-4 rounded-xl bg-midnight-950 border border-slate-800 flex items-center gap-2 text-xs">
            <Languages className="w-4 h-4 text-cyan-glow" />
            <span className="text-slate-400">Languages Spoken for Consultation:</span>
            <span className="font-bold text-white">{doc.languages.join(', ')}</span>
          </div>

          {/* Patient Reviews for this Doctor */}
          {docReviews.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Patient Feedback
              </h4>
              <div className="space-y-2.5">
                {docReviews.map(r => (
                  <div key={r.id} className="p-3.5 rounded-xl bg-navy-surface border border-slate-800 text-xs">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-white flex items-center gap-1">
                        {r.patientName}
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-glow inline" />
                      </span>
                      <div className="flex items-center text-amber-400">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span className="text-[11px] ml-1 font-bold">{r.rating}.0</span>
                      </div>
                    </div>
                    <p className="text-slate-300 italic">"{r.comment}"</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom CTA */}
        <div className="bg-midnight-950 border-t border-slate-800 px-6 py-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase text-slate-500 font-semibold block">
              Consultation Fee
            </span>
            <span className="text-lg font-black text-white">₹{doc.consultationFee}</span>
          </div>

          <button
            onClick={handleBookNow}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-royal-600 to-cyan-glow text-white text-xs font-bold flex items-center gap-2 shadow-glow-blue hover:brightness-110 transition-all"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Appointment with {doc.name.split(' ')[1]}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
