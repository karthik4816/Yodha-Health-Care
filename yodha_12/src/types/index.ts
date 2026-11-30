export type Role = 'patient' | 'admin' | 'guest';

export type AppointmentStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled' | 'Rescheduled' | 'Rejected';

export type ConsultationType = 'In-person' | 'Online Video';

export type PaymentStatus = 'Paid' | 'Pending' | 'Refunded';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
  avatarUrl?: string;
  createdAt: string;
}

export interface PatientProfile extends User {
  dateOfBirth?: string;
  gender?: 'Male' | 'Female' | 'Other' | 'Prefer not to say';
  bloodGroup?: string;
  address?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  allergies?: string[];
  chronicConditions?: string[];
  insuranceProvider?: string;
  insurancePolicyNumber?: string;
}

export interface Doctor {
  id: string;
  name: string;
  title: string;
  specialityId: string;
  specialityName: string;
  qualifications: string;
  experienceYears: number;
  consultationFee: number;
  rating: number;
  reviewCount: number;
  languages: string[];
  avatarUrl: string;
  bio: string;
  availableDays: string[]; // e.g. ["Mon", "Tue", "Wed", "Thu", "Fri"]
  timeSlots: string[]; // e.g. ["09:00 AM", "10:30 AM", "02:00 PM", "04:30 PM"]
  roomNumber: string;
  status: 'Active' | 'On Leave' | 'Inactive';
  hospitalLocation: string;
}

export interface Speciality {
  id: string;
  name: string;
  description: string;
  iconName: string;
  doctorCount: number;
  patientsTreated: string;
  commonProcedures: string[];
  imageUrl?: string;
}

export interface Appointment {
  id: string; // e.g. YHC-2026-89412
  patientId: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  doctorId: string;
  doctorName: string;
  doctorSpeciality: string;
  doctorAvatar?: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // e.g. "10:00 AM"
  consultationType: ConsultationType;
  status: AppointmentStatus;
  symptoms: string;
  previousHistory?: string;
  consultationFee: number;
  paymentStatus: PaymentStatus;
  paymentTransactionId?: string;
  bookingDate: string;
  adminNotes?: string;
  roomNumber?: string;
  meetingLink?: string;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  patientName: string;
  title: string;
  category: 'Lab Report' | 'Prescription' | 'Imaging / Scan' | 'Discharge Summary';
  date: string;
  doctorName: string;
  fileSize: string;
  fileType: string;
  fileUrl?: string;
  notes?: string;
}

export interface PaymentRecord {
  id: string;
  appointmentId: string;
  patientName: string;
  doctorName: string;
  amount: number;
  date: string;
  method: 'Card' | 'UPI' | 'Insurance' | 'NetBanking' | 'Cash at Desk';
  status: PaymentStatus;
  receiptNumber: string;
}

export interface Review {
  id: string;
  patientName: string;
  patientAvatar?: string;
  doctorId: string;
  doctorName: string;
  rating: number;
  comment: string;
  date: string;
  verifiedVisit: boolean;
}

export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'appointment' | 'alert' | 'system' | 'billing';
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

export interface AuditLog {
  id: string;
  adminEmail: string;
  action: string;
  target: string;
  timestamp: string;
  ipAddress: string;
  severity: 'low' | 'medium' | 'high';
}

export interface Facility {
  id: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  metrics: string;
  imageUrl: string;
}

export interface FAQItem {
  id: string;
  category: 'Booking' | 'Insurance' | 'Emergency' | 'Consultation';
  question: string;
  answer: string;
}
