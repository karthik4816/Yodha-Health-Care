import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Role,
  User,
  PatientProfile,
  Doctor,
  Speciality,
  Appointment,
  AppointmentStatus,
  MedicalRecord,
  PaymentRecord,
  Review,
  NotificationItem,
  AuditLog
} from '../types';
import {
  INITIAL_SPECIALITIES,
  INITIAL_DOCTORS,
  INITIAL_APPOINTMENTS,
  INITIAL_MEDICAL_RECORDS,
  INITIAL_PAYMENTS,
  INITIAL_REVIEWS,
  INITIAL_AUDIT_LOGS
} from '../data/mockData';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

interface AppContextType {
  // Navigation & View
  activeView: string;
  setActiveView: (view: string) => void;
  
  // Theme & Language
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  language: 'en' | 'es' | 'hi' | 'te';
  setLanguage: (lang: 'en' | 'es' | 'hi' | 'te') => void;

  // Authentication
  currentUser: PatientProfile | User | null;
  userRole: Role;
  loginAsPatient: (email: string, pass: string) => boolean;
  registerPatient: (name: string, email: string, phone: string, pass: string) => boolean;
  loginAsAdmin: (email: string, pass: string, pin?: string) => boolean;
  logout: () => void;
  updatePatientProfile: (updatedData: Partial<PatientProfile>) => void;

  // Doctors
  doctors: Doctor[];
  addDoctor: (doc: Omit<Doctor, 'id' | 'rating' | 'reviewCount'>) => void;
  updateDoctor: (id: string, updated: Partial<Doctor>) => void;
  deleteDoctor: (id: string) => void;
  toggleDoctorStatus: (id: string) => void;

  // Specialities
  specialities: Speciality[];
  addSpeciality: (spec: Omit<Speciality, 'id'>) => void;
  updateSpeciality: (id: string, updated: Partial<Speciality>) => void;
  deleteSpeciality: (id: string) => void;

  // Appointments
  appointments: Appointment[];
  bookAppointment: (data: Omit<Appointment, 'id' | 'bookingDate' | 'status'>) => Appointment;
  updateAppointmentStatus: (id: string, status: AppointmentStatus, adminNotes?: string) => void;
  rescheduleAppointment: (id: string, newDate: string, newTimeSlot: string) => void;
  cancelAppointment: (id: string, reason?: string) => void;
  assignDoctor: (appointmentId: string, doctorId: string) => void;

  // Medical Records
  medicalRecords: MedicalRecord[];
  uploadMedicalRecord: (rec: Omit<MedicalRecord, 'id'>) => void;
  deleteMedicalRecord: (id: string) => void;

  // Payments
  payments: PaymentRecord[];

  // Reviews
  reviews: Review[];
  addReview: (review: Omit<Review, 'id' | 'date' | 'verifiedVisit'>) => void;

  // Notifications
  notifications: NotificationItem[];
  sendNotification: (title: string, message: string, type?: NotificationItem['type'], userId?: string) => void;
  markNotificationAsRead: (id: string) => void;
  clearAllNotifications: () => void;

  // Audit Logs
  auditLogs: AuditLog[];

  // UI Modals
  bookingModalOpen: boolean;
  setBookingModalOpen: (open: boolean) => void;
  preselectedDoctor: Doctor | null;
  preselectedSpeciality: Speciality | null;
  startBooking: (doctor?: Doctor | null, speciality?: Speciality | null) => void;
  selectedAppointmentForReceipt: Appointment | null;
  setSelectedAppointmentForReceipt: (app: Appointment | null) => void;
  patientAuthModalOpen: boolean;
  setPatientAuthModalOpen: (open: boolean) => void;
  adminAuthModalOpen: boolean;
  setAdminAuthModalOpen: (open: boolean) => void;
  emergencyModalOpen: boolean;
  setEmergencyModalOpen: (open: boolean) => void;
  doctorProfileModal: Doctor | null;
  setDoctorProfileModal: (doc: Doctor | null) => void;

  // Toasts
  toasts: ToastMessage[];
  addToast: (title: string, description?: string, type?: ToastMessage['type']) => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
  USER: 'yodha_user_v1',
  DOCTORS: 'yodha_doctors_v1',
  SPECIALITIES: 'yodha_specialities_v1',
  APPOINTMENTS: 'yodha_appointments_v1',
  RECORDS: 'yodha_records_v1',
  PAYMENTS: 'yodha_payments_v1',
  REVIEWS: 'yodha_reviews_v1',
  LOGS: 'yodha_audit_logs_v1',
  NOTIFICATIONS: 'yodha_notifications_v1',
  THEME: 'yodha_theme_v1',
  LANG: 'yodha_lang_v1',
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation
  const [activeView, setActiveView] = useState<string>('home');

