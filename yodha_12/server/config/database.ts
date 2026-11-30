import fs from 'fs';
import path from 'path';

// JSON database file persistence path
const DB_FILE = path.resolve(process.cwd(), 'data-store.json');

export interface DatabaseState {
  users: any[];
  patient_profiles: any[];
  admin_profiles: any[];
  doctors: any[];
  specialities: any[];
  doctor_availability: any[];
  appointments: any[];
  medical_records: any[];
  prescriptions: any[];
  payments: any[];
  reviews: any[];
  notifications: any[];
  audit_logs: any[];
}

// Initial seed
const defaultState: DatabaseState = {
  users: [
    {
      id: 'usr-admin-1',
      email: 'admin@yodha.com',
      password_hash: '$2a$10$wK8rF...demoAdminHashed',
      role: 'admin',
      name: 'Chief Medical Administrator',
      phone: '+91 40 4455 6677',
      created_at: '2026-01-01'
    },
    {
      id: 'usr-pat-1',
      email: 'patient@yodha.com',
      password_hash: '$2a$10$wK8rF...demoPatientHashed',
      role: 'patient',
      name: 'Arjun Nambiar',
      phone: '+91 98765 43210',
      avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      created_at: '2026-01-15'
    }
  ],
  patient_profiles: [
    {
      id: 'prof-1',
      user_id: 'usr-pat-1',
      date_of_birth: '1988-06-24',
      gender: 'Male',
      blood_group: 'O Positive (O+)',
      address: 'Skyline Penthouse 14B, Tech City, Hyderabad',
      emergency_contact_name: 'Pooja Nambiar (Spouse)',
      emergency_contact_phone: '+91 98765 43211',
      allergies: ['Penicillin', 'Sulfa drugs'],
      chronic_conditions: ['Mild Essential Hypertension'],
      insurance_provider: 'Star Health Premier Gold',
      insurance_policy_number: 'SH-POL-2026-90812'
    }
  ],
  admin_profiles: [
    {
      id: 'adm-prof-1',
      user_id: 'usr-admin-1',
      department: 'Executive Medical Board',
      security_clearance_level: 5,
      two_factor_enabled: true
    }
  ],
  specialities: [
    {
      id: 'spec-cardio',
      name: 'Cardiology & Heart Care',
      description: 'World-renowned interventional cardiologists, hybrid catheterization laboratories, and non-invasive cardiac imaging.',
      icon_name: 'HeartPulse',
      doctor_count: 6,
      patients_treated: '18,400+',
      common_procedures: ['Coronary Angioplasty', 'TAVR', 'Electrophysiology Study', 'Pacemaker Implantation']
    },
    {
      id: 'spec-neuro',
      name: 'Neurology & Neurosurgery',
      description: 'Advanced brain and spine surgery, stroke neuro-interventions, epilepsy monitoring, and neurological rehabilitation.',
      icon_name: 'Brain',
      doctor_count: 5,
      patients_treated: '12,900+',
      common_procedures: ['Microvascular Decompression', 'Deep Brain Stimulation', 'Stereotactic Radiosurgery']
    },
    {
      id: 'spec-ortho',
      name: 'Orthopaedics & Joint Surgery',
      description: 'Robotic-assisted total knee and hip replacements, arthroscopic sports injury treatments, and complex trauma reconstruction.',
      icon_name: 'Bone',
      doctor_count: 7,
      patients_treated: '24,100+',
      common_procedures: ['Mako Robotic Knee Replacement', 'Shoulder Arthroscopy', 'ACL Ligament Reconstruction']
    },
    {
      id: 'spec-onco',
      name: 'Comprehensive Oncology',
      description: 'Integrated surgical, medical, and precision radiation oncology with genomic profiling and immunotherapies.',
      icon_name: 'ShieldAlert',
      doctor_count: 4,
      patients_treated: '9,800+',
      common_procedures: ['SBRT Radiotherapy', 'Immunotherapy Infusion', 'Robotic Surgical Oncology']
    }
  ],
  doctors: [
    {
      id: 'doc-1',
      name: 'Dr. Vikramaditya Rathore',
      title: 'Senior Consultant & Chief of Cardiology',
      speciality_id: 'spec-cardio',
      speciality_name: 'Cardiology & Heart Care',
      qualifications: 'MBBS, MD (Internal Med), DM (Cardiology), FACC (USA), FSCAI',
      experience_years: 22,
      consultation_fee: 1500,
      rating: 4.96,
      review_count: 342,
      languages: ['English', 'Hindi', 'Telugu'],
      avatar_url: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
      bio: 'Dr. Vikramaditya Rathore is an internationally distinguished interventional cardiologist with over two decades of expertise.',
      available_days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      time_slots: ['09:30 AM', '11:00 AM', '02:30 PM', '04:00 PM', '05:30 PM'],
      room_number: 'Tower A, Suite 402',
      status: 'Active',
      hospital_location: 'Yodha Main Campus, Tech Hub City'
    },
    {
      id: 'doc-2',
      name: 'Dr. Ananya Sengupta',
      title: 'Director of Neurosurgery & Spine Institute',
      speciality_id: 'spec-neuro',
      speciality_name: 'Neurology & Neurosurgery',
      qualifications: 'MBBS, MS (General Surgery), MCh (Neurosurgery), Fellowship (Johns Hopkins)',
      experience_years: 18,
      consultation_fee: 1800,
      rating: 4.98,
      review_count: 289,
      languages: ['English', 'Hindi', 'Bengali'],
      avatar_url: 'https://images.unsplash.com/photo-1594824813590-7813a451e041?auto=format&fit=crop&w=600&q=80',
      bio: 'Dr. Sengupta is a pioneer in minimally invasive cranial endoneurosurgery and robotic-assisted spine reconstructions.',
      available_days: ['Tue', 'Wed', 'Thu', 'Sat'],
      time_slots: ['10:00 AM', '11:30 AM', '03:00 PM', '04:30 PM'],
      room_number: 'Tower B, Suite 510',
      status: 'Active',
      hospital_location: 'Yodha Main Campus, Tech Hub City'
    }
  ],
  doctor_availability: [],
  appointments: [
    {
      id: 'YHC-2026-89412',
      patient_id: 'usr-pat-1',
      patient_name: 'Arjun Nambiar',
      patient_email: 'patient@yodha.com',
      patient_phone: '+91 98765 43210',
      doctor_id: 'doc-1',
      doctor_name: 'Dr. Vikramaditya Rathore',
      doctor_speciality: 'Cardiology & Heart Care',
      doctor_avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
      appointment_date: '2026-11-12',
      time_slot: '11:00 AM',
      consultation_type: 'In-person',
      status: 'Confirmed',
      symptoms: 'Occasional mild palpitations and chest discomfort during exertion.',
      consultation_fee: 1500,
      payment_status: 'Paid',
      payment_transaction_id: 'TXN-YHC-982187',
      booking_date: '2026-11-06',
      room_number: 'Tower A, Suite 402'
    }
  ],
  medical_records: [
    {
      id: 'rec-1',
      patient_id: 'usr-pat-1',
      patient_name: 'Arjun Nambiar',
      title: 'Comprehensive Cardiovascular Biomarker & Lipid Profile',
      category: 'Lab Report',
      record_date: '2026-10-25',
      doctor_name: 'Dr. Vikramaditya Rathore',
      file_size: '1.8 MB',
      file_type: 'PDF Document',
      notes: 'Optimal physiological ranges across all markers.'
    }
  ],
  prescriptions: [],
  payments: [
    {
      id: 'pay-1',
      receipt_number: 'REC-2026-00918',
      appointment_id: 'YHC-2026-89412',
      patient_name: 'Arjun Nambiar',
      doctor_name: 'Dr. Vikramaditya Rathore',
      amount: 1500,
      payment_date: '2026-11-06',
      payment_method: 'UPI',
      status: 'Paid'
    }
  ],
  reviews: [
    {
      id: 'rev-1',
      patient_name: 'Col. Sanjeev Bakshi (Retd.)',
      doctor_name: 'Dr. Vikramaditya Rathore',
      rating: 5,
      comment: 'Saved my life during an acute coronary episode. Robotic precision.',
      review_date: '2026-10-28',
      verified_visit: true
    }
  ],
  notifications: [
    {
      id: 'notif-1',
      user_id: 'usr-pat-1',
      title: 'Appointment Confirmed',
      message: 'Your consultation with Dr. Vikramaditya Rathore is confirmed for Nov 12.',
      notification_type: 'appointment',
      is_read: false
    }
  ],
  audit_logs: [
    {
      id: 'log-1',
      admin_email: 'admin@yodha.com',
      action: 'System Initialized',
      target: 'Enterprise Server Node 1',
      severity: 'low',
      ip_address: '127.0.0.1',
      timestamp: new Date().toISOString()
    }
  ]
};

