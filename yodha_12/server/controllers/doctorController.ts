import { Request, Response } from 'express';
import { db } from '../config/database';

export const getDoctors = (req: Request, res: Response) => {
  const { search, specialityId, status } = req.query;
  let docs = db.get('doctors');

  if (search) {
    const q = (search as string).toLowerCase();
    docs = docs.filter(
      d =>
        d.name.toLowerCase().includes(q) ||
        d.speciality_name.toLowerCase().includes(q) ||
        d.qualifications.toLowerCase().includes(q)
    );
  }

  if (specialityId && specialityId !== 'All') {
    docs = docs.filter(d => d.speciality_id === specialityId);
  }

  if (status && status !== 'All') {
    docs = docs.filter(d => d.status === status);
  }

  res.json({ success: true, count: docs.length, data: docs });
};

export const getDoctorById = (req: Request, res: Response) => {
  const { id } = req.params;
  const doc = db.get('doctors').find(d => d.id === id);

  if (!doc) {
    return res.status(404).json({ success: false, message: 'Doctor not found' });
  }

  res.json({ success: true, data: doc });
};

export const createDoctor = (req: Request, res: Response) => {
  const body = req.body;
  if (!body.name || !body.speciality_id) {
    return res.status(400).json({ success: false, message: 'Doctor name and speciality required' });
  }

  const newDoc = {
    ...body,
    id: 'doc-' + Date.now().toString().slice(-4),
    rating: 5.0,
    review_count: 1,
    status: 'Active',
    created_at: new Date().toISOString()
  };

  db.insert('doctors', newDoc);

  db.insert('audit_logs', {
    id: 'log-' + Date.now(),
    admin_email: (req as any).user?.email || 'admin@yodha.com',
    action: 'Doctor Profile Created',
    target: `${newDoc.name} (${newDoc.speciality_name})`,
    severity: 'medium',
    ip_address: req.ip || '127.0.0.1',
    timestamp: new Date().toISOString()
  });

  res.status(201).json({ success: true, message: 'Doctor added successfully', data: newDoc });
};

export const updateDoctor = (req: Request, res: Response) => {
  const { id } = req.params;
  const updated = db.update('doctors', d => d.id === id, req.body);

  if (!updated) {
    return res.status(404).json({ success: false, message: 'Doctor not found' });
  }

  res.json({ success: true, message: 'Doctor updated successfully', data: updated });
};

export const deleteDoctor = (req: Request, res: Response) => {
  const { id } = req.params;
  const deleted = db.delete('doctors', d => d.id === id);

  if (!deleted) {
    return res.status(404).json({ success: false, message: 'Doctor not found' });
  }

  res.json({ success: true, message: 'Doctor deactivated and removed from faculty roster' });
};
