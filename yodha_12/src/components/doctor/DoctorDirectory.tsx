import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Doctor } from '../../types';
import {
  Search,
  Filter,
  Star,
  Calendar,
  Languages,
  MapPin,
  GraduationCap,
  Sparkles,
  ArrowUpDown
} from 'lucide-react';

export const DoctorDirectory: React.FC = () => {
  const { doctors, specialities, startBooking, setDoctorProfileModal } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpeciality, setSelectedSpeciality] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [sortBy, setSortBy] = useState<'experience' | 'rating' | 'feeAsc' | 'feeDesc'>('experience');

  const filteredDoctors = useMemo(() => {
    return doctors
      .filter(doc => {
        const matchesSearch =
          doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          doc.specialityName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          doc.qualifications.toLowerCase().includes(searchQuery.toLowerCase()) ||
          doc.languages.some(l => l.toLowerCase().includes(searchQuery.toLowerCase()));

        const matchesSpec = selectedSpeciality === 'All' || doc.specialityId === selectedSpeciality;
        const matchesStatus = selectedStatus === 'All' || doc.status === selectedStatus;

        return matchesSearch && matchesSpec && matchesStatus;
      })
      .sort((a, b) => {
        if (sortBy === 'experience') return b.experienceYears - a.experienceYears;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'feeAsc') return a.consultationFee - b.consultationFee;
        if (sortBy === 'feeDesc') return b.consultationFee - a.consultationFee;
        return 0;
      });
  }, [doctors, searchQuery, selectedSpeciality, selectedStatus, sortBy]);

  return (
    <div className="py-12 bg-midnight-950 text-left min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Page Title & Breadcrumb */}
        <div className="mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-royal-500/10 border border-royal-500/20 text-xs font-semibold text-cyan-glow">
            <Sparkles className="w-3.5 h-3.5" />
            <span>World-Class Medical Faculty</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white font-heading tracking-tight">
            Consult Our Specialist Faculty
          </h1>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl leading-relaxed">
            Search and connect directly with internationally celebrated clinicians, department directors, and robotic surgeons at Yodha Health Care.
          </p>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="p-5 rounded-3xl glass-card border border-slate-800 mb-10 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Search Input (5 cols) */}
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search by doctor name, symptom, or qualification..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-midnight-950 border border-slate-700 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-glow placeholder-slate-500"
              />
            </div>

            {/* Speciality Dropdown (3 cols) */}
            <div className="md:col-span-3">
              <select
                value={selectedSpeciality}
                onChange={e => setSelectedSpeciality(e.target.value)}
                aria-label="Filter by department"
                className="w-full py-2.5 px-3.5 rounded-xl bg-midnight-950 border border-slate-700 text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-cyan-glow cursor-pointer"
              >
                <option value="All">All Specialities</option>
                {specialities.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Availability Filter (2 cols) */}
            <div className="md:col-span-2">
              <select
                value={selectedStatus}
                onChange={e => setSelectedStatus(e.target.value)}
                aria-label="Filter by doctor availability"
                className="w-full py-2.5 px-3 rounded-xl bg-midnight-950 border border-slate-700 text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-cyan-glow cursor-pointer"
              >
                <option value="All">All Doctors</option>
                <option value="Active">Available Today</option>
                <option value="On Leave">On Leave</option>
              </select>
            </div>

            {/* Sort Filter (2 cols) */}
            <div className="md:col-span-2">
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value as any)}
                aria-label="Sort doctors list"
                className="w-full py-2.5 px-3 rounded-xl bg-midnight-950 border border-slate-700 text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-cyan-glow cursor-pointer"
              >
                <option value="experience">Experience: High</option>
                <option value="rating">Rating: High</option>
                <option value="feeAsc">Fee: Low to High</option>
                <option value="feeDesc">Fee: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between mb-6 text-xs text-slate-400">
          <span>Showing <strong className="text-white">{filteredDoctors.length}</strong> qualified medical specialists</span>
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="text-cyan-glow hover:underline">
              Clear search
            </button>
          )}
        </div>

        {/* Doctors Grid */}
        {filteredDoctors.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredDoctors.map(doc => (
              <div
                key={doc.id}
                className="rounded-3xl glass-card overflow-hidden border border-slate-800 flex flex-col justify-between group hover:border-cyan-glow/40 transition-all duration-300 shadow-xl"
              >
                <div className="relative h-60 overflow-hidden bg-midnight-950">
                  <img
                    src={doc.avatarUrl}
                    alt={doc.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-transparent to-transparent" />

                  {/* Rating Badge */}
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-midnight-950/85 backdrop-blur-md border border-slate-700/80 flex items-center gap-1 shadow-md">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span className="text-xs font-bold text-white">{doc.rating}</span>
                  </div>

                  {/* Status Indicator */}
                  <div className="absolute bottom-3 left-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      doc.status === 'Active'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    }`}>
                      {doc.status}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-[11px] font-bold text-cyan-glow uppercase tracking-wider block">
                      {doc.specialityName}
                    </span>
                    <h3
                      onClick={() => setDoctorProfileModal(doc)}
                      className="text-base font-bold text-white group-hover:text-cyan-glow transition-colors mt-0.5 cursor-pointer leading-snug"
                    >
                      {doc.name}
                    </h3>
                    <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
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
                      <span className="text-[10px] uppercase text-slate-500 font-semibold block">Fee</span>
                      <span className="text-base font-black text-white">₹{doc.consultationFee}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setDoctorProfileModal(doc)}
                        className="px-2.5 py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 transition-colors"
                      >
                        Bio
                      </button>
                      <button
                        onClick={() => startBooking(doc, null)}
                        disabled={doc.status !== 'Active'}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md ${
                          doc.status === 'Active'
                            ? 'bg-royal-600 hover:bg-royal-500 text-white'
                            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        }`}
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
        ) : (
          <div className="py-16 text-center rounded-3xl bg-midnight-900 border border-slate-800 space-y-3">
            <GraduationCap className="w-12 h-12 text-slate-600 mx-auto" />
            <h4 className="text-lg font-bold text-white">No doctors match your criteria</h4>
            <p className="text-xs text-slate-400">Try adjusting your filters or search keywords.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedSpeciality('All');
                setSelectedStatus('All');
              }}
              className="px-4 py-2 rounded-xl bg-royal-600 text-white text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