class Database {
  private state: DatabaseState;

  constructor() {
    this.state = this.load();
  }

  private load(): DatabaseState {
    try {
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        return JSON.parse(raw);
      }
    } catch (e) {
      console.warn('Could not read existing db file, using defaults');
    }
    this.persist(defaultState);
    return defaultState;
  }

  public persist(newState?: DatabaseState): void {
    if (newState) this.state = newState;
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(this.state, null, 2), 'utf-8');
    } catch (err) {
      console.error('Failed to persist database state:', err);
    }
  }

  public get<K extends keyof DatabaseState>(table: K): DatabaseState[K] {
    return this.state[table];
  }

  public insert<K extends keyof DatabaseState>(table: K, record: any): any {
    (this.state[table] as any[]).unshift(record);
    this.persist();
    return record;
  }

  public update<K extends keyof DatabaseState>(table: K, predicate: (item: any) => boolean, updates: any): any {
    const list = this.state[table] as any[];
    const index = list.findIndex(predicate);
    if (index !== -1) {
      list[index] = { ...list[index], ...updates };
      this.persist();
      return list[index];
    }
    return null;
  }

  public delete<K extends keyof DatabaseState>(table: K, predicate: (item: any) => boolean): boolean {
    const list = this.state[table] as any[];
    const initialLen = list.length;
    (this.state as any)[table] = list.filter(item => !predicate(item));
    this.persist();
    return (this.state[table] as any[]).length < initialLen;
  }
}

export const db = new Database();
