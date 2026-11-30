import React from 'react';
import { useApp } from '../../context/AppContext';
import { Doctor } from '../../types';
import { Star, Calendar, ArrowRight, ShieldCheck, MapPin, Languages } from 'lucide-react';

export const FeaturedDoctors: React.FC = () => {
  const { doctors, startBooking, setDoctorProfileModal, setActiveView } = useApp();

  const handleBookDoctor = (doc: Doctor) => {
    startBooking(doc, null);
  };

  return (
    <section className="py-20 bg-midnight-900 border-t border-slate-800/80 text-left relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-royal-500/10 border border-royal-500/25 text-xs font-semibold text-royal-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Internationally Board-Certified Faculty</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading">
              Distinguished Medical Luminaries
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Consult with globally celebrated department chiefs, pioneering robotic surgeons, and patient-first clinicians dedicated to your total recovery.
            </p>
          </div>

          <button
            onClick={() => setActiveView('doctors')}
            className="inline-flex items-center gap-2 text-sm font-bold text-cyan-glow hover:text-white transition-colors group"
          >
            <span>Browse Full Faculty Directory</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Doctor Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.slice(0, 4).map(doc => (
            <div
              key={doc.id}
              className="rounded-3xl glass-card overflow-hidden border border-slate-800 flex flex-col justify-between group hover:border-cyan-glow/40 transition-all duration-300 shadow-xl"
            >
              {/* Doctor Photo & Badges */}
              <div className="relative h-64 overflow-hidden bg-midnight-950">
                <img
                  src={doc.avatarUrl}
                  alt={doc.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-transparent to-transparent" />

                {/* Rating Badge */}
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-midnight-950/85 backdrop-blur-md border border-slate-700/80 flex items-center gap-1.5 shadow-md">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span className="text-xs font-bold text-white">{doc.rating}</span>
                  <span className="text-[10px] text-slate-400">({doc.reviewCount})</span>
                </div>

                {/* Experience Pill */}
                <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-royal-600/90 backdrop-blur-md text-white text-[11px] font-semibold">
                  {doc.experienceYears}+ Yrs Clinical Excellence
                </div>
              </div>

              {/* Doctor Details */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-xs font-semibold text-cyan-glow uppercase tracking-wider block">
                    {doc.specialityName}
                  </span>
                  <h3
                    onClick={() => setDoctorProfileModal(doc)}
                    className="text-base font-bold text-white group-hover:text-cyan-glow transition-colors mt-0.5 cursor-pointer leading-snug"
                  >
                    {doc.name}
                  </h3>
                  <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5 font-medium">
                    {doc.qualifications}
                  </p>

                  <div className="pt-3 border-t border-slate-800/80 space-y-1.5 text-xs text-slate-300">
                    <div className="flex items-center gap-1.5 text-slate-400 text-[11px]">
                      <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      <span className="truncate">{doc.roomNumber}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-400 text-[11px]">
                      <Languages className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      <span className="truncate">{doc.languages.join(', ')}</span>
                    </div>
                  </div>
                </div>

                {/* Pricing & Booking Row */}
                <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase text-slate-500 font-semibold block">
                      Consultation Fee
                    </span>
                    <span className="text-base font-black text-white">
                      ₹{doc.consultationFee.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setDoctorProfileModal(doc)}
                      className="px-2.5 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700 transition-colors"
                      title="View Biography & Awards"
                    >
                      Bio
                    </button>
                    <button
                      onClick={() => handleBookDoctor(doc)}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold bg-royal-600 hover:bg-royal-500 text-white transition-all shadow-md flex items-center gap-1.5"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Book</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
