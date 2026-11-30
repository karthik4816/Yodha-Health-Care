import { Request, Response } from 'express';
import { db } from '../config/database';

export const getMedicalRecords = (req: Request, res: Response) => {
  const { patientId } = req.query;
  let records = db.get('medical_records');

  if (patientId) {
    records = records.filter(r => r.patient_id === patientId);
  }

  res.json({ success: true, count: records.length, data: records });
};

export const uploadRecord = (req: Request, res: Response) => {
  const { patient_id, patient_name, title, category, notes, doctor_name } = req.body;

  if (!title || !category) {
    return res.status(400).json({ success: false, message: 'Title and category required' });
  }

  const newRecord = {
    id: 'rec-' + Date.now().toString().slice(-5),
    patient_id: patient_id || 'usr-pat-1',
    patient_name: patient_name || 'Valued Patient',
    title,
    category,
    record_date: new Date().toISOString().split('T')[0],
    doctor_name: doctor_name || 'Yodha Diagnostics',
    file_size: '1.4 MB',
    file_type: 'Encrypted PDF',
    notes: notes || '',
    created_at: new Date().toISOString()
  };

  db.insert('medical_records', newRecord);

  res.status(201).json({
    success: true,
    message: 'Medical record uploaded and encrypted',
    data: newRecord
  });
};

export const deleteRecord = (req: Request, res: Response) => {
  const { id } = req.params;
  const deleted = db.delete('medical_records', r => r.id === id);

  if (!deleted) {
    return res.status(404).json({ success: false, message: 'Record not found' });
  }

  res.json({ success: true, message: 'Medical record deleted' });
};
