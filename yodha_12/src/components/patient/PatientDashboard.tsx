import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Appointment, MedicalRecord } from '../../types';
import {
  Calendar,
  Clock,
  FileText,
  Upload,
  Receipt,
  User,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  X,
  Printer,
  ChevronRight,
  Plus,
  Trash2,
  Heart,
  Activity,
  Download,
  HelpCircle,
  Video
} from 'lucide-react';

export const PatientDashboard: React.FC = () => {
  const {
    currentUser,
    userRole,
    appointments,
    medicalRecords,
    payments,
    rescheduleAppointment,
    cancelAppointment,
    uploadMedicalRecord,
    deleteMedicalRecord,
    updatePatientProfile,
    startBooking,
    setSelectedAppointmentForReceipt,
    setPatientAuthModalOpen,
    addToast
  } = useApp();

  const [activeTab, setActiveTab] = useState<'appointments' | 'records' | 'billing' | 'profile' | 'support'>('appointments');
  const [appointmentSubTab, setAppointmentSubTab] = useState<'upcoming' | 'past'>('upcoming');

  // Reschedule Modal State
  const [rescheduleModalApp, setRescheduleModalApp] = useState<Appointment | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState('');
  const [rescheduleTime, setRescheduleTime] = useState('11:00 AM');

  // Cancel Modal State
  const [cancelModalApp, setCancelModalApp] = useState<Appointment | null>(null);
  const [cancelReason, setCancelReason] = useState('');

  // Upload Record State
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [recordTitle, setRecordTitle] = useState('');
  const [recordCategory, setRecordCategory] = useState<MedicalRecord['category']>('Lab Report');
  const [recordNotes, setRecordNotes] = useState('');

  // Profile Edit State
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileName, setProfileName] = useState(currentUser?.name || '');
  const [profilePhone, setProfilePhone] = useState(currentUser?.phone || '');
  const [profileAddress, setProfileAddress] = useState((currentUser as any)?.address || '');
  const [profileBloodGroup, setProfileBloodGroup] = useState((currentUser as any)?.bloodGroup || 'O+');
  const [profileInsurance, setProfileInsurance] = useState((currentUser as any)?.insuranceProvider || '');

  if (!currentUser) {
    return (
      <div className="py-24 max-w-lg mx-auto px-4 text-center space-y-4">
        <User className="w-16 h-16 text-cyan-glow mx-auto opacity-50" />
        <h2 className="text-2xl font-bold text-white">Sign In Required</h2>
        <p className="text-xs text-slate-400">
          Please log into your patient health portal to view your upcoming appointments, prescriptions, and lab records.
        </p>
        <button
          onClick={() => setPatientAuthModalOpen(true)}
          className="px-6 py-2.5 rounded-xl bg-royal-600 hover:bg-royal-500 text-white font-semibold text-xs transition-all shadow-md"
        >
          Open Patient Login
        </button>
      </div>
    );
  }

  // Filter patient appointments
  const myAppointments = appointments.filter(
    a => a.patientId === currentUser.id || a.patientEmail === currentUser.email
  );

  const upcomingAppointments = myAppointments.filter(
    a => a.status === 'Confirmed' || a.status === 'Pending' || a.status === 'Rescheduled'
  );

  const pastAppointments = myAppointments.filter(
    a => a.status === 'Completed' || a.status === 'Cancelled' || a.status === 'Rejected'
  );

  // Statistics
  const totalCount = myAppointments.length;
  const upcomingCount = upcomingAppointments.length;
  const completedCount = myAppointments.filter(a => a.status === 'Completed').length;
  const pendingCount = myAppointments.filter(a => a.status === 'Pending').length;

  const handleConfirmReschedule = () => {
    if (!rescheduleModalApp || !rescheduleDate) {
      addToast('Please select a date', '', 'warning');
      return;
    }
    rescheduleAppointment(rescheduleModalApp.id, rescheduleDate, rescheduleTime);
    setRescheduleModalApp(null);
  };

  const handleConfirmCancel = () => {
    if (!cancelModalApp) return;
    cancelAppointment(cancelModalApp.id, cancelReason);
    setCancelModalApp(null);
    setCancelReason('');
  };

  const handleUploadRecord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recordTitle) {
      addToast('Title required', 'Please name your medical document.', 'warning');
      return;
    }
    uploadMedicalRecord({
      patientId: currentUser.id,
      patientName: currentUser.name,
      title: recordTitle,
      category: recordCategory,
      date: new Date().toISOString().split('T')[0],
      doctorName: 'Yodha Diagnostic Wing',
      fileSize: '1.2 MB',
      fileType: 'Encrypted PDF',
      notes: recordNotes
    });
    setShowUploadModal(false);
    setRecordTitle('');
    setRecordNotes('');
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updatePatientProfile({
      name: profileName,
      phone: profilePhone,
      address: profileAddress,
      bloodGroup: profileBloodGroup,
      insuranceProvider: profileInsurance
    });
    setIsEditingProfile(false);
  };

  return (
    <div className="py-10 bg-midnight-950 text-left min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
        {/* Welcome & Patient Health Card Header */}
        <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-midnight-900 via-navy-surface to-midnight-900 border border-royal-500/30 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'}
                alt={currentUser.name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-cyan-glow/60 shadow-lg"
              />
              <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-midnight-950 flex items-center justify-center">
                <CheckCircle2 className="w-3 h-3 text-white" />
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-cyan-glow/20 text-cyan-glow border border-cyan-glow/30">
                  HEALTH ID: YHC-PID-9821
                </span>
                <span className="text-xs text-slate-400">Verified Patient</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                Welcome, {currentUser.name}
              </h1>
              <p className="text-xs text-slate-300 mt-0.5">
                {currentUser.email} • {currentUser.phone || '+91 98765 43210'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => startBooking()}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-royal-600 to-cyan-glow text-white text-xs font-bold shadow-glow-blue hover:brightness-110 transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Book New Appointment</span>
            </button>

            <button
              onClick={() => setShowUploadModal(true)}
              className="px-4 py-2.5 rounded-xl bg-navy-surface border border-slate-700 text-slate-200 hover:text-white text-xs font-semibold hover:border-cyan-glow/40 transition-colors flex items-center gap-2"
            >
              <Upload className="w-4 h-4 text-cyan-glow" />
              <span>Upload Records</span>
            </button>
          </div>
        </div>

        {/* 4 Dashboard Summary KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl glass-card border border-slate-800">
            <span className="text-[11px] uppercase font-bold text-slate-400 tracking-wider block">
              Total Appointments
            </span>
            <p className="text-2xl font-black text-white mt-1 font-heading">{totalCount}</p>
            <span className="text-[10px] text-slate-500">Lifetime clinic visits</span>
          </div>

          <div className="p-5 rounded-2xl glass-card border border-cyan-glow/30">
            <span className="text-[11px] uppercase font-bold text-cyan-glow tracking-wider block">
              Upcoming
            </span>
            <p className="text-2xl font-black text-cyan-glow mt-1 font-heading">{upcomingCount}</p>
            <span className="text-[10px] text-slate-400">Scheduled consultations</span>
          </div>

          <div className="p-5 rounded-2xl glass-card border border-slate-800">
            <span className="text-[11px] uppercase font-bold text-emerald-400 tracking-wider block">
              Completed
            </span>
            <p className="text-2xl font-black text-emerald-400 mt-1 font-heading">{completedCount}</p>
            <span className="text-[10px] text-slate-500">Post-care concluded</span>
          </div>

          <div className="p-5 rounded-2xl glass-card border border-slate-800">
            <span className="text-[11px] uppercase font-bold text-amber-400 tracking-wider block">
              Pending Confirmation
            </span>
            <p className="text-2xl font-black text-amber-400 mt-1 font-heading">{pendingCount}</p>
            <span className="text-[10px] text-slate-500">In doctor queue</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-800 overflow-x-auto gap-2">
          {[
            { id: 'appointments', label: 'My Appointments', icon: Calendar },
            { id: 'records', label: 'Medical Records & Scans', icon: FileText },
            { id: 'billing', label: 'Invoices & Payments', icon: Receipt },
            { id: 'profile', label: 'Health Profile & Vitals', icon: User },
            { id: 'support', label: 'Hospital Concierge', icon: HelpCircle }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3 px-4 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
                  isActive
                    ? 'border-cyan-glow text-cyan-glow'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: Appointments */}
        {activeTab === 'appointments' && (
          <div className="space-y-6">
            {/* Sub Tabs */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setAppointmentSubTab('upcoming')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  appointmentSubTab === 'upcoming'
                    ? 'bg-royal-600 text-white'
                    : 'bg-navy-surface text-slate-400 hover:text-white'
                }`}
              >
                Upcoming ({upcomingAppointments.length})
              </button>
              <button
                onClick={() => setAppointmentSubTab('past')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  appointmentSubTab === 'past'
                    ? 'bg-royal-600 text-white'
                    : 'bg-navy-surface text-slate-400 hover:text-white'
                }`}
              >
                Past & Concluded ({pastAppointments.length})
              </button>
            </div>

            {/* List */}
            {appointmentSubTab === 'upcoming' ? (
              upcomingAppointments.length > 0 ? (
                <div className="space-y-4">
                  {upcomingAppointments.map(app => (
                    <div
                      key={app.id}
                      className="p-6 rounded-2xl glass-card border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-cyan-glow/40 transition-all shadow-lg"
                    >
                      <div className="flex items-start gap-4">
                        <img
                          src={app.doctorAvatar || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=200&q=80'}
                          alt={app.doctorName}
                          className="w-14 h-14 rounded-2xl object-cover border border-cyan-glow/30 shrink-0"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold text-gold-champagne">{app.id}</span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              app.status === 'Confirmed'
                                ? 'bg-emerald-500/20 text-emerald-400'
                                : app.status === 'Rescheduled'
                                ? 'bg-cyan-500/20 text-cyan-300'
                                : 'bg-amber-500/20 text-amber-300'
                            }`}>
                              {app.status}
                            </span>
                            <span className="text-[10px] text-slate-500 uppercase">{app.consultationType}</span>
                          </div>

                          <h3 className="text-base font-bold text-white mt-1">{app.doctorName}</h3>
                          <p className="text-xs text-cyan-glow">{app.doctorSpeciality}</p>

                          <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-300">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-royal-400" /> {app.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-royal-400" /> {app.timeSlot}
                            </span>
                            <span className="text-slate-400">
                              {app.roomNumber || 'Video Telehealth Link'}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-2 md:pt-0 border-t md:border-t-0 border-slate-800">
                        {app.consultationType === 'Online Video' && (
                          <a
                            href={app.meetingLink || '#'}
                            target="_blank"
                            rel="noreferrer"
                            className="px-3.5 py-2 rounded-xl bg-vital-pink hover:bg-rose-600 text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-md"
                          >
                            <Video className="w-3.5 h-3.5" />
                            <span>Join Video Call</span>
                          </a>
                        )}

                        <button
                          onClick={() => setSelectedAppointmentForReceipt(app)}
                          className="px-3 py-2 rounded-xl bg-navy-surface hover:bg-slate-800 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center gap-1.5 transition-colors"
                        >
                          <Printer className="w-3.5 h-3.5 text-cyan-glow" />
                          <span>Pass Slip</span>
                        </button>

                        <button
                          onClick={() => {
                            setRescheduleModalApp(app);
                            setRescheduleDate(app.date);
                          }}
                          className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors"
                        >
                          Reschedule
                        </button>

                        <button
                          onClick={() => setCancelModalApp(app)}
                          className="px-3 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs font-medium border border-rose-500/20 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center rounded-3xl bg-midnight-900 border border-slate-800 space-y-3">
                  <Calendar className="w-10 h-10 text-slate-600 mx-auto" />
                  <h4 className="text-base font-bold text-white">No Upcoming Appointments</h4>
                  <p className="text-xs text-slate-400">Book your preventative checkup or specialist review today.</p>
                  <button
                    onClick={() => startBooking()}
                    className="px-4 py-2 rounded-xl bg-royal-600 text-white text-xs font-bold"
                  >
                    Book Appointment
                  </button>
                </div>
              )
            ) : pastAppointments.length > 0 ? (
              <div className="space-y-4">
                {pastAppointments.map(app => (
                  <div
                    key={app.id}
                    className="p-5 rounded-2xl bg-midnight-900/60 border border-slate-800/80 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-slate-400">{app.id}</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          app.status === 'Completed'
                            ? 'bg-emerald-500/20 text-emerald-400'
                            : 'bg-rose-500/20 text-rose-400'
                        }`}>
                          {app.status}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-white mt-1">{app.doctorName} • {app.doctorSpeciality}</h4>
                      <p className="text-xs text-slate-400">{app.date} • {app.timeSlot} • Paid ₹{app.consultationFee}</p>
                    </div>

                    <button
                      onClick={() => setSelectedAppointmentForReceipt(app)}
                      className="px-3 py-1.5 rounded-xl bg-navy-surface border border-slate-700 text-xs text-slate-300 hover:text-white"
                    >
                      View Receipt
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-10 text-center text-xs text-slate-400">No past appointment history.</div>
            )}
          </div>
        )}

        {/* TAB 2: Medical Records */}
        {activeTab === 'records' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white">Electronic Health Records & Imaging</h3>
                <p className="text-xs text-slate-400">Encrypted with 256-bit HIPAA compliance.</p>
              </div>
              <button
                onClick={() => setShowUploadModal(true)}
                className="px-4 py-2 rounded-xl bg-royal-600 hover:bg-royal-500 text-white text-xs font-bold flex items-center gap-1.5"
              >
                <Upload className="w-4 h-4" />
                <span>Upload New File</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {medicalRecords.map(rec => (
                <div
                  key={rec.id}
                  className="p-5 rounded-2xl glass-card border border-slate-800 flex flex-col justify-between space-y-4 hover:border-cyan-glow/40 transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-royal-500/20 text-cyan-glow">
                        {rec.category}
                      </span>
                      <span className="text-xs text-slate-500">{rec.date}</span>
                    </div>

                    <h4 className="text-sm font-bold text-white leading-snug">{rec.title}</h4>
                    <p className="text-xs text-slate-400 mt-1">Author: {rec.doctorName}</p>

                    {rec.notes && (
                      <p className="text-[11px] text-slate-300 bg-midnight-950 p-2.5 rounded-lg border border-slate-800/80 mt-3 font-mono">
                        {rec.notes}
                      </p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-slate-500">{rec.fileSize} • {rec.fileType}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => addToast('Opening Document', `Decrypted preview of ${rec.title}`, 'info')}
                        className="px-2.5 py-1 rounded-lg bg-navy-surface text-cyan-glow hover:text-white border border-slate-700"
                      >
                        Preview
                      </button>
                      <button
                        onClick={() => deleteMedicalRecord(rec.id)}
                        className="p-1 text-slate-500 hover:text-rose-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: Invoices & Billing */}
        {activeTab === 'billing' && (
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-white">Hospital Invoices & Payment Ledger</h3>

            <div className="rounded-2xl border border-slate-800 overflow-hidden bg-midnight-900">
              <table className="w-full text-xs text-left">
                <thead className="bg-midnight-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="p-4">Receipt #</th>
                    <th className="p-4">Appointment</th>
                    <th className="p-4">Doctor</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Amount</th>
                    <th className="p-4">Payment Status</th>
                    <th className="p-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  {payments.map(p => (
                    <tr key={p.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="p-4 font-mono font-bold text-white">{p.receiptNumber}</td>
                      <td className="p-4 font-mono text-cyan-glow">{p.appointmentId}</td>
                      <td className="p-4">{p.doctorName}</td>
                      <td className="p-4 text-slate-400">{p.date}</td>
                      <td className="p-4 font-bold text-white">₹{p.amount.toLocaleString()}</td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400">
                          {p.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => {
                            const app = appointments.find(a => a.id === p.appointmentId);
                            if (app) setSelectedAppointmentForReceipt(app);
                            else addToast('Receipt Generated', `Tax invoice #${p.receiptNumber}`, 'info');
                          }}
                          className="px-2.5 py-1 rounded bg-navy-surface text-cyan-glow border border-slate-700"
                        >
                          Invoice Slip
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: Health Profile & Vitals */}
        {activeTab === 'profile' && (
          <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-6 max-w-3xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-white">Patient Clinical Profile</h3>
                <p className="text-xs text-slate-400">Emergency vitals, known allergies, and insurance credentials.</p>
              </div>
              <button
                onClick={() => setIsEditingProfile(!isEditingProfile)}
                className="px-4 py-1.5 rounded-xl bg-navy-surface border border-slate-700 text-xs font-semibold text-slate-200 hover:text-white"
              >
                {isEditingProfile ? 'Cancel' : 'Edit Profile'}
              </button>
            </div>

            {isEditingProfile ? (
              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">Full Legal Name</label>
                    <input
                      type="text"
                      value={profileName}
                      onChange={e => setProfileName(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-midnight-950 border border-slate-700 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">Mobile Phone</label>
                    <input
                      type="text"
                      value={profilePhone}
                      onChange={e => setProfilePhone(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-midnight-950 border border-slate-700 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">Blood Group</label>
                    <select
                      value={profileBloodGroup}
                      onChange={e => setProfileBloodGroup(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-midnight-950 border border-slate-700 text-sm text-white"
                    >
                      <option value="O Positive (O+)">O Positive (O+)</option>
                      <option value="A Positive (A+)">A Positive (A+)</option>
                      <option value="B Positive (B+)">B Positive (B+)</option>
                      <option value="AB Positive (AB+)">AB Positive (AB+)</option>
                      <option value="O Negative (O-)">O Negative (O-)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">Insurance Provider</label>
                    <input
                      type="text"
                      value={profileInsurance}
                      onChange={e => setProfileInsurance(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-midnight-950 border border-slate-700 text-sm text-white"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-semibold text-slate-300 block mb-1">Home Address</label>
                    <input
                      type="text"
                      value={profileAddress}
                      onChange={e => setProfileAddress(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-midnight-950 border border-slate-700 text-sm text-white"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-royal-600 hover:bg-royal-500 text-white text-xs font-bold"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-slate-300">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Blood Group</span>
                  <p className="text-sm font-bold text-rose-400 mt-0.5">
                    {(currentUser as any)?.bloodGroup || 'O Positive (O+)'}
                  </p>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Insurance Policy</span>
                  <p className="text-sm font-bold text-white mt-0.5">
                    {(currentUser as any)?.insuranceProvider || 'Star Health Premier Gold'}
                  </p>
                  <span className="text-slate-500 text-[11px]">
                    {(currentUser as any)?.insurancePolicyNumber || 'SH-POL-2026-90812'}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Emergency Contact</span>
                  <p className="text-sm font-bold text-white mt-0.5">
                    {(currentUser as any)?.emergencyContactName || 'Pooja Nambiar (Spouse)'}
                  </p>
                  <span className="text-slate-400">
                    {(currentUser as any)?.emergencyContactPhone || '+91 98765 43211'}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Known Clinical Allergies</span>
                  <p className="text-xs font-bold text-amber-400 mt-0.5">
                    {((currentUser as any)?.allergies || ['Penicillin', 'Sulfa drugs']).join(', ')}
                  </p>
                </div>

                <div className="sm:col-span-2">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Registered Address</span>
                  <p className="text-xs text-slate-300 mt-0.5">
                    {(currentUser as any)?.address || 'Skyline Penthouse 14B, Tech City, Hyderabad'}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: Hospital Concierge Support */}
        {activeTab === 'support' && (
          <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-4 max-w-2xl">
            <h3 className="text-lg font-bold text-white">24/7 Patient Concierge & Help Center</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Have questions regarding your upcoming procedure, need to arrange international travel logistics, or require help with medical visas? Our patient liaison officers are standing by.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">
              <div className="p-4 rounded-xl bg-midnight-950 border border-slate-800 space-y-1">
                <span className="font-bold text-cyan-glow">Telephone Concierge</span>
                <p className="text-white font-bold text-sm">+91 40 4455 6677</p>
                <p className="text-slate-500 text-[11px]">Direct Hospital Reception Desk</p>
              </div>

              <div className="p-4 rounded-xl bg-midnight-950 border border-slate-800 space-y-1">
                <span className="font-bold text-cyan-glow">Email Support</span>
                <p className="text-white font-bold text-sm">concierge@yodha.com</p>
                <p className="text-slate-500 text-[11px]">Guaranteed response within 2 hours</p>
              </div>
            </div>
          </div>
        )}

        {/* RESCHEDULE MODAL */}
        {rescheduleModalApp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="relative w-full max-w-md bg-midnight-900 border border-cyan-glow/40 rounded-3xl p-6 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <h4 className="text-base font-bold text-white">Reschedule Appointment</h4>
                <button onClick={() => setRescheduleModalApp(null)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-xs text-slate-400">
                Doctor: <strong className="text-white">{rescheduleModalApp.doctorName}</strong> ({rescheduleModalApp.id})
              </p>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">New Date</label>
                <input
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  value={rescheduleDate}
                  onChange={e => setRescheduleDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-midnight-950 border border-slate-700 text-sm text-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">New Preferred Slot</label>
                <select
                  value={rescheduleTime}
                  onChange={e => setRescheduleTime(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-midnight-950 border border-slate-700 text-sm text-white"
                >
                  <option value="09:30 AM">09:30 AM</option>
                  <option value="11:00 AM">11:00 AM</option>
                  <option value="02:30 PM">02:30 PM</option>
                  <option value="04:00 PM">04:00 PM</option>
                  <option value="05:30 PM">05:30 PM</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  onClick={() => setRescheduleModalApp(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-semibold text-slate-300"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmReschedule}
                  className="px-5 py-2 rounded-xl bg-royal-600 hover:bg-royal-500 text-white text-xs font-bold"
                >
                  Confirm Reschedule
                </button>
              </div>
            </div>
          </div>
        )}

        {/* CANCEL MODAL */}
        {cancelModalApp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="relative w-full max-w-md bg-midnight-900 border border-rose-500/40 rounded-3xl p-6 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <h4 className="text-base font-bold text-white">Cancel Consultation</h4>
                <button onClick={() => setCancelModalApp(null)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-xs text-slate-300">
                Are you sure you want to cancel appointment <strong className="text-white">{cancelModalApp.id}</strong> with {cancelModalApp.doctorName}?
              </p>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Reason for cancellation (optional)</label>
                <textarea
                  rows={2}
                  value={cancelReason}
                  onChange={e => setCancelReason(e.target.value)}
                  placeholder="e.g. Schedule clash, felt better, or booking elsewhere..."
                  className="w-full px-3 py-2 rounded-xl bg-midnight-950 border border-slate-700 text-xs text-white resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  onClick={() => setCancelModalApp(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-semibold text-slate-300"
                >
                  Keep Appointment
                </button>
                <button
                  onClick={handleConfirmCancel}
                  className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold"
                >
                  Confirm Cancellation
                </button>
              </div>
            </div>
          </div>
        )}

        {/* UPLOAD RECORD MODAL */}
        {showUploadModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="relative w-full max-w-md bg-midnight-900 border border-royal-500/40 rounded-3xl p-6 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <h4 className="text-base font-bold text-white">Upload Medical Record</h4>
                <button onClick={() => setShowUploadModal(false)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleUploadRecord} className="space-y-3.5">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Document Title *</label>
                  <input
                    type="text"
                    required
                    value={recordTitle}
                    onChange={e => setRecordTitle(e.target.value)}
                    placeholder="e.g. Whole Spine MRI / Blood Glucose Profile"
                    className="w-full px-3.5 py-2 rounded-xl bg-midnight-950 border border-slate-700 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Category</label>
                  <select
                    value={recordCategory}
                    onChange={e => setRecordCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-midnight-950 border border-slate-700 text-xs text-white"
                  >
                    <option value="Lab Report">Lab Report</option>
                    <option value="Prescription">Prescription</option>
                    <option value="Imaging / Scan">Imaging / Scan</option>
                    <option value="Discharge Summary">Discharge Summary</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Clinical Remarks / Notes</label>
                  <textarea
                    rows={2}
                    value={recordNotes}
                    onChange={e => setRecordNotes(e.target.value)}
                    placeholder="Key findings or dosage remarks..."
                    className="w-full px-3 py-2 rounded-xl bg-midnight-950 border border-slate-700 text-xs text-white resize-none"
                  />
                </div>

                <div className="p-3 rounded-xl border border-dashed border-slate-700 text-center bg-midnight-950">
                  <Upload className="w-6 h-6 text-cyan-glow mx-auto mb-1 opacity-75" />
                  <span className="text-[11px] text-slate-400">PDF, JPG, PNG up to 25MB</span>
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowUploadModal(false)}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-semibold text-slate-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-royal-600 hover:bg-royal-500 text-white text-xs font-bold"
                  >
                    Save & Encrypt
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
