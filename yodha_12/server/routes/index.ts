import { Router } from 'express';
import * as authCtrl from '../controllers/authController';
import * as docCtrl from '../controllers/doctorController';
import * as specCtrl from '../controllers/specialityController';
import * as apptCtrl from '../controllers/appointmentController';
import * as recCtrl from '../controllers/recordController';
import * as payCtrl from '../controllers/paymentController';
import * as analyticsCtrl from '../controllers/analyticsController';
import { authenticateToken, requireRole } from '../middleware/authMiddleware';

const router = Router();

// ================= AUTH ROUTES =================
router.post('/auth/login', authCtrl.patientLogin);
router.post('/auth/admin-login', authCtrl.adminLogin);
router.post('/auth/register', authCtrl.registerPatient);

// ================= DOCTORS ROUTES =================
router.get('/doctors', docCtrl.getDoctors);
router.get('/doctors/:id', docCtrl.getDoctorById);
router.post('/doctors', docCtrl.createDoctor);
router.put('/doctors/:id', docCtrl.updateDoctor);
router.delete('/doctors/:id', docCtrl.deleteDoctor);

// ================= SPECIALITIES ROUTES =================
router.get('/specialities', specCtrl.getSpecialities);
router.post('/specialities', specCtrl.createSpeciality);
router.delete('/specialities/:id', specCtrl.deleteSpeciality);

// ================= APPOINTMENTS ROUTES =================
router.get('/appointments', apptCtrl.getAppointments);
router.post('/appointments', apptCtrl.bookAppointment);
router.patch('/appointments/:id/status', apptCtrl.updateAppointmentStatus);
router.patch('/appointments/:id/reschedule', apptCtrl.rescheduleAppointment);

// ================= MEDICAL RECORDS ROUTES =================
router.get('/records', recCtrl.getMedicalRecords);
router.post('/records', recCtrl.uploadRecord);
router.delete('/records/:id', recCtrl.deleteRecord);

// ================= PAYMENTS ROUTES =================
router.get('/payments', payCtrl.getPayments);
router.post('/payments/verify', payCtrl.verifyPayment);

// ================= ANALYTICS & AUDIT ROUTES =================
router.get('/analytics/stats', analyticsCtrl.getDashboardStats);
router.get('/analytics/audit-logs', analyticsCtrl.getAuditLogs);

export default router;
