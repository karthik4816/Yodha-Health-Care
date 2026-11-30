import { Doctor, Speciality, Appointment, MedicalRecord, PaymentRecord, Review, AuditLog, Facility, FAQItem } from '../types';

export const INITIAL_SPECIALITIES: Speciality[] = [
  {
    id: 'spec-cardio',
    name: 'Cardiology & Heart Care',
    description: 'World-renowned interventional cardiologists, hybrid catheterization laboratories, and non-invasive cardiac imaging.',
    iconName: 'HeartPulse',
    doctorCount: 6,
    patientsTreated: '18,400+',
    commonProcedures: ['Coronary Angioplasty', 'Transcatheter Aortic Valve Replacement (TAVR)', 'Electrophysiology Study', 'Pacemaker Implantation'],
    imageUrl: 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'spec-neuro',
    name: 'Neurology & Neurosurgery',
    description: 'Advanced brain and spine surgery, stroke neuro-interventions, epilepsy monitoring, and neurological rehabilitation.',
    iconName: 'Brain',
    doctorCount: 5,
    patientsTreated: '12,900+',
    commonProcedures: ['Microvascular Decompression', 'Deep Brain Stimulation', 'Stereotactic Radiosurgery', 'Minimally Invasive Spine Surgery'],
    imageUrl: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'spec-ortho',
    name: 'Orthopaedics & Joint Surgery',
    description: 'Robotic-assisted total knee and hip replacements, arthroscopic sports injury treatments, and complex trauma reconstruction.',
    iconName: 'Bone',
    doctorCount: 7,
    patientsTreated: '24,100+',
    commonProcedures: ['Mako Robotic Knee Replacement', 'Shoulder Arthroscopy', 'ACL Ligament Reconstruction', 'Complex Spine Fusion'],
    imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'spec-onco',
    name: 'Comprehensive Oncology',
    description: 'Integrated surgical, medical, and precision radiation oncology with genomic profiling and immunotherapies.',
    iconName: 'ShieldAlert',
    doctorCount: 4,
    patientsTreated: '9,800+',
    commonProcedures: ['Stereotactic Body Radiotherapy (SBRT)', 'Immunotherapy Infusion', 'Robotic Surgical Oncology', 'Bone Marrow Transplant'],
    imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'spec-paed',
    name: 'Pediatrics & Neonatal Care',
    description: 'Dedicated Level-IV NICU, pediatric emergency care, developmental pediatrics, and adolescent medicine.',
    iconName: 'Baby',
    doctorCount: 5,
    patientsTreated: '16,500+',
    commonProcedures: ['Neonatal Intensive Care', 'Pediatric Pulmonology', 'Growth & Neuro-Developmental Assessment', 'Congenital Defect Repair'],
    imageUrl: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'spec-derm',
    name: 'Dermatology & Cosmetology',
    description: 'Medical dermatology, autoimmune skin disorders, clinical phototherapy, and laser cosmetic aesthetics.',
    iconName: 'Sparkles',
    doctorCount: 4,
    patientsTreated: '14,200+',
    commonProcedures: ['Photodynamic Therapy', 'Fractional CO2 Laser Resurfacing', 'Mohs Micrographic Surgery', 'Allergy Patch Testing'],
    imageUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'spec-endo',
    name: 'Endocrinology & Diabetology',
    description: 'Comprehensive metabolic management, thyroid fine-needle biopsies, continuous glucose monitoring, and hormonal health.',
    iconName: 'Activity',
    doctorCount: 3,
    patientsTreated: '21,000+',
    commonProcedures: ['Continuous Glucose Monitoring (CGM)', 'Insulin Pump Optimization', 'Thyroid Ultrasound & Biopsy', 'Metabolic Syndrome Protocol'],
    imageUrl: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'spec-radio',
    name: 'Advanced Radiology & Imaging',
    description: 'Ultra-low-dose 512-slice Spectral CT, 3.0 Tesla Silent MRI, AI-assisted lesion detection, and guided biopsies.',
    iconName: 'ScanLine',
    doctorCount: 4,
    patientsTreated: '35,000+',
    commonProcedures: ['3T Multi-Parametric MRI', 'Whole-Body Dual Energy CT', '4D Ultrasound Elastography', 'CT-Guided Core Biopsy'],
    imageUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80'
  }
];

