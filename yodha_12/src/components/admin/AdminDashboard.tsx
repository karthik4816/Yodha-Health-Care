import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Doctor, Speciality, Appointment, AppointmentStatus } from '../../types';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import {
  LayoutDashboard,
  Users,
  UserCheck,
  Calendar,
  DollarSign,
  Settings,
  Bell,
  ShieldCheck,
  Search,
  Plus,
  Trash2,
  Edit,
  CheckCircle2,
  XCircle,
  FileSpreadsheet,
  AlertTriangle,
  Activity,
  Award,
  ChevronRight,
  Sparkles,
  TrendingUp,
  Clock,
  Printer,
  X
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const {
    currentUser,
    userRole,
    doctors,
    addDoctor,
    updateDoctor,
    deleteDoctor,
    toggleDoctorStatus,
    specialities,
    addSpeciality,
    updateSpeciality,
    deleteSpeciality,
    appointments,
    updateAppointmentStatus,
    assignDoctor,
    payments,
    auditLogs,
    sendNotification,
    setSelectedAppointmentForReceipt,
    setActiveView,
    addToast
  } = useApp();

  const [currentSection, setCurrentSection] = useState<
    'overview' | 'doctors' | 'patients' | 'appointments' | 'specialities' | 'finances' | 'website' | 'audit'
  >('overview');

  // Filter states
  const [appointmentFilterStatus, setAppointmentFilterStatus] = useState<string>('All');
  const [appointmentSearch, setAppointmentSearch] = useState<string>('');
  const [doctorSearch, setDoctorSearch] = useState<string>('');

  // Doctor Modals
  const [showAddDoctorModal, setShowAddDoctorModal] = useState(false);
  const [newDocName, setNewDocName] = useState('');
  const [newDocTitle, setNewDocTitle] = useState('');
  const [newDocSpeciality, setNewDocSpeciality] = useState(specialities[0]?.id || '');
  const [newDocQual, setNewDocQual] = useState('MBBS, MD');
  const [newDocExp, setNewDocExp] = useState(12);
  const [newDocFee, setNewDocFee] = useState(1500);
  const [newDocBio, setNewDocBio] = useState('');

  // Speciality Modals
  const [showAddSpecModal, setShowAddSpecModal] = useState(false);
  const [newSpecName, setNewSpecName] = useState('');
  const [newSpecDesc, setNewSpecDesc] = useState('');

  // Website Notice broadcast
  const [broadcastNotice, setBroadcastNotice] = useState('Robotic Surgical Suites are operating at 100% capacity.');

  if (userRole !== 'admin') {
    return (
      <div className="py-24 max-w-md mx-auto px-4 text-center space-y-4">
        <ShieldCheck className="w-16 h-16 text-rose-400 mx-auto opacity-60" />
        <h2 className="text-2xl font-bold text-white">Restricted Command Center</h2>
        <p className="text-xs text-slate-400">
          Administrator privileges are required to access this control deck.
        </p>
        <button
          onClick={() => setActiveView('home')}
          className="px-5 py-2 rounded-xl bg-royal-600 text-white text-xs font-semibold"
        >
          Return to Public Site
        </button>
      </div>
    );
  }

  // Analytics & Metrics
  const totalPatientsCount = 125400 + appointments.length;
  const totalDoctorsCount = doctors.length;
  const totalAppointmentsCount = appointments.length;
  const pendingRequestsCount = appointments.filter(a => a.status === 'Pending').length;
  const totalRevenueSum = payments.reduce((acc, curr) => acc + curr.amount, 0) + 1420000;

  // Chart data
  const revenueChartData = [
    { day: 'Mon', revenue: 145000, bookings: 42 },
    { day: 'Tue', revenue: 182000, bookings: 56 },
    { day: 'Wed', revenue: 210000, bookings: 68 },
    { day: 'Thu', revenue: 195000, bookings: 60 },
    { day: 'Fri', revenue: 240000, bookings: 75 },
    { day: 'Sat', revenue: 290000, bookings: 89 },
    { day: 'Sun', revenue: 160000, bookings: 38 }
  ];

  const specialityPieData = specialities.slice(0, 5).map((s, idx) => ({
    name: s.name.split(' ')[0],
    value: 20 + idx * 15
  }));

  const COLORS = ['#126BFF', '#21C8E8', '#D6B36A', '#FF2A6D', '#10B981'];

  // Handle Add Doctor
  const handleCreateDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocName) return;

    const chosenSpec = specialities.find(s => s.id === newDocSpeciality) || specialities[0];
    addDoctor({
      name: newDocName,
      title: newDocTitle || `Senior Consultant in ${chosenSpec.name}`,
      specialityId: chosenSpec.id,
      specialityName: chosenSpec.name,
      qualifications: newDocQual,
      experienceYears: Number(newDocExp),
      consultationFee: Number(newDocFee),
      languages: ['English', 'Hindi'],
      avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80',
      bio: newDocBio || `Senior physician specializing in ${chosenSpec.name} with extensive clinical research background.`,
      availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      timeSlots: ['09:30 AM', '11:00 AM', '02:30 PM', '04:00 PM'],
      roomNumber: 'Tower B, Suite 405',
      status: 'Active',
      hospitalLocation: 'Yodha Main Campus, Tech Hub City'
    });

    setShowAddDoctorModal(false);
    setNewDocName('');
    setNewDocTitle('');
  };

  // Handle Add Speciality
  const handleCreateSpeciality = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSpecName) return;

    addSpeciality({
      name: newSpecName,
      description: newSpecDesc || 'Comprehensive tertiary care department with modern diagnostics.',
      iconName: 'Activity',
      doctorCount: 3,
      patientsTreated: '1,200+',
      commonProcedures: ['Diagnostic Screening', 'Minimally Invasive Intervention']
    });

    setShowAddSpecModal(false);
    setNewSpecName('');
    setNewSpecDesc('');
  };

  // Export Appointments to CSV
  const handleExportCSV = () => {
    const headers = ['ID', 'Patient', 'Email', 'Doctor', 'Speciality', 'Date', 'Time', 'Type', 'Status', 'Fee'];
    const rows = appointments.map(a => [
      a.id,
      `"${a.patientName}"`,
      a.patientEmail,
      `"${a.doctorName}"`,
      `"${a.doctorSpeciality}"`,
      a.date,
      a.timeSlot,
      a.consultationType,
      a.status,
      a.consultationFee
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Yodha_Appointments_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    addToast('Report Exported', 'CSV download initiated.', 'success');
  };

  // Filtered Appointments
  const filteredAppointments = appointments.filter(app => {
    const matchesStatus = appointmentFilterStatus === 'All' || app.status === appointmentFilterStatus;
    const matchesSearch =
      app.patientName.toLowerCase().includes(appointmentSearch.toLowerCase()) ||
      app.doctorName.toLowerCase().includes(appointmentSearch.toLowerCase()) ||
      app.id.toLowerCase().includes(appointmentSearch.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-midnight-950 text-left flex flex-col md:flex-row">
      {/* Sidebar Command Navigation (Desktop & Mobile) */}
      <aside className="w-full md:w-64 bg-midnight-900 border-r border-slate-800/90 shrink-0 p-5 flex flex-col justify-between">
        <div className="space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-royal-600 to-cyan-glow flex items-center justify-center text-white shadow-glow-cyan/30">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-sm font-black text-white leading-tight font-heading">
                YODHA COMMAND
              </h2>
              <span className="text-[10px] text-cyan-glow font-bold uppercase tracking-wider">
                Enterprise Core v4.2
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5 text-xs">
            {[
              { id: 'overview', label: 'Command Overview', icon: LayoutDashboard },
              { id: 'appointments', label: 'Appointment Queue', icon: Calendar, badge: pendingRequestsCount },
              { id: 'doctors', label: 'Doctor Management', icon: UserCheck },
              { id: 'patients', label: 'Patient Directory', icon: Users },
              { id: 'specialities', label: 'Specialities & Wings', icon: Activity },
              { id: 'finances', label: 'Financial Analytics', icon: DollarSign },
              { id: 'website', label: 'Broadcast & News', icon: Sparkles },
              { id: 'audit', label: 'Security & Audit Logs', icon: AlertTriangle }
            ].map(item => {
              const Icon = item.icon;
              const isActive = currentSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentSection(item.id as any)}
                  className={`w-full py-2.5 px-3 rounded-xl font-bold flex items-center justify-between transition-all ${
                    isActive
                      ? 'bg-royal-600 text-white shadow-glow-blue'
                      : 'text-slate-400 hover:text-white hover:bg-navy-surface'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge ? (
                    <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-amber-400 text-midnight-950 font-black">
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>
        </div>

        {/* System Health Status in Sidebar Footer */}
        <div className="pt-6 border-t border-slate-800 space-y-2 text-[11px] text-slate-400">
          <div className="flex items-center justify-between">
            <span>Cluster Status</span>
            <span className="text-emerald-400 font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              100% Operational
            </span>
          </div>
          <div className="flex items-center justify-between text-[10px] text-slate-500">
            <span>Bed Occupancy</span>
            <span>78% Normal</span>
          </div>
        </div>
      </aside>

      {/* Main Command Center Body */}
      <main className="flex-1 p-6 sm:p-10 overflow-y-auto space-y-8">
        {/* Top Executive Status Ribbon */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-800 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="text-cyan-glow font-bold uppercase tracking-wider">Hospital Administration</span>
              <span>/</span>
              <span className="capitalize">{currentSection}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white mt-1 capitalize font-heading">
              {currentSection === 'overview' ? 'Hospital Command Center' : `${currentSection} Control`}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveView('home')}
              className="px-4 py-2 rounded-xl bg-navy-surface border border-slate-700 text-slate-200 hover:text-white text-xs font-semibold"
            >
              Preview Public Site
            </button>
            <button
              onClick={handleExportCSV}
              className="px-4 py-2 rounded-xl bg-royal-600 hover:bg-royal-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Export Master Ledger</span>
            </button>
          </div>
        </div>

        {/* SECTION: OVERVIEW */}
        {currentSection === 'overview' && (
          <div className="space-y-8">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl glass-card border border-slate-800">
                <span className="text-[11px] uppercase font-bold text-slate-400 tracking-wider">
                  Total Patients Treated
                </span>
                <p className="text-2xl sm:text-3xl font-black text-white mt-1 font-heading">
                  {totalPatientsCount.toLocaleString()}
                </p>
                <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3" /> +12.4% vs last quarter
                </span>
              </div>

              <div className="p-5 rounded-2xl glass-card border border-royal-500/30">
                <span className="text-[11px] uppercase font-bold text-royal-400 tracking-wider">
                  Total Active Doctors
                </span>
                <p className="text-2xl sm:text-3xl font-black text-white mt-1 font-heading">
                  {totalDoctorsCount}
                </p>
                <span className="text-[10px] text-slate-400">Across 18 super specialities</span>
              </div>

              <div className="p-5 rounded-2xl glass-card border border-cyan-glow/30">
                <span className="text-[11px] uppercase font-bold text-cyan-glow tracking-wider">
                  Total Appointments
                </span>
                <p className="text-2xl sm:text-3xl font-black text-cyan-glow mt-1 font-heading">
                  {totalAppointmentsCount}
                </p>
                <span className="text-[10px] text-amber-400 font-semibold">
                  {pendingRequestsCount} Pending Approval
                </span>
              </div>

              <div className="p-5 rounded-2xl glass-card border border-gold-champagne/30">
                <span className="text-[11px] uppercase font-bold text-gold-champagne tracking-wider">
                  Consultation Revenue
                </span>
                <p className="text-2xl sm:text-3xl font-black text-gold-champagne mt-1 font-heading">
                  ₹{totalRevenueSum.toLocaleString()}
                </p>
                <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3" /> Real-time settled
                </span>
              </div>
            </div>

            {/* Visual Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Revenue & Bookings Analytics Area Chart (8 cols) */}
              <div className="lg:col-span-8 p-6 rounded-3xl glass-card border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-white">Revenue & Consultation Trajectory</h3>
                    <p className="text-xs text-slate-400">Daily intake benchmarks across digital & in-person channels</p>
                  </div>
                  <span className="text-xs font-semibold text-cyan-glow px-2.5 py-1 rounded-full bg-cyan-glow/10 border border-cyan-glow/20">
                    Live Telemetry
                  </span>
                </div>

                <div className="h-64 w-full pt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueChartData}>
                      <defs>
                        <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#126BFF" stopOpacity={0.6} />
                          <stop offset="95%" stopColor="#126BFF" stopOpacity={0.0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
                      <YAxis stroke="#64748b" fontSize={11} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#071426',
                          borderColor: '#1e293b',
                          borderRadius: '12px',
                          color: '#fff',
                          fontSize: '12px'
                        }}
                      />
                      <Area type="monotone" dataKey="revenue" stroke="#21C8E8" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRev)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Speciality Distribution Pie Chart (4 cols) */}
              <div className="lg:col-span-4 p-6 rounded-3xl glass-card border border-slate-800 space-y-4 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-white">Department Volume</h3>
                  <p className="text-xs text-slate-400">Share of inpatient admissions</p>
                </div>

                <div className="h-52 w-full flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={specialityPieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={75}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {specialityPieData.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#071426',
                          borderColor: '#1e293b',
                          borderRadius: '12px',
                          color: '#fff',
                          fontSize: '12px'
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400">
                  {specialityPieData.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                      <span className="truncate">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Pending Bookings Fast-Action Table */}
            <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-white">Pending Appointment Requests</h3>
                  <p className="text-xs text-slate-400">Requires triage approval or room assignment</p>
                </div>
                <button
                  onClick={() => setCurrentSection('appointments')}
                  className="text-xs text-cyan-glow font-bold hover:underline"
                >
                  View All ({appointments.length})
                </button>
              </div>

              <div className="rounded-2xl border border-slate-800 overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-midnight-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
                    <tr>
                      <th className="p-4">ID</th>
                      <th className="p-4">Patient</th>
                      <th className="p-4">Doctor</th>
                      <th className="p-4">Slot</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Quick Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-300">
                    {appointments.slice(0, 4).map(app => (
                      <tr key={app.id} className="hover:bg-slate-800/40">
                        <td className="p-4 font-mono font-bold text-white">{app.id}</td>
                        <td className="p-4 font-bold text-white">{app.patientName}</td>
                        <td className="p-4 text-cyan-glow">{app.doctorName}</td>
                        <td className="p-4">{app.date} • {app.timeSlot}</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            app.status === 'Confirmed' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-300'
                          }`}>
                            {app.status}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {app.status !== 'Confirmed' && (
                              <button
                                onClick={() => updateAppointmentStatus(app.id, 'Confirmed')}
                                className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold"
                              >
                                Approve
                              </button>
                            )}
                            <button
                              onClick={() => setSelectedAppointmentForReceipt(app)}
                              className="px-2 py-1 rounded bg-navy-surface text-cyan-glow border border-slate-700"
                            >
                              Slip
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* SECTION: APPOINTMENTS MANAGEMENT */}
        {currentSection === 'appointments' && (
          <div className="space-y-6">
            {/* Filter toolbar */}
            <div className="p-4 rounded-2xl glass-card border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={appointmentSearch}
                  onChange={e => setAppointmentSearch(e.target.value)}
                  placeholder="Filter by ID, patient, or doctor..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-midnight-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-glow"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                {['All', 'Confirmed', 'Pending', 'Completed', 'Cancelled'].map(status => (
                  <button
                    key={status}
                    onClick={() => setAppointmentFilterStatus(status)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      appointmentFilterStatus === status
                        ? 'bg-royal-600 text-white'
                        : 'bg-navy-surface text-slate-400 hover:text-white'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {/* Master Appointments Table */}
            <div className="rounded-3xl border border-slate-800 overflow-x-auto bg-midnight-900 shadow-xl">
              <table className="w-full text-xs text-left">
                <thead className="bg-midnight-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="p-4">Token ID</th>
                    <th className="p-4">Patient</th>
                    <th className="p-4">Doctor & Dept</th>
                    <th className="p-4">Schedule</th>
                    <th className="p-4">Mode</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Fee</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  {filteredAppointments.map(app => (
                    <tr key={app.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="p-4 font-mono font-bold text-white">{app.id}</td>
                      <td className="p-4">
                        <span className="font-bold text-white block">{app.patientName}</span>
                        <span className="text-[10px] text-slate-400">{app.patientPhone}</span>
                      </td>
                      <td className="p-4">
                        <span className="font-semibold text-cyan-glow block">{app.doctorName}</span>
                        <span className="text-[10px] text-slate-400">{app.doctorSpeciality}</span>
                      </td>
                      <td className="p-4">
                        <span className="block text-white">{app.date}</span>
                        <span className="text-[10px] text-slate-400">{app.timeSlot}</span>
                      </td>
                      <td className="p-4">
                        <span className="text-[11px] font-semibold text-slate-200">{app.consultationType}</span>
                      </td>
                      <td className="p-4">
                        <select
                          value={app.status}
                          onChange={e => updateAppointmentStatus(app.id, e.target.value as AppointmentStatus)}
                          className="bg-midnight-950 border border-slate-700 rounded-lg px-2 py-1 text-xs text-white focus:outline-none focus:border-cyan-glow cursor-pointer"
                        >
                          <option value="Confirmed">Confirmed</option>
                          <option value="Pending">Pending</option>
                          <option value="Completed">Completed</option>
                          <option value="Rescheduled">Rescheduled</option>
                          <option value="Cancelled">Cancelled</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </td>
                      <td className="p-4 font-bold text-white">₹{app.consultationFee}</td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setSelectedAppointmentForReceipt(app)}
                            className="p-1.5 rounded-lg bg-navy-surface text-cyan-glow hover:text-white border border-slate-700"
                            title="Print Pass Slip"
                          >
                            <Printer className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => updateAppointmentStatus(app.id, 'Cancelled')}
                            className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20"
                            title="Cancel Booking"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SECTION: DOCTORS MANAGEMENT */}
        {currentSection === 'doctors' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-white">Medical Faculty Roster</h3>
                <p className="text-xs text-slate-400">Manage department heads, consultation fees, and active clinical status.</p>
              </div>

              <button
                onClick={() => setShowAddDoctorModal(true)}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-royal-600 to-cyan-glow text-white text-xs font-bold flex items-center gap-2 shadow-glow-blue"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Doctor</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {doctors.map(doc => (
                <div key={doc.id} className="p-5 rounded-2xl glass-card border border-slate-800 space-y-4 flex flex-col justify-between">
                  <div className="flex items-start gap-3.5">
                    <img src={doc.avatarUrl} alt={doc.name} className="w-14 h-14 rounded-xl object-cover shrink-0 border border-slate-700" />
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-glow">{doc.specialityName}</span>
                      <h4 className="text-sm font-bold text-white truncate">{doc.name}</h4>
                      <p className="text-xs text-slate-400 truncate">{doc.qualifications}</p>
                      <span className="text-xs font-bold text-white block mt-1">₹{doc.consultationFee} / session</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                    <button
                      onClick={() => toggleDoctorStatus(doc.id)}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        doc.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                      }`}
                    >
                      Status: {doc.status}
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          const newFee = prompt(`Update consultation fee for ${doc.name}:`, doc.consultationFee.toString());
                          if (newFee && !isNaN(Number(newFee))) {
                            updateDoctor(doc.id, { consultationFee: Number(newFee) });
                          }
                        }}
                        className="p-1.5 rounded-lg bg-navy-surface text-slate-300 hover:text-white border border-slate-700"
                        title="Edit Fee"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => deleteDoctor(doc.id)}
                        className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20"
                        title="Delete Doctor"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SECTION: PATIENTS DIRECTORY */}
        {currentSection === 'patients' && (
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-white">Registered Patient Directory</h3>

            <div className="rounded-3xl border border-slate-800 overflow-x-auto bg-midnight-900">
              <table className="w-full text-xs text-left">
                <thead className="bg-midnight-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="p-4">Patient Name</th>
                    <th className="p-4">Contact</th>
                    <th className="p-4">Role</th>
                    <th className="p-4">Registered Date</th>
                    <th className="p-4">Appointments Booked</th>
                    <th className="p-4 text-right">Account Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  <tr className="hover:bg-slate-800/40">
                    <td className="p-4 font-bold text-white flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-royal-600 flex items-center justify-center text-white text-[10px]">AN</div>
                      <span>Arjun Nambiar</span>
                    </td>
                    <td className="p-4">patient@yodha.com • +91 98765 43210</td>
                    <td className="p-4"><span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[10px]">Patient</span></td>
                    <td className="p-4 text-slate-400">2026-01-15</td>
                    <td className="p-4 font-bold text-white">3 Visits</td>
                    <td className="p-4 text-right">
                      <span className="text-xs text-emerald-400 font-semibold">Active Account</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-800/40">
                    <td className="p-4 font-bold text-white flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-cyan-600 flex items-center justify-center text-white text-[10px]">MD</div>
                      <span>Meera Deshmukh</span>
                    </td>
                    <td className="p-4">meera.d@example.com • +91 91234 56789</td>
                    <td className="p-4"><span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[10px]">Patient</span></td>
                    <td className="p-4 text-slate-400">2026-11-01</td>
                    <td className="p-4 font-bold text-white">1 Visit</td>
                    <td className="p-4 text-right">
                      <span className="text-xs text-emerald-400 font-semibold">Active Account</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SECTION: SPECIALITIES MANAGEMENT */}
        {currentSection === 'specialities' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white">Centers of Excellence & Departments</h3>
                <p className="text-xs text-slate-400">Catalog of medical divisions and diagnostic suites.</p>
              </div>
              <button
                onClick={() => setShowAddSpecModal(true)}
                className="px-4 py-2 rounded-xl bg-royal-600 hover:bg-royal-500 text-white text-xs font-bold flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Add Department</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {specialities.map(spec => (
                <div key={spec.id} className="p-5 rounded-2xl glass-card border border-slate-800 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase text-slate-400">{spec.doctorCount} Doctors Enrolled</span>
                    <h4 className="text-base font-bold text-white mt-1">{spec.name}</h4>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">{spec.description}</p>
                  </div>
                  <div className="pt-3 border-t border-slate-800 flex justify-between items-center text-xs">
                    <span className="text-[11px] text-cyan-glow">{spec.patientsTreated} patients</span>
                    <button
                      onClick={() => deleteSpeciality(spec.id)}
                      className="p-1 text-slate-500 hover:text-rose-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SECTION: FINANCES */}
        {currentSection === 'finances' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl glass-card border border-slate-800">
                <span className="text-xs text-slate-400 uppercase font-semibold">Total Revenue (Gross)</span>
                <p className="text-2xl font-black text-white mt-1">₹{totalRevenueSum.toLocaleString()}</p>
              </div>
              <div className="p-5 rounded-2xl glass-card border border-slate-800">
                <span className="text-xs text-slate-400 uppercase font-semibold">Mediclaim Settlement Rate</span>
                <p className="text-2xl font-black text-emerald-400 mt-1">98.6%</p>
              </div>
              <div className="p-5 rounded-2xl glass-card border border-slate-800">
                <span className="text-xs text-slate-400 uppercase font-semibold">Average Consultation Ticket</span>
                <p className="text-2xl font-black text-cyan-glow mt-1">₹1,475</p>
              </div>
            </div>

            <h4 className="text-sm font-bold text-white">Live Transaction Receipts</h4>
            <div className="rounded-2xl border border-slate-800 overflow-hidden bg-midnight-900">
              <table className="w-full text-xs text-left">
                <thead className="bg-midnight-950 text-slate-400 uppercase text-[10px] border-b border-slate-800">
                  <tr>
                    <th className="p-4">Receipt</th>
                    <th className="p-4">Patient</th>
                    <th className="p-4">Doctor</th>
                    <th className="p-4">Amount</th>
                    <th className="p-4">Method</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  {payments.map(p => (
                    <tr key={p.id}>
                      <td className="p-4 font-mono font-bold text-white">{p.receiptNumber}</td>
                      <td className="p-4">{p.patientName}</td>
                      <td className="p-4 text-cyan-glow">{p.doctorName}</td>
                      <td className="p-4 font-bold text-white">₹{p.amount.toLocaleString()}</td>
                      <td className="p-4">{p.method}</td>
                      <td className="p-4 text-emerald-400 font-semibold">{p.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SECTION: WEBSITE BROADCAST */}
        {currentSection === 'website' && (
          <div className="space-y-6 max-w-2xl">
            <h3 className="text-lg font-bold text-white">Broadcast Alert & Hospital Notification Banner</h3>
            <p className="text-xs text-slate-400">
              Push real-time notices directly to the global header across all active patient sessions.
            </p>

            <div className="p-5 rounded-2xl glass-card border border-slate-800 space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Live Hospital Notice</label>
                <textarea
                  rows={3}
                  value={broadcastNotice}
                  onChange={e => setBroadcastNotice(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-midnight-950 border border-slate-700 text-xs text-white resize-none"
                />
              </div>

              <button
                onClick={() => {
                  sendNotification('Broadcast Updated', broadcastNotice, 'system');
                  addToast('Broadcast Published', 'All patients notified of new hospital bulletin.', 'success');
                }}
                className="px-5 py-2 rounded-xl bg-royal-600 hover:bg-royal-500 text-white text-xs font-bold"
              >
                Publish Live Broadcast
              </button>
            </div>
          </div>
        )}

        {/* SECTION: AUDIT LOGS */}
        {currentSection === 'audit' && (
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-white">Immutable Administrative Audit Log</h3>
            <p className="text-xs text-slate-400">
              Cryptographically timestamped record of administrative interventions, doctor schedule shifts, and security events.
            </p>

            <div className="rounded-3xl border border-slate-800 overflow-hidden bg-midnight-900">
              <table className="w-full text-xs text-left">
                <thead className="bg-midnight-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="p-4">Timestamp</th>
                    <th className="p-4">Administrator</th>
                    <th className="p-4">Action</th>
                    <th className="p-4">Target / Entity</th>
                    <th className="p-4">IP Address</th>
                    <th className="p-4">Severity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300 font-mono text-[11px]">
                  {auditLogs.map(log => (
                    <tr key={log.id} className="hover:bg-slate-800/40">
                      <td className="p-4 text-slate-400">{log.timestamp}</td>
                      <td className="p-4 text-white font-semibold">{log.adminEmail}</td>
                      <td className="p-4 text-cyan-glow font-sans font-bold">{log.action}</td>
                      <td className="p-4 text-slate-300 font-sans">{log.target}</td>
                      <td className="p-4 text-slate-500">{log.ipAddress}</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${
                          log.severity === 'high' ? 'bg-rose-500/20 text-rose-400' : 'bg-slate-800 text-slate-300'
                        }`}>
                          {log.severity}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* MODAL: ADD DOCTOR */}
        {showAddDoctorModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="relative w-full max-w-lg bg-midnight-900 border border-royal-500/40 rounded-3xl p-6 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <h4 className="text-base font-bold text-white">Enroll Medical Faculty</h4>
                <button onClick={() => setShowAddDoctorModal(false)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateDoctor} className="space-y-3.5">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Doctor Full Name *</label>
                  <input
                    type="text"
                    required
                    value={newDocName}
                    onChange={e => setNewDocName(e.target.value)}
                    placeholder="e.g. Dr. Siddharth Mukherjee"
                    className="w-full px-3 py-2 rounded-xl bg-midnight-950 border border-slate-700 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Speciality Department</label>
                  <select
                    value={newDocSpeciality}
                    onChange={e => setNewDocSpeciality(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-midnight-950 border border-slate-700 text-xs text-white"
                  >
                    {specialities.map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">Qualifications</label>
                    <input
                      type="text"
                      value={newDocQual}
                      onChange={e => setNewDocQual(e.target.value)}
                      placeholder="MBBS, MS, FRCS"
                      className="w-full px-3 py-2 rounded-xl bg-midnight-950 border border-slate-700 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">Consultation Fee (₹)</label>
                    <input
                      type="number"
                      value={newDocFee}
                      onChange={e => setNewDocFee(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl bg-midnight-950 border border-slate-700 text-xs text-white"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddDoctorModal(false)}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-semibold text-slate-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-royal-600 hover:bg-royal-500 text-white text-xs font-bold"
                  >
                    Save Doctor Profile
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* MODAL: ADD SPECIALITY */}
        {showAddSpecModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="relative w-full max-w-md bg-midnight-900 border border-royal-500/40 rounded-3xl p-6 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <h4 className="text-base font-bold text-white">Create Medical Department</h4>
                <button onClick={() => setShowAddSpecModal(false)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateSpeciality} className="space-y-3.5">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Department Name *</label>
                  <input
                    type="text"
                    required
                    value={newSpecName}
                    onChange={e => setNewSpecName(e.target.value)}
                    placeholder="e.g. Nephrology & Renal Transplant"
                    className="w-full px-3 py-2 rounded-xl bg-midnight-950 border border-slate-700 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Description</label>
                  <textarea
                    rows={3}
                    value={newSpecDesc}
                    onChange={e => setNewSpecDesc(e.target.value)}
                    placeholder="Brief clinical scope..."
                    className="w-full px-3 py-2 rounded-xl bg-midnight-950 border border-slate-700 text-xs text-white resize-none"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddSpecModal(false)}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-semibold text-slate-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-royal-600 hover:bg-royal-500 text-white text-xs font-bold"
                  >
                    Create Department
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
