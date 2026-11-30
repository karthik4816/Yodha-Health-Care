import { Request, Response } from 'express';
import { db } from '../config/database';

export const getAppointments = (req: Request, res: Response) => {
  const { patientId, doctorId, status } = req.query;
  let list = db.get('appointments');

  if (patientId) {
    list = list.filter(a => a.patient_id === patientId || a.patient_email === patientId);
  }

  if (doctorId) {
    list = list.filter(a => a.doctor_id === doctorId);
  }

  if (status && status !== 'All') {
    list = list.filter(a => a.status === status);
  }

  res.json({ success: true, count: list.length, data: list });
};

export const bookAppointment = (req: Request, res: Response) => {
  const {
    patient_id,
    patient_name,
    patient_email,
    patient_phone,
    doctor_id,
    doctor_name,
    doctor_speciality,
    appointment_date,
    time_slot,
    consultation_type,
    symptoms,
    consultation_fee
  } = req.body;

  if (!doctor_id || !appointment_date || !time_slot || !patient_name) {
    return res.status(400).json({ success: false, message: 'Missing required booking fields' });
  }

  // Conflict detection: prevent double booking
  const existingAppointments = db.get('appointments');
  const conflict = existingAppointments.find(
    a =>
      a.doctor_id === doctor_id &&
      a.appointment_date === appointment_date &&
      a.time_slot === time_slot &&
      a.status !== 'Cancelled' &&
      a.status !== 'Rejected'
  );

  if (conflict) {
    return res.status(409).json({
      success: false,
      message: 'Conflict: This doctor already has a booked consultation for this specific date and time slot.'
    });
  }

  const tokenNum = Math.floor(10000 + Math.random() * 90000);
  const appointmentId = `YHC-2026-${tokenNum}`;

  const newAppointment = {
    id: appointmentId,
    patient_id: patient_id || 'usr-pat-guest',
    patient_name,
    patient_email: patient_email || 'patient@yodha.com',
    patient_phone: patient_phone || '+91 90000 00000',
    doctor_id,
    doctor_name,
    doctor_speciality: doctor_speciality || 'General Medicine',
    appointment_date,
    time_slot,
    consultation_type: consultation_type || 'In-person',
    status: 'Confirmed',
    symptoms: symptoms || 'Routine medical review',
    consultation_fee: Number(consultation_fee) || 1500,
    payment_status: 'Paid',
    payment_transaction_id: 'TXN-YHC-' + Math.floor(100000 + Math.random() * 900000),
    booking_date: new Date().toISOString().split('T')[0],
    room_number: consultation_type === 'In-person' ? 'Main Tower Suite 305' : undefined,
    meeting_link:
      consultation_type === 'Online Video'
        ? `https://telehealth.yodhahealthcare.com/room/${appointmentId.toLowerCase()}`
        : undefined,
    created_at: new Date().toISOString()
  };

  db.insert('appointments', newAppointment);

  // Auto-record payment ledger
  db.insert('payments', {
    id: 'pay-' + Date.now(),
    receipt_number: 'REC-2026-' + tokenNum,
    appointment_id: newAppointment.id,
    patient_name: newAppointment.patient_name,
    doctor_name: newAppointment.doctor_name,
    amount: newAppointment.consultation_fee,
    payment_date: newAppointment.booking_date,
    payment_method: 'Card',
    status: 'Paid'
  });

  // Dispatch patient notification
  db.insert('notifications', {
    id: 'notif-' + Date.now(),
    user_id: newAppointment.patient_id,
    title: 'Appointment Confirmed',
    message: `Consultation token #${newAppointment.id} with ${newAppointment.doctor_name} is confirmed.`,
    notification_type: 'appointment',
    is_read: false
  });

  // Audit log
  db.insert('audit_logs', {
    id: 'log-' + Date.now(),
    admin_email: 'system.core@yodha.com',
    action: 'Appointment Booked & Confirmed',
    target: `${newAppointment.id} (${newAppointment.patient_name} -> ${newAppointment.doctor_name})`,
    severity: 'low',
    ip_address: req.ip || '127.0.0.1',
    timestamp: new Date().toISOString()
  });

  res.status(201).json({
    success: true,
    message: 'Appointment successfully registered and synchronized',
    data: newAppointment
  });
};

export const updateAppointmentStatus = (req: Request, res: Response) => {
  const { id } = req.params;
  const { status, admin_notes } = req.body;

  const updated = db.update(
    'appointments',
    a => a.id === id,
    { status, admin_notes, updated_at: new Date().toISOString() }
  );

  if (!updated) {
    return res.status(404).json({ success: false, message: 'Appointment not found' });
  }

  res.json({ success: true, message: `Appointment status updated to ${status}`, data: updated });
};

export const rescheduleAppointment = (req: Request, res: Response) => {
  const { id } = req.params;
  const { appointment_date, time_slot } = req.body;

  if (!appointment_date || !time_slot) {
    return res.status(400).json({ success: false, message: 'New date and time slot required' });
  }

  const updated = db.update(
    'appointments',
    a => a.id === id,
    { appointment_date, time_slot, status: 'Rescheduled', updated_at: new Date().toISOString() }
  );

  if (!updated) {
    return res.status(404).json({ success: false, message: 'Appointment not found' });
  }

  res.json({ success: true, message: 'Appointment rescheduled successfully', data: updated });
};
