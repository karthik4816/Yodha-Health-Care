import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Doctor, Speciality, ConsultationType } from '../../types';
import confetti from 'canvas-confetti';
import { QRCodeSVG } from 'qrcode.react';
import {
  Calendar,
  Clock,
  User,
  ShieldCheck,
  Video,
  Building,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  X,
  Printer,
  Sparkles,
  AlertCircle
} from 'lucide-react';

export const AppointmentBookingModal: React.FC = () => {
  const {
    bookingModalOpen,
    setBookingModalOpen,
    preselectedDoctor,
    preselectedSpeciality,
    doctors,
    specialities,
    bookAppointment,
    currentUser,
    setSelectedAppointmentForReceipt,
    addToast
  } = useApp();

  const [currentStep, setCurrentStep] = useState<number>(1);

  // Form State
  const [selectedSpeciality, setSelectedSpeciality] = useState<Speciality | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  const [consultationType, setConsultationType] = useState<ConsultationType>('In-person');

  // Patient Info State
  const [patientName, setPatientName] = useState<string>('');
  const [patientEmail, setPatientEmail] = useState<string>('');
  const [patientPhone, setPatientPhone] = useState<string>('');
  const [patientAge, setPatientAge] = useState<string>('36');
  const [patientGender, setPatientGender] = useState<string>('Male');
  const [symptoms, setSymptoms] = useState<string>('');
  const [previousHistory, setPreviousHistory] = useState<string>('');

  // Confirmation result
  const [bookedAppointment, setBookedAppointment] = useState<any>(null);

  // Sync preselected
  useEffect(() => {
    if (bookingModalOpen) {
      if (preselectedDoctor) {
        setSelectedDoctor(preselectedDoctor);
        const spec = specialities.find(s => s.id === preselectedDoctor.specialityId) || null;
        setSelectedSpeciality(spec);
        setCurrentStep(3); // Jump right to date pick
      } else if (preselectedSpeciality) {
        setSelectedSpeciality(preselectedSpeciality);
        setSelectedDoctor(null);
        setCurrentStep(2); // Jump to doctor selection
      } else {
        setSelectedSpeciality(null);
        setSelectedDoctor(null);
        setCurrentStep(1);
      }

      // Prefill if patient logged in
      if (currentUser) {
        setPatientName(currentUser.name || '');
        setPatientEmail(currentUser.email || '');
        setPatientPhone(currentUser.phone || '');
      }

      // Default date to tomorrow if not set
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setSelectedDate(tomorrow.toISOString().split('T')[0]);
      setSelectedTimeSlot('');
      setBookedAppointment(null);
    }
  }, [bookingModalOpen, preselectedDoctor, preselectedSpeciality, currentUser, specialities]);

  if (!bookingModalOpen) return null;

  // Filter doctors for the chosen specialty
  const availableDoctors = selectedSpeciality
    ? doctors.filter(d => d.specialityId === selectedSpeciality.id && d.status === 'Active')
    : doctors.filter(d => d.status === 'Active');

  // Generate 7 upcoming dates
  const upcomingDates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return {
      full: d.toISOString().split('T')[0],
      dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNumber: d.getDate(),
      month: d.toLocaleDateString('en-US', { month: 'short' })
    };
  });

  // Time slots for selected doctor
  const timeSlots = selectedDoctor?.timeSlots || [
    '09:00 AM',
    '10:30 AM',
    '11:45 AM',
    '02:15 PM',
    '03:45 PM',
    '05:00 PM'
  ];

  const handleConfirmBooking = () => {
    if (!selectedDoctor) return;

    try {
      const appt = bookAppointment({
        patientId: currentUser?.id || 'pat-' + Date.now().toString().slice(-4),
        patientName: patientName || 'Valued Patient',
        patientEmail: patientEmail || 'patient@yodha.com',
        patientPhone: patientPhone || '+91 98765 00000',
        doctorId: selectedDoctor.id,
        doctorName: selectedDoctor.name,
        doctorSpeciality: selectedDoctor.specialityName,
        doctorAvatar: selectedDoctor.avatarUrl,
        date: selectedDate,
        timeSlot: selectedTimeSlot || '10:00 AM',
        consultationType,
        symptoms: symptoms || 'General medical review and clinical consultation',
        previousHistory,
        consultationFee: selectedDoctor.consultationFee,
        paymentStatus: 'Paid'
      });

      setBookedAppointment(appt);
      setCurrentStep(8);

      // Trigger Confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // Safe fallback
      }
    } catch (err) {
      // Conflict toast handled in context
    }
  };

  const handleClose = () => {
    setBookingModalOpen(false);
    setCurrentStep(1);
    setBookedAppointment(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-midnight-900 border border-royal-500/40 rounded-3xl shadow-2xl overflow-hidden text-left my-8">
        {/* Modal Top Header */}
        <div className="bg-midnight-950 border-b border-slate-800 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-royal-600/20 border border-cyan-glow/40 flex items-center justify-center text-cyan-glow">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white leading-tight">
                Hospital Appointment Booking
              </h3>
              <p className="text-xs text-slate-400">
                Step {currentStep} of 8 • Fast-Track Digital Consultation
              </p>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Bar */}
        <div className="w-full bg-slate-800 h-1">
          <div
            className="bg-gradient-to-r from-royal-500 to-cyan-glow h-full transition-all duration-300"
            style={{ width: `${(currentStep / 8) * 100}%` }}
          />
        </div>

        {/* Step Content */}
        <div className="p-6 sm:p-8 max-h-[72vh] overflow-y-auto">
          {/* STEP 1: Select Speciality */}
          {currentStep === 1 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <span className="text-xs font-bold text-cyan-glow uppercase tracking-wider">
                  Step 1
                </span>
                <h4 className="text-xl font-bold text-white">Select Medical Speciality</h4>
                <p className="text-xs text-slate-400">
                  Choose the clinical department matching your symptoms or therapeutic need.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {specialities.map(spec => (
                  <button
                    key={spec.id}
                    onClick={() => {
                      setSelectedSpeciality(spec);
                      setSelectedDoctor(null);
                      setCurrentStep(2);
                    }}
                    className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3.5 group ${
                      selectedSpeciality?.id === spec.id
                        ? 'bg-royal-600/20 border-cyan-glow text-white shadow-glow-cyan/20'
                        : 'bg-navy-surface border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-midnight-950 flex items-center justify-center text-cyan-glow shrink-0 group-hover:scale-105 transition-transform">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-white group-hover:text-cyan-glow transition-colors">
                        {spec.name}
                      </h5>
                      <p className="text-xs text-slate-400 line-clamp-2 mt-0.5">
                        {spec.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: Select Doctor */}
          {currentStep === 2 && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-cyan-glow uppercase tracking-wider">
                    Step 2
                  </span>
                  <h4 className="text-xl font-bold text-white">Select Your Specialist</h4>
                  <p className="text-xs text-slate-400">
                    {selectedSpeciality ? `Department: ${selectedSpeciality.name}` : 'All Departments'}
                  </p>
                </div>
                {selectedSpeciality && (
                  <button
                    onClick={() => setSelectedSpeciality(null)}
                    className="text-xs text-cyan-glow hover:underline"
                  >
                    Clear Filter
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {availableDoctors.map(doc => (
                  <div
                    key={doc.id}
                    onClick={() => {
                      setSelectedDoctor(doc);
                      setCurrentStep(3);
                    }}
                    className={`p-4 rounded-2xl border text-left cursor-pointer transition-all flex items-start gap-3.5 ${
                      selectedDoctor?.id === doc.id
                        ? 'bg-royal-600/20 border-cyan-glow shadow-glow-cyan/20'
                        : 'bg-navy-surface border-slate-800 hover:border-slate-700 hover:bg-slate-800/60'
                    }`}
                  >
                    <img
                      src={doc.avatarUrl}
                      alt={doc.name}
                      className="w-14 h-14 rounded-xl object-cover shrink-0 border border-slate-700"
                    />
                    <div className="flex-1 min-w-0">
                      <h5 className="text-sm font-bold text-white leading-tight truncate">
                        {doc.name}
                      </h5>
                      <p className="text-xs text-cyan-glow truncate mt-0.5">{doc.specialityName}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">{doc.experienceYears}+ Yrs Exp</p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-xs font-bold text-white">₹{doc.consultationFee}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-semibold">
                          Available
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Select Date */}
          {currentStep === 3 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <span className="text-xs font-bold text-cyan-glow uppercase tracking-wider">
                  Step 3
                </span>
                <h4 className="text-xl font-bold text-white">Choose Appointment Date</h4>
                <p className="text-xs text-slate-400">
                  Consulting with <span className="text-white font-semibold">{selectedDoctor?.name}</span>
                </p>
              </div>

              {/* 7-Day Visual Strip */}
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2.5 pt-3">
                {upcomingDates.map((item, idx) => {
                  const isSelected = selectedDate === item.full;
                  return (
                    <button
                      key={idx}
                      onClick={() => setSelectedDate(item.full)}
                      className={`p-3 rounded-2xl border text-center transition-all ${
                        isSelected
                          ? 'bg-gradient-to-b from-royal-600 to-cyan-glow text-white border-transparent shadow-glow-blue'
                          : 'bg-navy-surface border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-800'
                      }`}
                    >
                      <span className="text-[11px] uppercase font-semibold block">{item.dayName}</span>
                      <span className="text-xl font-black block my-1">{item.dayNumber}</span>
                      <span className="text-[10px] block opacity-80">{item.month}</span>
                    </button>
                  );
                })}
              </div>

              {/* Direct date picker */}
              <div className="pt-4 flex items-center gap-3">
                <label className="text-xs text-slate-400 font-medium">Or pick any upcoming date:</label>
                <input
                  type="date"
                  value={selectedDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={e => setSelectedDate(e.target.value)}
                  className="bg-navy-surface border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-glow cursor-pointer"
                />
              </div>
            </div>
          )}

          {/* STEP 4: Select Time Slot */}
          {currentStep === 4 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <span className="text-xs font-bold text-cyan-glow uppercase tracking-wider">
                  Step 4
                </span>
                <h4 className="text-xl font-bold text-white">Select Time Slot</h4>
                <p className="text-xs text-slate-400">
                  Date: <span className="text-white font-semibold">{selectedDate}</span> with{' '}
                  <span className="text-white font-semibold">{selectedDoctor?.name}</span>
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3">
                {timeSlots.map((slot, idx) => {
                  const isSelected = selectedTimeSlot === slot;
                  return (
                    <button
                      key={idx}
                      onClick={() => setSelectedTimeSlot(slot)}
                      className={`p-3.5 rounded-2xl border text-center font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                        isSelected
                          ? 'bg-royal-600 border-cyan-glow text-white shadow-glow-blue'
                          : 'bg-navy-surface border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-800'
                      }`}
                    >
                      <Clock className="w-4 h-4 text-cyan-glow" />
                      <span>{slot}</span>
                    </button>
                  );
                })}
              </div>

              <div className="p-3.5 rounded-xl bg-midnight-950 border border-slate-800 text-xs text-slate-400 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zero Double Booking Guaranteed: Real-time appointment slot locked exclusively for 10 minutes.</span>
              </div>
            </div>
          )}

          {/* STEP 5: Patient Information */}
          {currentStep === 5 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <span className="text-xs font-bold text-cyan-glow uppercase tracking-wider">
                  Step 5
                </span>
                <h4 className="text-xl font-bold text-white">Patient Clinical Details</h4>
                <p className="text-xs text-slate-400">
                  Please provide accurate information for clinical triage and hospital records.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Patient Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={patientName}
                    onChange={e => setPatientName(e.target.value)}
                    placeholder="e.g. Arjun Nambiar"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-navy-surface border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-glow"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={patientEmail}
                    onChange={e => setPatientEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-navy-surface border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-glow"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Mobile Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={patientPhone}
                    onChange={e => setPatientPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-navy-surface border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-glow"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">
                      Age
                    </label>
                    <input
                      type="number"
                      value={patientAge}
                      onChange={e => setPatientAge(e.target.value)}
                      placeholder="35"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-navy-surface border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-glow"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">
                      Gender
                    </label>
                    <select
                      value={patientGender}
                      onChange={e => setPatientGender(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-navy-surface border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-glow"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Chief Complaint / Primary Symptoms *
                  </label>
                  <textarea
                    rows={3}
                    value={symptoms}
                    onChange={e => setSymptoms(e.target.value)}
                    placeholder="Briefly describe the symptoms, discomfort duration, or reason for appointment..."
                    className="w-full px-3.5 py-2 rounded-xl bg-navy-surface border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-glow resize-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 6: Consultation Type */}
          {currentStep === 6 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <span className="text-xs font-bold text-cyan-glow uppercase tracking-wider">
                  Step 6
                </span>
                <h4 className="text-xl font-bold text-white">Select Consultation Mode</h4>
                <p className="text-xs text-slate-400">
                  Select whether you would like to visit the hospital suites in-person or connect remotely.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                <button
                  type="button"
                  onClick={() => setConsultationType('In-person')}
                  className={`p-6 rounded-2xl border text-left transition-all ${
                    consultationType === 'In-person'
                      ? 'bg-royal-600/20 border-cyan-glow shadow-glow-cyan/20'
                      : 'bg-navy-surface border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-midnight-950 flex items-center justify-center text-cyan-glow mb-4">
                    <Building className="w-6 h-6" />
                  </div>
                  <h5 className="text-base font-bold text-white mb-1">In-Person Consultation</h5>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Physical evaluation at Yodha Main Medical Campus with priority triage, nursing vitals check, and instant diagnostic imaging access.
                  </p>
                  <span className="inline-block mt-3 text-[11px] font-bold text-cyan-glow">
                    Location: Main Tower Suite
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setConsultationType('Online Video')}
                  className={`p-6 rounded-2xl border text-left transition-all ${
                    consultationType === 'Online Video'
                      ? 'bg-royal-600/20 border-cyan-glow shadow-glow-cyan/20'
                      : 'bg-navy-surface border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-midnight-950 flex items-center justify-center text-vital-pink mb-4">
                    <Video className="w-6 h-6" />
                  </div>
                  <h5 className="text-base font-bold text-white mb-1">Online HD Telehealth Video</h5>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Encrypted browser-based video consultation with digital prescription and lab order generated straight to your patient locker.
                  </p>
                  <span className="inline-block mt-3 text-[11px] font-bold text-vital-pink">
                    Zero Install Required • HIPAA Secure
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* STEP 7: Review & Financial Summary */}
          {currentStep === 7 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <span className="text-xs font-bold text-cyan-glow uppercase tracking-wider">
                  Step 7
                </span>
                <h4 className="text-xl font-bold text-white">Review & Confirm Appointment</h4>
                <p className="text-xs text-slate-400">
                  Please verify your clinical appointment details prior to final registration.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-midnight-950 border border-slate-800 space-y-4">
                <div className="flex items-center gap-4 pb-4 border-b border-slate-800">
                  <img
                    src={selectedDoctor?.avatarUrl}
                    alt={selectedDoctor?.name}
                    className="w-14 h-14 rounded-2xl object-cover border border-cyan-glow/40"
                  />
                  <div>
                    <h5 className="text-base font-bold text-white">{selectedDoctor?.name}</h5>
                    <p className="text-xs text-cyan-glow font-medium">{selectedDoctor?.specialityName}</p>
                    <p className="text-[11px] text-slate-400">{selectedDoctor?.roomNumber}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div>
                    <span className="text-slate-500 uppercase font-semibold text-[10px] block">Date</span>
                    <span className="font-bold text-white">{selectedDate}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 uppercase font-semibold text-[10px] block">Time Slot</span>
                    <span className="font-bold text-white">{selectedTimeSlot || '10:00 AM'}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 uppercase font-semibold text-[10px] block">Mode</span>
                    <span className="font-bold text-cyan-glow">{consultationType}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 uppercase font-semibold text-[10px] block">Patient</span>
                    <span className="font-bold text-white truncate block">{patientName || 'Patient'}</span>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="pt-4 border-t border-slate-800 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>Specialist Consultation Fee</span>
                    <span className="font-semibold text-white">₹{selectedDoctor?.consultationFee}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Digital Hospital Health Tech & Admin Fee</span>
                    <span className="font-semibold text-emerald-400">FREE (Waived)</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-slate-800">
                    <span>Total Payable</span>
                    <span className="text-cyan-glow font-black text-base">₹{selectedDoctor?.consultationFee}</span>
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-navy-surface border border-slate-800 flex items-center gap-3 text-xs text-slate-300">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>
                  By confirming, a verified appointment token is registered in the hospital central database. Zero cancellation fee applies up to 2 hours prior.
                </span>
              </div>
            </div>
          )}

          {/* STEP 8: Confirmation & Digital Slip */}
          {currentStep === 8 && bookedAppointment && (
            <div className="space-y-6 text-center">
              <div className="w-16 h-16 rounded-3xl bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center text-emerald-400 mx-auto animate-bounce">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Appointment Confirmed & Synced
                </span>
                <h4 className="text-2xl font-black text-white mt-1">
                  You're Booked at Yodha Health Care!
                </h4>
                <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
                  A confirmation SMS & email have been delivered. Your scannable check-in QR pass is ready below.
                </p>
              </div>

              {/* Printable Appointment Pass / Slip */}
              <div className="p-6 rounded-3xl bg-midnight-950 border-2 border-royal-500/40 text-left max-w-md mx-auto shadow-2xl relative">
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gold-champagne tracking-wider">Official Check-in Token</span>
                    <p className="text-lg font-black text-white">{bookedAppointment.id}</p>
                  </div>
                  <div className="p-1 rounded-xl bg-white">
                    <QRCodeSVG value={`https://yodhahealthcare.com/checkin/${bookedAppointment.id}`} size={64} />
                  </div>
                </div>

                <div className="py-4 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Doctor:</span>
                    <span className="font-bold text-white">{bookedAppointment.doctorName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Department:</span>
                    <span className="font-semibold text-cyan-glow">{bookedAppointment.doctorSpeciality}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Date & Slot:</span>
                    <span className="font-bold text-white">{bookedAppointment.date} • {bookedAppointment.timeSlot}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Consultation Mode:</span>
                    <span className="font-bold text-white">{bookedAppointment.consultationType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Patient:</span>
                    <span className="font-bold text-white">{bookedAppointment.patientName}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Confirmed
                  </span>
                  <span className="text-slate-400">Payment: Paid (₹{bookedAppointment.consultationFee})</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={() => {
                    setSelectedAppointmentForReceipt(bookedAppointment);
                    handleClose();
                  }}
                  className="px-5 py-2.5 rounded-xl bg-royal-600 hover:bg-royal-500 text-white font-semibold text-xs flex items-center gap-2 shadow-md"
                >
                  <Printer className="w-4 h-4" />
                  <span>Download / Print Full Slip</span>
                </button>

                <button
                  onClick={handleClose}
                  className="px-5 py-2.5 rounded-xl bg-navy-surface hover:bg-slate-800 text-slate-200 font-semibold text-xs border border-slate-700"
                >
                  Return to Dashboard
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Modal Bottom Step Controls (For steps 1-7) */}
        {currentStep < 8 && (
          <div className="bg-midnight-950 border-t border-slate-800 px-6 py-4 flex items-center justify-between">
            <button
              onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
              disabled={currentStep === 1}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                currentStep === 1
                  ? 'opacity-40 cursor-not-allowed text-slate-500'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <button
              onClick={() => {
                if (currentStep === 1 && !selectedSpeciality) {
                  addToast('Please select a specialty', 'Click on any department to proceed.', 'warning');
                  return;
                }
                if (currentStep === 2 && !selectedDoctor) {
                  addToast('Please select a doctor', 'Choose a specialist to continue.', 'warning');
                  return;
                }
                if (currentStep === 3 && !selectedDate) {
                  addToast('Please select a date', 'Choose an available appointment date.', 'warning');
                  return;
                }
                if (currentStep === 4 && !selectedTimeSlot) {
                  setSelectedTimeSlot(timeSlots[0]); // default
                }
                if (currentStep === 5 && !patientName) {
                  setPatientName(currentUser?.name || 'Valued Patient');
                }
                if (currentStep === 7) {
                  handleConfirmBooking();
                  return;
                }
                setCurrentStep(prev => prev + 1);
              }}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-royal-600 to-cyan-glow text-white text-xs font-bold flex items-center gap-1.5 shadow-glow-blue hover:brightness-110 transition-all"
            >
              <span>{currentStep === 7 ? 'Confirm & Book Appointment' : 'Continue'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