export const INITIAL_DOCTORS: Doctor[] = [
  {
    id: 'doc-1',
    name: 'Dr. Vikramaditya Rathore',
    title: 'Senior Consultant & Chief of Cardiology',
    specialityId: 'spec-cardio',
    specialityName: 'Cardiology & Heart Care',
    qualifications: 'MBBS, MD (Internal Med), DM (Cardiology), FACC (USA), FSCAI',
    experienceYears: 22,
    consultationFee: 1500,
    rating: 4.96,
    reviewCount: 342,
    languages: ['English', 'Hindi', 'Telugu'],
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
    bio: 'Dr. Vikramaditya Rathore is an internationally distinguished interventional cardiologist with over two decades of expertise in complex coronary angioplasty, TAVR, and structural heart interventions. He has performed over 12,000 successful cardiac catheterizations.',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    timeSlots: ['09:30 AM', '11:00 AM', '02:30 PM', '04:00 PM', '05:30 PM'],
    roomNumber: 'Tower A, Suite 402',
    status: 'Active',
    hospitalLocation: 'Yodha Main Campus, Tech Hub City'
  },
  {
    id: 'doc-2',
    name: 'Dr. Ananya Sengupta',
    title: 'Director of Neurosurgery & Spine Institute',
    specialityId: 'spec-neuro',
    specialityName: 'Neurology & Neurosurgery',
    qualifications: 'MBBS, MS (General Surgery), MCh (Neurosurgery), Fellowship (Johns Hopkins)',
    experienceYears: 18,
    consultationFee: 1800,
    rating: 4.98,
    reviewCount: 289,
    languages: ['English', 'Hindi', 'Bengali'],
    avatarUrl: 'https://images.unsplash.com/photo-1594824813590-7813a451e041?auto=format&fit=crop&w=600&q=80',
    bio: 'Dr. Sengupta is a pioneer in minimally invasive cranial endoneurosurgery and robotic-assisted spine reconstructions. Known for her empathetic bedside manner and surgical precision, she leads our 24/7 Acute Stroke Command.',
    availableDays: ['Tue', 'Wed', 'Thu', 'Sat'],
    timeSlots: ['10:00 AM', '11:30 AM', '03:00 PM', '04:30 PM'],
    roomNumber: 'Tower B, Suite 510',
    status: 'Active',
    hospitalLocation: 'Yodha Main Campus, Tech Hub City'
  },
  {
    id: 'doc-3',
    name: 'Dr. Rajeshwar Varma',
    title: 'Head of Robotic Joint Replacement & Sports Medicine',
    specialityId: 'spec-ortho',
    specialityName: 'Orthopaedics & Joint Surgery',
    qualifications: 'MBBS, MS (Ortho), DNB (Ortho), FRCS (Tr & Orth - Edinburgh)',
    experienceYears: 20,
    consultationFee: 1400,
    rating: 4.92,
    reviewCount: 410,
    languages: ['English', 'Telugu', 'Tamil', 'Hindi'],
    avatarUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
    bio: 'With over 8,000 robotic knee and hip arthroplasties performed, Dr. Varma is celebrated for his rapid recovery protocols enabling patients to walk comfortably within hours post-surgery.',
    availableDays: ['Mon', 'Wed', 'Fri', 'Sat'],
    timeSlots: ['09:00 AM', '10:30 AM', '01:30 PM', '03:30 PM', '05:00 PM'],
    roomNumber: 'Tower A, Suite 215',
    status: 'Active',
    hospitalLocation: 'Yodha Main Campus, Tech Hub City'
  },
  {
    id: 'doc-4',
    name: 'Dr. Samantha Mirchandani',
    title: 'Lead Medical Oncologist & Immunotherapy Specialist',
    specialityId: 'spec-onco',
    specialityName: 'Comprehensive Oncology',
    qualifications: 'MBBS, MD, DM (Medical Oncology - Tata Memorial), ECMO Certified',
    experienceYears: 16,
    consultationFee: 1600,
    rating: 4.95,
    reviewCount: 215,
    languages: ['English', 'Hindi', 'Gujarati'],
    avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
    bio: 'Dr. Mirchandani specializes in precision biomarker-guided immunotherapy, targeted molecular therapies, and breast & thoracic oncology. She is actively involved in international cancer genomics research.',
    availableDays: ['Mon', 'Tue', 'Thu', 'Fri'],
    timeSlots: ['11:00 AM', '12:30 PM', '03:00 PM', '04:30 PM'],
    roomNumber: 'Oncology Pavilion, Room 104',
    status: 'Active',
    hospitalLocation: 'Yodha Main Campus, Tech Hub City'
  },
  {
    id: 'doc-5',
    name: 'Dr. Pradeep Narayanan',
    title: 'Chief Pediatrician & Neonatologist',
    specialityId: 'spec-paed',
    specialityName: 'Pediatrics & Neonatal Care',
    qualifications: 'MBBS, DCH, MD (Pediatrics), Fellowship in Neonatology (UK)',
    experienceYears: 19,
    consultationFee: 1200,
    rating: 4.97,
    reviewCount: 380,
    languages: ['English', 'Hindi', 'Malayalam', 'Kannada'],
    avatarUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80',
    bio: 'A gentle, child-friendly clinician adored by thousands of young families. Dr. Pradeep oversees the tertiary NICU and specializes in chronic pediatric asthma, childhood allergies, and newborn intensive care.',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    timeSlots: ['09:00 AM', '10:00 AM', '11:00 AM', '04:00 PM', '06:00 PM'],
    roomNumber: 'Children Wing, Suite 101',
    status: 'Active',
    hospitalLocation: 'Yodha Main Campus, Tech Hub City'
  },
  {
    id: 'doc-6',
    name: 'Dr. Kavita Mehra',
    title: 'Senior Aesthetic & Medical Dermatologist',
    specialityId: 'spec-derm',
    specialityName: 'Dermatology & Cosmetology',
    qualifications: 'MBBS, DVD, MD (Dermatology & Venereology), FAM (Germany)',
    experienceYears: 14,
    consultationFee: 1300,
    rating: 4.93,
    reviewCount: 264,
    languages: ['English', 'Hindi', 'Punjabi'],
    avatarUrl: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=600&q=80',
    bio: 'Dr. Kavita blends medical rigour with advanced aesthetic science to provide personalized skin wellness programs, phototherapy for psoriasis, and laser rejuvenation therapies.',
    availableDays: ['Tue', 'Thu', 'Fri', 'Sat'],
    timeSlots: ['10:30 AM', '12:00 PM', '02:00 PM', '05:00 PM'],
    roomNumber: 'Tower B, Suite 308',
    status: 'Active',
    hospitalLocation: 'Yodha Main Campus, Tech Hub City'
  },
  {
    id: 'doc-7',
    name: 'Dr. Farhan Qureshi',
    title: 'Senior Consultant Diabetologist & Endocrinologist',
    specialityId: 'spec-endo',
    specialityName: 'Endocrinology & Diabetology',
    qualifications: 'MBBS, MD (Medicine), DM (Endocrinology - AIIMS)',
    experienceYears: 17,
    consultationFee: 1350,
    rating: 4.91,
    reviewCount: 198,
    languages: ['English', 'Hindi', 'Urdu'],
    avatarUrl: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=600&q=80',
    bio: 'Dr. Farhan Qureshi specializes in comprehensive diabetes reversal protocols, Hashimoto thyroiditis, pituitary disorders, and hormonal wellness.',
    availableDays: ['Mon', 'Wed', 'Thu', 'Sat'],
    timeSlots: ['09:30 AM', '11:30 AM', '03:30 PM', '05:00 PM'],
    roomNumber: 'Tower A, Suite 312',
    status: 'Active',
    hospitalLocation: 'Yodha Main Campus, Tech Hub City'
  },
  {
    id: 'doc-8',
    name: 'Dr. Elena Rostova',
    title: 'Chief of Diagnostic Neuro-Radiology & Interventional Imaging',
    specialityId: 'spec-radio',
    specialityName: 'Advanced Radiology & Imaging',
    qualifications: 'MD, PhD (Radiodiagnosis), European Board of Radiology (EBiR)',
    experienceYears: 21,
    consultationFee: 1650,
    rating: 4.99,
    reviewCount: 175,
    languages: ['English', 'French', 'Russian'],
    avatarUrl: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&w=600&q=80',
    bio: 'Dr. Elena is a pioneer in 3T functional brain imaging and non-invasive cardiovascular imaging, collaborating with top medical centers across North America and Europe.',
    availableDays: ['Mon', 'Tue', 'Wed', 'Fri'],
    timeSlots: ['10:00 AM', '01:00 PM', '03:00 PM', '04:30 PM'],
    roomNumber: 'Diagnostic Wing, Level -1',
    status: 'Active',
    hospitalLocation: 'Yodha Main Campus, Tech Hub City'
  }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'YHC-2026-89412',
    patientId: 'pat-1',
    patientName: 'Arjun Nambiar',
    patientEmail: 'patient@yodha.com',
    patientPhone: '+91 98765 43210',
    doctorId: 'doc-1',
    doctorName: 'Dr. Vikramaditya Rathore',
    doctorSpeciality: 'Cardiology & Heart Care',
    doctorAvatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
    date: '2026-11-12',
    timeSlot: '11:00 AM',
    consultationType: 'In-person',
    status: 'Confirmed',
    symptoms: 'Occasional mild palpitations and chest discomfort during brisk exertion.',
    previousHistory: 'Mild hypertension on Telmisartan 40mg. Non-smoker.',
    consultationFee: 1500,
    paymentStatus: 'Paid',
    paymentTransactionId: 'TXN-YHC-982187',
    bookingDate: '2026-11-06',
    adminNotes: 'Prior ECG uploaded. Direct patient to Tower A, 4th floor.',
    roomNumber: 'Tower A, Suite 402'
  },
  {
    id: 'YHC-2026-77341',
    patientId: 'pat-1',
    patientName: 'Arjun Nambiar',
    patientEmail: 'patient@yodha.com',
    patientPhone: '+91 98765 43210',
    doctorId: 'doc-3',
    doctorName: 'Dr. Rajeshwar Varma',
    doctorSpeciality: 'Orthopaedics & Joint Surgery',
    doctorAvatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
    date: '2026-11-18',
    timeSlot: '01:30 PM',
    consultationType: 'Online Video',
    status: 'Confirmed',
    symptoms: 'Post-marathon right knee stiffness and lateral joint line sensitivity.',
    consultationFee: 1400,
    paymentStatus: 'Paid',
    paymentTransactionId: 'TXN-YHC-773129',
    bookingDate: '2026-11-05',
    meetingLink: 'https://telehealth.yodhahealthcare.com/room/yhc-77341'
  },
  {
    id: 'YHC-2026-55102',
    patientId: 'pat-1',
    patientName: 'Arjun Nambiar',
    patientEmail: 'patient@yodha.com',
    patientPhone: '+91 98765 43210',
    doctorId: 'doc-7',
    doctorName: 'Dr. Farhan Qureshi',
    doctorSpeciality: 'Endocrinology & Diabetology',
    doctorAvatar: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=600&q=80',
    date: '2026-10-24',
    timeSlot: '03:30 PM',
    consultationType: 'In-person',
    status: 'Completed',
    symptoms: 'Routine quarterly HbA1c review and metabolic lipid check.',
    consultationFee: 1350,
    paymentStatus: 'Paid',
    paymentTransactionId: 'TXN-YHC-551098',
    bookingDate: '2026-10-20',
    roomNumber: 'Tower A, Suite 312'
  },
  {
    id: 'YHC-2026-90422',
    patientId: 'pat-2',
    patientName: 'Meera Deshmukh',
    patientEmail: 'meera.d@example.com',
    patientPhone: '+91 91234 56789',
    doctorId: 'doc-2',
    doctorName: 'Dr. Ananya Sengupta',
    doctorSpeciality: 'Neurology & Neurosurgery',
    doctorAvatar: 'https://images.unsplash.com/photo-1594824813590-7813a451e041?auto=format&fit=crop&w=600&q=80',
    date: '2026-11-14',
    timeSlot: '10:00 AM',
    consultationType: 'In-person',
    status: 'Pending',
    symptoms: 'Persistent unilateral migraine with visual aura lasting over 48 hours.',
    consultationFee: 1800,
    paymentStatus: 'Paid',
    paymentTransactionId: 'TXN-YHC-904223',
    bookingDate: '2026-11-07',
    roomNumber: 'Tower B, Suite 510'
  },
  {
    id: 'YHC-2026-91180',
    patientId: 'pat-3',
    patientName: 'Kunal Singhania',
    patientEmail: 'kunal.singh@example.com',
    patientPhone: '+91 99887 76655',
    doctorId: 'doc-4',
    doctorName: 'Dr. Samantha Mirchandani',
    doctorSpeciality: 'Comprehensive Oncology',
    doctorAvatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
    date: '2026-11-15',
    timeSlot: '11:00 AM',
    consultationType: 'Online Video',
    status: 'Pending',
    symptoms: 'Second opinion regarding PET-CT scan mediastinal lymph node biopsy.',
    consultationFee: 1600,
    paymentStatus: 'Pending',
    bookingDate: '2026-11-07',
    meetingLink: 'https://telehealth.yodhahealthcare.com/room/yhc-91180'
  }
];

