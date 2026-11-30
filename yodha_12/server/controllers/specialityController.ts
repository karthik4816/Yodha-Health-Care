import { Request, Response } from 'express';
import { db } from '../config/database';

export const getSpecialities = (_req: Request, res: Response) => {
  const specialities = db.get('specialities');
  res.json({ success: true, count: specialities.length, data: specialities });
};

export const createSpeciality = (req: Request, res: Response) => {
  const { name, description, icon_name, common_procedures } = req.body;
  if (!name) {
    return res.status(400).json({ success: false, message: 'Department name required' });
  }

  const newSpec = {
    id: 'spec-' + Date.now().toString().slice(-4),
    name,
    description: description || 'Tertiary clinical department',
    icon_name: icon_name || 'Activity',
    doctor_count: 2,
    patients_treated: '500+',
    common_procedures: common_procedures || ['Screening', 'Treatment Protocol'],
    created_at: new Date().toISOString()
  };

  db.insert('specialities', newSpec);
  res.status(201).json({ success: true, message: 'Speciality added', data: newSpec });
};

export const deleteSpeciality = (req: Request, res: Response) => {
  const { id } = req.params;
  const deleted = db.delete('specialities', s => s.id === id);

  if (!deleted) {
    return res.status(404).json({ success: false, message: 'Department not found' });
  }

  res.json({ success: true, message: 'Department removed from catalog' });
};
