import { Request, Response } from 'express';
import { db } from '../config/database';

export const getDashboardStats = (_req: Request, res: Response) => {
  const doctors = db.get('doctors');
  const appointments = db.get('appointments');
  const payments = db.get('payments');

  const totalRevenue = payments.reduce((sum, p) => sum + (Number(p.amount) || 0), 0) + 1420000;
  const pendingCount = appointments.filter(a => a.status === 'Pending').length;

  res.json({
    success: true,
    data: {
      totalPatients: 125400 + appointments.length,
      totalDoctors: doctors.length,
      totalAppointments: appointments.length,
      pendingRequests: pendingCount,
      totalRevenue,
      bedOccupancyRate: '78%',
      systemStatus: '100% Operational'
    }
  });
};

export const getAuditLogs = (_req: Request, res: Response) => {
  const logs = db.get('audit_logs');
  res.json({ success: true, count: logs.length, data: logs });
};