export const INITIAL_MEDICAL_RECORDS: MedicalRecord[] = [
  {
    id: 'rec-1',
    patientId: 'pat-1',
    patientName: 'Arjun Nambiar',
    title: 'Comprehensive Cardiovascular Biomarker & Lipid Profile',
    category: 'Lab Report',
    date: '2026-10-25',
    doctorName: 'Dr. Vikramaditya Rathore',
    fileSize: '1.8 MB',
    fileType: 'PDF Document',
    notes: 'Total Cholesterol: 184 mg/dL. HDL: 52 mg/dL. LDL: 104 mg/dL. hs-CRP: 0.8 mg/L (Normal optimal range).'
  },
  {
    id: 'rec-2',
    patientId: 'pat-1',
    patientName: 'Arjun Nambiar',
    title: 'Post-Consultation Prescription & Lifestyle Plan',
    category: 'Prescription',
    date: '2026-10-24',
    doctorName: 'Dr. Farhan Qureshi',
    fileSize: '420 KB',
    fileType: 'PDF Document',
    notes: 'Rx: Metformin 500mg OD post dinner. CoQ10 100mg. Mediterranean dietary regimen recommended.'
  },
  {
    id: 'rec-3',
    patientId: 'pat-1',
    patientName: 'Arjun Nambiar',
    title: 'High-Resolution 3.0T MRI Right Knee Joint',
    category: 'Imaging / Scan',
    date: '2026-10-12',
    doctorName: 'Dr. Elena Rostova',
    fileSize: '14.2 MB',
    fileType: 'DICOM / PDF',
    notes: 'Intact ACL, PCL and meniscal horns. Minimal joint effusion noted, no osteochondral defect.'
  },
  {
    id: 'rec-4',
    patientId: 'pat-1',
    patientName: 'Arjun Nambiar',
    title: 'Annual Executive Health Screening Executive Summary',
    category: 'Discharge Summary',
    date: '2026-06-18',
    doctorName: 'Dr. Vikramaditya Rathore',
    fileSize: '3.4 MB',
    fileType: 'PDF Document',
    notes: 'All cardiopulmonary, hepatic, and renal parameters within physiological benchmarks.'
  }
];