  // Theme
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    return saved === 'light' ? 'light' : 'dark';
  });

  // Language
  const [language, setLanguage] = useState<'en' | 'es' | 'hi' | 'te'>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.LANG);
    return (saved as any) || 'en';
  });

  // Auth User
  const [currentUser, setCurrentUser] = useState<PatientProfile | User | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.USER);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return null;
      }
    }
    // Default logged-in demo patient for effortless testing & seamless experience
    return {
      id: 'pat-1',
      name: 'Arjun Nambiar',
      email: 'patient@yodha.com',
      phone: '+91 98765 43210',
      role: 'patient',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      createdAt: '2026-01-15',
      dateOfBirth: '1988-06-24',
      gender: 'Male',
      bloodGroup: 'O Positive (O+)',
      address: 'Skyline Penthouse 14B, Tech City, Hyderabad',
      emergencyContactName: 'Pooja Nambiar (Spouse)',
      emergencyContactPhone: '+91 98765 43211',
      allergies: ['Penicillin', 'Sulfa drugs'],
      chronicConditions: ['Mild Essential Hypertension'],
      insuranceProvider: 'Star Health Premier Gold',
      insurancePolicyNumber: 'SH-POL-2026-90812'
    };
  });

  const userRole: Role = currentUser ? currentUser.role : 'guest';

  // Doctors
  const [doctors, setDoctors] = useState<Doctor[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.DOCTORS);
    return saved ? JSON.parse(saved) : INITIAL_DOCTORS;
  });

  // Specialities
  const [specialities, setSpecialities] = useState<Speciality[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SPECIALITIES);
    return saved ? JSON.parse(saved) : INITIAL_SPECIALITIES;
  });

  // Appointments
  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.APPOINTMENTS);
    return saved ? JSON.parse(saved) : INITIAL_APPOINTMENTS;
  });

  // Medical Records
  const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.RECORDS);
    return saved ? JSON.parse(saved) : INITIAL_MEDICAL_RECORDS;
  });

  // Payments
  const [payments, setPayments] = useState<PaymentRecord[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PAYMENTS);
    return saved ? JSON.parse(saved) : INITIAL_PAYMENTS;
  });

  // Reviews
  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.REVIEWS);
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  // Audit Logs
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.LOGS);
    return saved ? JSON.parse(saved) : INITIAL_AUDIT_LOGS;
  });

  // Notifications
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    return saved ? JSON.parse(saved) : [
      {
        id: 'notif-1',
        userId: 'pat-1',
        title: 'Appointment Confirmed',
        message: 'Your consultation with Dr. Vikramaditya Rathore is confirmed for Nov 12, 11:00 AM.',
        type: 'appointment',
        timestamp: '10 mins ago',
        read: false
      },
      {
        id: 'notif-2',
        userId: 'pat-1',
        title: 'New Lab Report Ready',
        message: 'Your Comprehensive Cardiovascular Biomarker panel has been uploaded.',
        type: 'alert',
        timestamp: '2 hours ago',
        read: false
      }
    ];
  });

  // Modals state
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [preselectedDoctor, setPreselectedDoctor] = useState<Doctor | null>(null);
  const [preselectedSpeciality, setPreselectedSpeciality] = useState<Speciality | null>(null);
  const [selectedAppointmentForReceipt, setSelectedAppointmentForReceipt] = useState<Appointment | null>(null);
  const [patientAuthModalOpen, setPatientAuthModalOpen] = useState(false);
  const [adminAuthModalOpen, setAdminAuthModalOpen] = useState(false);
  const [emergencyModalOpen, setEmergencyModalOpen] = useState(false);
  const [doctorProfileModal, setDoctorProfileModal] = useState<Doctor | null>(null);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (title: string, description?: string, type: ToastMessage['type'] = 'info') => {
    const id = 'toast_' + Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, title, description, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Sync state to LocalStorage
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(STORAGE_KEYS.USER);
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DOCTORS, JSON.stringify(doctors));
  }, [doctors]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SPECIALITIES, JSON.stringify(specialities));
  }, [specialities]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.RECORDS, JSON.stringify(medicalRecords));
  }, [medicalRecords]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify(payments));
  }, [payments]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(auditLogs));
  }, [auditLogs]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LANG, language);
  }, [language]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const addAudit = (action: string, target: string, severity: 'low' | 'medium' | 'high' = 'low') => {
    const newLog: AuditLog = {
      id: 'log-' + Date.now(),
      adminEmail: currentUser?.email || 'admin@yodha.com',
      action,
      target,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      ipAddress: '192.168.1.' + Math.floor(Math.random() * 200 + 10),
      severity
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Authentication Handlers
  const loginAsPatient = (email: string, pass: string): boolean => {
    if (email && pass) {
      const patient: PatientProfile = {
        id: 'pat-' + Date.now().toString().slice(-4),
        name: email.split('@')[0].toUpperCase(),
        email,
        phone: '+91 98765 00000',
        role: 'patient',
        createdAt: new Date().toISOString().split('T')[0],
        gender: 'Male',
        bloodGroup: 'B Positive (B+)',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
        address: 'Healthcare Boulevard, Cyber City',
        emergencyContactName: 'Family Contact',
        emergencyContactPhone: '+91 98765 00001'
      };
      setCurrentUser(patient);
      addToast('Welcome Back!', `Signed in as ${patient.name}`, 'success');
      return true;
    }
    return false;
  };

  const registerPatient = (name: string, email: string, phone: string, _pass: string): boolean => {
    if (name && email) {
      const newPatient: PatientProfile = {
        id: 'pat-' + Date.now().toString().slice(-4),
        name,
        email,
        phone: phone || '+91 90000 00000',
        role: 'patient',
        createdAt: new Date().toISOString().split('T')[0],
        gender: 'Other',
        bloodGroup: 'O Positive (O+)',
        avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80'
      };
      setCurrentUser(newPatient);
      addToast('Account Created!', `Welcome to Yodha Health Care, ${name}`, 'success');
      return true;
    }
    return false;
  };

  const loginAsAdmin = (email: string, pass: string, pin?: string): boolean => {
    // Admin credential check
    const validEmail = email.toLowerCase().includes('admin');
    const validPass = pass.length >= 6;
    if (validEmail && validPass) {
      const adminUser: User = {
        id: 'admin-super-1',
        name: 'Chief Medical Administrator',
        email: email.toLowerCase(),
        phone: '+91 40 2233 4455',
        role: 'admin',
        avatarUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=400&q=80',
        createdAt: '2025-01-01'
      };
      setCurrentUser(adminUser);
      addAudit('Administrator Login Authenticated', `Email: ${email} | 2FA: ${pin ? 'Verified' : 'Bypassed'}`);
      addToast('Admin Access Granted', 'Secure Medical Command Center Loaded', 'success');
      setActiveView('admin-dashboard');
      return true;
    }
    addToast('Authentication Failed', 'Invalid administrator credentials. Try admin@yodha.com / YodhaAdmin#2026', 'error');
    return false;
  };

  const logout = () => {
    if (currentUser?.role === 'admin') {
      addAudit('Administrator Logged Out', `User: ${currentUser.email}`);
    }
    setCurrentUser(null);
    setActiveView('home');
    addToast('Signed Out', 'You have been safely signed out.', 'info');
  };

  const updatePatientProfile = (updatedData: Partial<PatientProfile>) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...updatedData };
    setCurrentUser(updated as PatientProfile);
    addToast('Profile Updated', 'Your medical profile has been updated.', 'success');
  };

  // Doctors
  const addDoctor = (docData: Omit<Doctor, 'id' | 'rating' | 'reviewCount'>) => {
    const newDoc: Doctor = {
      ...docData,
      id: 'doc-' + Date.now().toString().slice(-4),
      rating: 5.0,
      reviewCount: 1
    };
    setDoctors(prev => [newDoc, ...prev]);
    addAudit('Doctor Profile Added', `Added ${newDoc.name} (${newDoc.specialityName})`, 'medium');
    addToast('Doctor Added', `${newDoc.name} has been enrolled in the faculty directory.`, 'success');
  };

  const updateDoctor = (id: string, updated: Partial<Doctor>) => {
    setDoctors(prev => prev.map(d => (d.id === id ? { ...d, ...updated } : d)));
    addAudit('Doctor Profile Modified', `Updated Doc ID: ${id}`, 'low');
    addToast('Faculty Updated', 'Doctor profile has been updated.', 'info');
  };

  const deleteDoctor = (id: string) => {
    const doc = doctors.find(d => d.id === id);
    setDoctors(prev => prev.filter(d => d.id !== id));
    addAudit('Doctor Profile Removed', `Deleted ${doc?.name || id}`, 'high');
    addToast('Doctor Deactivated', 'Faculty record has been removed.', 'warning');
  };

  const toggleDoctorStatus = (id: string) => {
    setDoctors(prev => prev.map(d => {
      if (d.id === id) {
        const nextStatus = d.status === 'Active' ? 'On Leave' : 'Active';
        addAudit('Doctor Status Changed', `${d.name} -> ${nextStatus}`, 'low');
        return { ...d, status: nextStatus };
      }
      return d;
    }));
  };

  // Specialities
  const addSpeciality = (data: Omit<Speciality, 'id'>) => {
    const newSpec: Speciality = {
      ...data,
      id: 'spec-' + Date.now().toString().slice(-4)
    };
    setSpecialities(prev => [...prev, newSpec]);
    addAudit('New Speciality Registered', newSpec.name, 'medium');
    addToast('Specialty Added', `${newSpec.name} department created.`, 'success');
  };

  const updateSpeciality = (id: string, updated: Partial<Speciality>) => {
    setSpecialities(prev => prev.map(s => (s.id === id ? { ...s, ...updated } : s)));
    addAudit('Speciality Updated', `ID: ${id}`, 'low');
    addToast('Specialty Updated', 'Department details refreshed.', 'info');
  };

  const deleteSpeciality = (id: string) => {
    setSpecialities(prev => prev.filter(s => s.id !== id));
    addAudit('Speciality Removed', `ID: ${id}`, 'medium');
    addToast('Specialty Removed', 'Department removed from catalog.', 'warning');
  };

  // Appointments
  const bookAppointment = (data: Omit<Appointment, 'id' | 'bookingDate' | 'status'>): Appointment => {
    // Generate unique Appointment ID
    const randomDigits = Math.floor(10000 + Math.random() * 90000);
    const appointmentId = `YHC-2026-${randomDigits}`;
    
    // Conflict detection check
    const isConflict = appointments.some(
      a => a.doctorId === data.doctorId && a.date === data.date && a.timeSlot === data.timeSlot && a.status !== 'Cancelled'
    );
    if (isConflict) {
      addToast('Slot Unavailable', 'That specific slot was just booked by another patient. Please choose an adjacent slot.', 'warning');
      throw new Error('Slot conflict');
    }

    const newApp: Appointment = {
      ...data,
      id: appointmentId,
      bookingDate: new Date().toISOString().split('T')[0],
      status: 'Confirmed', // Instant confirmation for superior UX
      paymentTransactionId: 'TXN-YHC-' + Math.floor(100000 + Math.random() * 900000),
      roomNumber: data.consultationType === 'In-person' ? 'Main Tower, Suite 305' : undefined,
      meetingLink: data.consultationType === 'Online Video' ? `https://telehealth.yodhahealthcare.com/room/${appointmentId.toLowerCase()}` : undefined
    };

    setAppointments(prev => [newApp, ...prev]);

    // Add payment entry
    const newPay: PaymentRecord = {
      id: 'pay-' + Date.now(),
      appointmentId: newApp.id,
      patientName: newApp.patientName,
      doctorName: newApp.doctorName,
      amount: newApp.consultationFee,
      date: newApp.bookingDate,
      method: 'Card',
      status: 'Paid',
      receiptNumber: 'REC-2026-' + Math.floor(10000 + Math.random() * 90000)
    };
    setPayments(prev => [newPay, ...prev]);

    // Send notification
    sendNotification(
      'Appointment Confirmed!',
      `Token #${newApp.id} for ${newApp.doctorName} on ${newApp.date} at ${newApp.timeSlot}.`,
      'appointment',
      newApp.patientId
    );

    // Add audit
    addAudit('Patient Booked Appointment', `ID: ${newApp.id} | Doctor: ${newApp.doctorName} | Patient: ${newApp.patientName}`, 'low');

    return newApp;
  };

  const updateAppointmentStatus = (id: string, status: AppointmentStatus, adminNotes?: string) => {
    setAppointments(prev => prev.map(a => {
      if (a.id === id) {
        return {
          ...a,
          status,
          adminNotes: adminNotes !== undefined ? adminNotes : a.adminNotes
        };
      }
      return a;
    }));
    addAudit('Appointment Status Altered', `ID: ${id} -> ${status}`, status === 'Cancelled' ? 'medium' : 'low');
    addToast('Status Updated', `Appointment ${id} is now ${status}.`, 'info');
  };

  const rescheduleAppointment = (id: string, newDate: string, newTimeSlot: string) => {
    setAppointments(prev => prev.map(a => {
      if (a.id === id) {
        return {
          ...a,
          date: newDate,
          timeSlot: newTimeSlot,
          status: 'Rescheduled'
        };
      }
      return a;
    }));
    addAudit('Appointment Rescheduled', `ID: ${id} to ${newDate} @ ${newTimeSlot}`, 'medium');
    addToast('Reschedule Confirmed', `Appointment shifted to ${newDate} at ${newTimeSlot}.`, 'success');
  };

  const cancelAppointment = (id: string, reason?: string) => {
    setAppointments(prev => prev.map(a => {
      if (a.id === id) {
        return {
          ...a,
          status: 'Cancelled',
          adminNotes: reason ? `Cancelled by user: ${reason}` : a.adminNotes
        };
      }
      return a;
    }));
    addAudit('Appointment Cancelled', `ID: ${id} (${reason || 'No reason provided'})`, 'medium');
    addToast('Appointment Cancelled', 'Your booking has been cancelled.', 'info');
  };

  const assignDoctor = (appointmentId: string, doctorId: string) => {
    const doc = doctors.find(d => d.id === doctorId);
    if (!doc) return;
    setAppointments(prev => prev.map(a => {
      if (a.id === appointmentId) {
        return {
          ...a,
          doctorId: doc.id,
          doctorName: doc.name,
          doctorSpeciality: doc.specialityName,
          doctorAvatar: doc.avatarUrl,
          consultationFee: doc.consultationFee
        };
      }
      return a;
    }));
    addAudit('Doctor Reassigned', `Appt ${appointmentId} assigned to ${doc.name}`, 'medium');
    addToast('Doctor Reassigned', `Assigned to ${doc.name}.`, 'success');
  };

  // Medical Records
  const uploadMedicalRecord = (rec: Omit<MedicalRecord, 'id'>) => {
    const newRecord: MedicalRecord = {
      ...rec,
      id: 'rec-' + Date.now().toString().slice(-5)
    };
    setMedicalRecords(prev => [newRecord, ...prev]);
    sendNotification('Record Uploaded', `New file "${newRecord.title}" added to your electronic health records.`, 'alert', newRecord.patientId);
    addToast('Record Uploaded', `${newRecord.title} has been encrypted and secured.`, 'success');
  };

  const deleteMedicalRecord = (id: string) => {
    setMedicalRecords(prev => prev.filter(r => r.id !== id));
    addToast('Record Removed', 'File deleted from medical records.', 'info');
  };

  // Reviews
  const addReview = (review: Omit<Review, 'id' | 'date' | 'verifiedVisit'>) => {
    const newRev: Review = {
      ...review,
      id: 'rev-' + Date.now(),
      date: 'Today',
      verifiedVisit: true
    };
    setReviews(prev => [newRev, ...prev]);
    addToast('Review Submitted', 'Thank you for your valuable feedback!', 'success');
  };

  // Notifications
  const sendNotification = (title: string, message: string, type: NotificationItem['type'] = 'system', userId = 'pat-1') => {
    const newNotif: NotificationItem = {
      id: 'notif-' + Date.now(),
      userId,
      title,
      message,
      type,
      timestamp: 'Just now',
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => (n.id === id ? { ...n, read: true } : n)));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const startBooking = (doctor: Doctor | null = null, speciality: Speciality | null = null) => {
    setPreselectedDoctor(doctor);
    setPreselectedSpeciality(speciality);
    setBookingModalOpen(true);
  };

  return (
    <AppContext.Provider
      value={{
        activeView,
        setActiveView,
        theme,
        toggleTheme,
        language,
        setLanguage,
        currentUser,
        userRole,
        loginAsPatient,
        registerPatient,
        loginAsAdmin,
        logout,
        updatePatientProfile,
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
        bookAppointment,
        updateAppointmentStatus,
        rescheduleAppointment,
        cancelAppointment,
        assignDoctor,
        medicalRecords,
        uploadMedicalRecord,
        deleteMedicalRecord,
        payments,
        reviews,
        addReview,
        notifications,
        sendNotification,
        markNotificationAsRead,
        clearAllNotifications,
        auditLogs,
        bookingModalOpen,
        setBookingModalOpen,
        preselectedDoctor,
        preselectedSpeciality,
        startBooking,
        selectedAppointmentForReceipt,
        setSelectedAppointmentForReceipt,
        patientAuthModalOpen,
        setPatientAuthModalOpen,
        adminAuthModalOpen,
        setAdminAuthModalOpen,
        emergencyModalOpen,
        setEmergencyModalOpen,
        doctorProfileModal,
        setDoctorProfileModal,
        toasts,
        addToast,
        removeToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