export const INITIAL_PAYMENTS: PaymentRecord[] = [
  {
    id: 'pay-1',
    appointmentId: 'YHC-2026-89412',
    patientName: 'Arjun Nambiar',
    doctorName: 'Dr. Vikramaditya Rathore',
    amount: 1500,
    date: '2026-11-06',
    method: 'UPI',
    status: 'Paid',
    receiptNumber: 'REC-2026-00918'
  },
  {
    id: 'pay-2',
    appointmentId: 'YHC-2026-77341',
    patientName: 'Arjun Nambiar',
    doctorName: 'Dr. Rajeshwar Varma',
    amount: 1400,
    date: '2026-11-05',
    method: 'Card',
    status: 'Paid',
    receiptNumber: 'REC-2026-00845'
  },
  {
    id: 'pay-3',
    appointmentId: 'YHC-2026-55102',
    patientName: 'Arjun Nambiar',
    doctorName: 'Dr. Farhan Qureshi',
    amount: 1350,
    date: '2026-10-20',
    method: 'NetBanking',
    status: 'Paid',
    receiptNumber: 'REC-2026-00431'
  },
  {
    id: 'pay-4',
    appointmentId: 'YHC-2026-90422',
    patientName: 'Meera Deshmukh',
    doctorName: 'Dr. Ananya Sengupta',
    amount: 1800,
    date: '2026-11-07',
    method: 'Insurance',
    status: 'Paid',
    receiptNumber: 'REC-2026-00994'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    patientName: 'Col. Sanjeev Bakshi (Retd.)',
    patientAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    doctorId: 'doc-1',
    doctorName: 'Dr. Vikramaditya Rathore',
    rating: 5,
    comment: 'The level of clinical precision and calm reassurance from Dr. Vikramaditya Rathore saved my life during an acute coronary episode. The entire cardiac catheterization lab at Yodha operates with robotic perfection. Truly an international caliber hospital.',
    date: 'October 28, 2026',
    verifiedVisit: true
  },
  {
    id: 'rev-2',
    patientName: 'Dr. Sunita Rao, AI Researcher',
    patientAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    doctorId: 'doc-2',
    doctorName: 'Dr. Ananya Sengupta',
    rating: 5,
    comment: 'Dr. Ananya Sengupta is unmatched in neurosurgical brilliance. Her team managed my microvascular decompression surgery with zero complications, and I was discharged within 48 hours pain-free. The VIP nursing care is extraordinary.',
    date: 'November 2, 2026',
    verifiedVisit: true
  },
  {
    id: 'rev-3',
    patientName: 'Devansh Kulkarni, Marathoner',
    patientAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    doctorId: 'doc-3',
    doctorName: 'Dr. Rajeshwar Varma',
    rating: 5,
    comment: 'After tearing my ACL in a trail marathon, three surgeons told me my running days were over. Dr. Varma used minimally invasive arthroscopy, and 5 months later I am back running 15k training runs. Yodha Health Care represents the pinnacle of modern medicine.',
    date: 'October 14, 2026',
    verifiedVisit: true
  }
];

export const INITIAL_FACILITIES: Facility[] = [
  {
    id: 'fac-1',
    title: 'Hybrid Robotic Surgical Suites',
    tagline: 'Da Vinci Xi & Mako Systems',
    description: 'Ultra-sterile laminar airflow operating theaters equipped with sub-millimeter surgical robotics and real-time 3D fluoroscopy.',
    icon: 'Cpu',
    metrics: '99.8% Surgical Precision',
    imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'fac-2',
    title: '24/7 Level 1 Trauma & Resuscitation Center',
    tagline: 'Rapid Response Stroke & STEMI Protocol',
    description: 'Dedicated air-ambulance rooftop helipad, rapid triage bays, and zero-delay intervention teams for cardiac and neuro emergencies.',
    icon: 'Ambulance',
    metrics: '< 15 Min Door-to-Balloon Time',
    imageUrl: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'fac-3',
    title: 'Advanced AI Diagnostic & 3T MRI Core',
    tagline: 'Zero-Radiation Spectral Imaging',
    description: 'Next-gen wide-bore silent 3T MRI and 512-slice Spectral CT with automated cloud-based radiological AI analysis.',
    icon: 'Scan',
    metrics: 'Same-Day Digital Reporting',
    imageUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'fac-4',
    title: 'Luxury VIP Suites & Holistic Wellness Wing',
    tagline: '5-Star Hospital Hospitality',
    description: 'Private executive suites with panoramic views, personalized dietary chef curation, dedicated patient concierges, and family lounges.',
    icon: 'Hotel',
    metrics: '1:1 Dedicated Nursing Ratio',
    imageUrl: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=800&q=80'
  }
];

export const INITIAL_FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Booking',
    question: 'How do I book an appointment with a super-specialist at Yodha Health Care?',
    answer: 'Booking takes less than 60 seconds through our smart platform. Click "Book Appointment", select your desired medical specialty or doctor, pick an available calendar date and preferred time slot, and confirm. You will instantly receive a unique Appointment ID, SMS/Email reminder, and a digital check-in QR code.'
  },
  {
    id: 'faq-2',
    category: 'Booking',
    question: 'Can I reschedule or cancel my appointment if my schedule changes?',
    answer: 'Yes, seamlessly. Log into your Patient Dashboard, navigate to "Appointments", and click "Reschedule" or "Cancel". You can select a new time slot with your doctor with zero penalty up to 2 hours prior to your scheduled consultation.'
  },
  {
    id: 'faq-3',
    category: 'Consultation',
    question: 'What is the difference between In-Person and Online Video Consultations?',
    answer: 'In-person consultations take place at our flagship hospital suites with full clinical evaluation and diagnostic support. Online video consultations are conducted over our high-definition, HIPAA-compliant encrypted telehealth portal with digital prescriptions issued directly to your patient portal.'
  },
  {
    id: 'faq-4',
    category: 'Insurance',
    question: 'Does Yodha Health Care support cashless mediclaim and international health insurance?',
    answer: 'Yes. We partner with over 45 leading domestic insurance networks and international healthcare providers (including Star Health, HDFC Ergo, ICICI Lombard, Bupa, Cigna, Allianz, and Aetna). Our dedicated 24/7 Insurance TPA Desk processes cashless pre-authorizations in under 30 minutes.'
  },
  {
    id: 'faq-5',
    category: 'Emergency',
    question: 'What should I do in a life-threatening medical emergency?',
    answer: 'Call our emergency hotlines immediately at +91 99000 88000 or tap the SOS Emergency button in the header. Our Level-1 Trauma team and GPS-tracked Advanced Life Support (ALS) ambulances will be dispatched immediately.'
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-101',
    adminEmail: 'admin@yodha.com',
    action: 'Approved Appointment Booking',
    target: 'YHC-2026-89412 (Dr. Vikramaditya Rathore / Arjun Nambiar)',
    timestamp: '2026-11-06 14:32:10',
    ipAddress: '192.168.1.104 (HQ Internal)',
    severity: 'low'
  },
  {
    id: 'log-102',
    adminEmail: 'admin@yodha.com',
    action: 'Updated Doctor Availability Schedule',
    target: 'Dr. Ananya Sengupta (Neurosurgery added Saturday shift)',
    timestamp: '2026-11-06 11:15:42',
    ipAddress: '192.168.1.104 (HQ Internal)',
    severity: 'medium'
  },
  {
    id: 'log-103',
    adminEmail: 'admin@yodha.com',
    action: 'Specialty Details Synchronized',
    target: 'Cardiology & Heart Care - Common Procedures Updated',
    timestamp: '2026-11-05 16:45:00',
    ipAddress: '192.168.1.104 (HQ Internal)',
    severity: 'low'
  },
  {
    id: 'log-104',
    adminEmail: 'system.security@yodha.com',
    action: 'System Security Verification & Backup',
    target: 'Database encrypted snapshot completed successfully',
    timestamp: '2026-11-05 03:00:00',
    ipAddress: '10.0.0.1 (Automated Cluster)',
    severity: 'low'
  }
];
